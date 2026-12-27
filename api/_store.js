import fs from "node:fs";
import path from "node:path";

const BLOB_PATHNAME = "freundschaft-state.json";
const LOCAL_FILE = path.join(process.cwd(), "data", "state.json");
const TMP_FILE = "/tmp/sgd-freundschaft-state.json";

export function getTomorrowIso() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function makeEmptyMatches() {
  return [1, 2, 3, 4, 5, 6].map((id) => ({
    id,
    status: "scheduled",
    sets: [
      { a: null, b: null },
      { a: null, b: null },
      { a: null, b: null }
    ],
    note: ""
  }));
}

export function makeDefaultPlayers(count = 6) {
  return Array.from({ length: count }, (_, idx) => ({
    slot: idx + 1,
    pos: String(idx + 1),
    name: "",
    dupr: ""
  }));
}

export function createDefaultState() {
  return {
    rev: 1,
    updatedAt: new Date().toISOString(),
    preset: "liga4",
    allowSixPlayers: false,
    showDupr: true,
    meta: {
      teamA: "SG Dietzenbach",
      teamB: "Gastteam",
      date: getTomorrowIso(),
      time: "Einlass 13:00 · Start 14:00",
      location: "Halle Dietzenbach",
      klasse: "",
      staffel: ""
    },
    rules: {
      setsToWin: 2,
      target: 11,
      winBy: 2,
      maxPoints: 15,
      strict: true
    },
    playersA: makeDefaultPlayers(6),
    playersB: makeDefaultPlayers(6),
    matches: makeEmptyMatches(),
    notes: "",
    signatures: {
      ref: "",
      teamA: "",
      teamB: ""
    }
  };
}

export function normalizeDupr(raw) {
  if (raw === null || raw === undefined || raw === "") return "";
  const cleaned = String(raw).trim().replace(",", ".");
  const n = Number(cleaned);
  if (!Number.isFinite(n) || n < 1 || n > 8) return "";
  return n.toFixed(2);
}

export function sanitizePlayers(list, fallback) {
  const out = [];
  for (let i = 0; i < 6; i++) {
    const item = Array.isArray(list) && list[i] ? list[i] : fallback[i] || {};
    out.push({
      slot: i + 1,
      pos: String(item.pos ?? "").trim().slice(0, 6),
      name: String(item.name ?? "").trim().slice(0, 40),
      dupr: normalizeDupr(item.dupr)
    });
  }
  return out;
}

export function sanitizeSetScore(val) {
  if (val === null || val === undefined || val === "") return null;
  const n = Number(val);
  if (!Number.isInteger(n) || n < 0 || n > 99) return null;
  return n;
}

export function sanitizeMatch(raw, id) {
  const status = ["scheduled", "live", "final"].includes(raw?.status) ? raw.status : "scheduled";
  const sets = [0, 1, 2].map((i) => ({
    a: status === "scheduled" ? null : sanitizeSetScore(raw?.sets?.[i]?.a),
    b: status === "scheduled" ? null : sanitizeSetScore(raw?.sets?.[i]?.b)
  }));
  return {
    id,
    status,
    sets,
    note: String(raw?.note ?? "").trim().slice(0, 120)
  };
}

function hydrateState(parsed) {
  const base = createDefaultState();
  if (!parsed || typeof parsed !== "object") return base;
  return {
    ...base,
    ...parsed,
    allowSixPlayers: Boolean(parsed.allowSixPlayers),
    showDupr: parsed.showDupr !== false,
    meta: { ...base.meta, ...(parsed.meta || {}) },
    rules: { ...base.rules, ...(parsed.rules || {}) },
    playersA: sanitizePlayers(parsed.playersA, base.playersA),
    playersB: sanitizePlayers(parsed.playersB, base.playersB),
    matches: Array.isArray(parsed.matches) && parsed.matches.length === 6
      ? parsed.matches.map((m, idx) => sanitizeMatch(m, idx + 1))
      : makeEmptyMatches(),
    signatures: { ...base.signatures, ...(parsed.signatures || {}) }
  };
}

function normEtag(v) {
  return String(v || "").replace(/^W\//, "").replace(/^"|"$/g, "");
}

function getStorePath() {
  return process.env.VERCEL ? TMP_FILE : LOCAL_FILE;
}

async function readStateWithEtag() {
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    const { get } = await import("@vercel/blob");
    const res = await get(BLOB_PATHNAME, { access: "private", useCache: false });
    if (!res || res.statusCode !== 200 || !res.stream) {
      return { state: createDefaultState(), etag: null };
    }
    const text = await new Response(res.stream).text();
    let parsed = null;
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = null;
    }
    return { state: hydrateState(parsed), etag: normEtag(res.blob?.etag) || null };
  }

  const file = getStorePath();
  if (!fs.existsSync(file)) {
    const initial = createDefaultState();
    await writeState(initial);
    return { state: initial, etag: null };
  }
  try {
    const parsed = JSON.parse(fs.readFileSync(file, "utf8"));
    return { state: hydrateState(parsed), etag: null };
  } catch {
    return { state: createDefaultState(), etag: null };
  }
}

export async function readState() {
  const { state } = await readStateWithEtag();
  return state;
}

export async function writeState(next, ifMatchEtag = null) {
  const payload = {
    ...next,
    updatedAt: new Date().toISOString()
  };

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    const { put } = await import("@vercel/blob");
    const opts = {
      access: "private",
      allowOverwrite: true,
      addRandomSuffix: false,
      contentType: "application/json"
    };
    if (ifMatchEtag) opts.ifMatch = `"${ifMatchEtag}"`;
    await put(BLOB_PATHNAME, JSON.stringify(payload), opts);
    return payload;
  }

  const file = getStorePath();
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(payload, null, 2), "utf8");
  fs.renameSync(tmp, file);
  return payload;
}

/* Atomic read-modify-write with optimistic ETag retry so Court 1 & Court 2 never overwrite each other */
export async function updateState(mutator, maxRetries = 4) {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    const { state: current, etag } = await readStateWithEtag();
    const next = mutator(current);
    const payload = {
      ...next,
      rev: (Number(current.rev) || 0) + 1
    };
    try {
      return await writeState(payload, etag);
    } catch (err) {
      const isConflict = err && (err.name === "BlobPreconditionFailedError" || /precondition/i.test(String(err.message || "")));
      if (!isConflict || attempt === maxRetries - 1) throw err;
    }
  }
  throw new Error("Could not persist state after retries");
}
