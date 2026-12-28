import fs from "node:fs";
import path from "node:path";

const BLOB_PATHNAME = "freundschaft-state.json";
const LOCAL_FILE = path.join(process.cwd(), "data", "state.json");
const TMP_FILE = "/tmp/sgd-freundschaft-state.json";

export const MAX_PLAYERS = 12;
export const MAX_GROUPS = 12; // supports up to 4-team Round-Robin (6 ties) + splits
export const MAX_TEAMS = 8;
export const MAX_MATCHES_PER_GROUP = 24;

export const PRESET_PAIRINGS = {
  liga4: [
    [1, 3, 1, 3],
    [2, 4, 2, 4],
    [1, 4, 2, 3],
    [2, 3, 1, 4],
    [3, 4, 3, 4],
    [1, 2, 1, 2]
  ],
  freundschaft6: [
    [1, 2, 1, 2],
    [3, 4, 3, 4],
    [5, 6, 5, 6],
    [1, 3, 1, 3],
    [2, 5, 2, 5],
    [4, 6, 4, 6]
  ]
};

export function getTomorrowIso() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function normalizeDupr(raw) {
  if (raw === null || raw === undefined || raw === "") return "";
  const n = Number(String(raw).trim().replace(",", "."));
  if (!Number.isFinite(n) || n < 1 || n > 8) return "";
  return n.toFixed(2);
}

export function makeDefaultPlayers(count = MAX_PLAYERS) {
  return Array.from({ length: count }, (_, idx) => ({
    slot: idx + 1,
    pos: String(idx + 1),
    name: "",
    dupr: "",
    active: true
  }));
}

export function sanitizePlayers(list, fallback = []) {
  const out = [];
  for (let i = 0; i < MAX_PLAYERS; i++) {
    const item = Array.isArray(list) && list[i] ? list[i] : fallback[i] || {};
    out.push({
      slot: i + 1,
      pos: String(item.pos ?? String(i + 1)).trim().slice(0, 6),
      name: String(item.name ?? "").trim().slice(0, 40),
      dupr: normalizeDupr(item.dupr),
      active: item.active !== false
    });
  }
  return out;
}

export function sanitizeTeam(raw, fallbackId, fallbackName) {
  return {
    id: String(raw?.id || fallbackId).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 16) || fallbackId,
    name: String(raw?.name ?? fallbackName).trim().slice(0, 40) || fallbackName,
    players: sanitizePlayers(raw?.players || makeDefaultPlayers())
  };
}

export function sanitizeSetScore(val) {
  if (val === null || val === undefined || val === "") return null;
  const n = Number(val);
  if (!Number.isInteger(n) || n < 0 || n > 99) return null;
  return n;
}

function sanitizePairSlots(arr, maxSlot, fallback) {
  if (!Array.isArray(arr) || arr.length !== 2) return fallback;
  const s1 = Math.max(1, Math.min(maxSlot, Number(arr[0]) || fallback[0]));
  const s2 = Math.max(1, Math.min(maxSlot, Number(arr[1]) || fallback[1]));
  if (s1 === s2) return fallback;
  return [s1, s2];
}

export function sanitizeMatch(raw, id, fallback = null) {
  const status = ["scheduled", "live", "final"].includes(raw?.status) ? raw.status : (fallback?.status || "scheduled");
  const sets = [0, 1, 2].map((i) => ({
    a: status === "scheduled" ? null : sanitizeSetScore(raw?.sets?.[i]?.a),
    b: status === "scheduled" ? null : sanitizeSetScore(raw?.sets?.[i]?.b)
  }));
  const round = Math.max(1, Math.min(24, Number(raw?.round) || fallback?.round || 1));
  const court = Math.max(1, Math.min(12, Number(raw?.court) || fallback?.court || 1));
  const a = sanitizePairSlots(raw?.a, MAX_PLAYERS, fallback?.a || [1, 2]);
  const b = sanitizePairSlots(raw?.b, MAX_PLAYERS, fallback?.b || [1, 2]);
  const snapA = raw?.snapshotA ? String(raw.snapshotA).trim().slice(0, 100) : (fallback?.snapshotA || null);
  const snapB = raw?.snapshotB ? String(raw.snapshotB).trim().slice(0, 100) : (fallback?.snapshotB || null);
  return {
    id,
    round,
    court,
    a,
    b,
    status,
    sets,
    note: String(raw?.note ?? "").trim().slice(0, 120),
    snapshotA: status === "final" ? snapA : null,
    snapshotB: status === "final" ? snapB : null
  };
}

export function makeEmptyMatch(id, round, court, a, b) {
  return {
    id, round, court, a, b,
    status: "scheduled",
    sets: [{ a: null, b: null }, { a: null, b: null }, { a: null, b: null }],
    note: "",
    snapshotA: null,
    snapshotB: null
  };
}

function buildPresetMatches(preset, courtCount = 2, courtStart = 1) {
  const base = preset === "freundschaft6" ? PRESET_PAIRINGS.freundschaft6 : PRESET_PAIRINGS.liga4;
  const cc = Math.max(1, Math.min(6, Number(courtCount) || 2));
  const cs = Math.max(1, Math.min(12, Number(courtStart) || 1));
  return base.map((p, idx) =>
    makeEmptyMatch(idx + 1, Math.floor(idx / cc) + 1, cs + (idx % cc), [p[0], p[1]], [p[2], p[3]])
  );
}

export function generateCustomMatches({
  playerCountA = 4,
  playerCountB = 4,
  courtCount = 2,
  courtStart = 1,
  matchesPerPlayer = 3,
  playersA = [],
  playersB = []
}) {
  const nA = Math.max(2, Math.min(MAX_PLAYERS, Number(playerCountA) || 4));
  const nB = Math.max(2, Math.min(MAX_PLAYERS, Number(playerCountB) || 4));
  const cc = Math.max(1, Math.min(6, Number(courtCount) || 2));
  const cs = Math.max(1, Math.min(12, Number(courtStart) || 1));
  const mpp = Math.max(1, Math.min(6, Number(matchesPerPlayer) || 3));

  const activeA = [];
  for (let i = 1; i <= nA; i++) if (playersA[i - 1]?.active !== false) activeA.push(i);
  const activeB = [];
  for (let i = 1; i <= nB; i++) if (playersB[i - 1]?.active !== false) activeB.push(i);
  if (activeA.length < 2) for (let i = 1; i <= nA; i++) if (!activeA.includes(i)) activeA.push(i);
  if (activeB.length < 2) for (let i = 1; i <= nB; i++) if (!activeB.includes(i)) activeB.push(i);

  const maxPerRound = Math.max(1, Math.min(cc, Math.floor(activeA.length / 2), Math.floor(activeB.length / 2)));
  const targetMatches = Math.max(1, Math.min(MAX_MATCHES_PER_GROUP, Math.ceil((Math.max(activeA.length, activeB.length) * mpp) / 2)));

  const countA = new Map(activeA.map((s) => [s, 0]));
  const countB = new Map(activeB.map((s) => [s, 0]));
  const partnerA = new Map();
  const partnerB = new Map();
  const opp = new Map();
  const pk = (x, y) => (x < y ? `${x}-${y}` : `${y}-${x}`);
  const ok = (a, b) => `${a}-${b}`;

  const pickPair = (pool, counts, partners, used) => {
    const avail = pool.filter((s) => !used.has(s));
    if (avail.length < 2) return null;
    let best = null, bestScore = Infinity;
    for (let i = 0; i < avail.length; i++) {
      for (let j = i + 1; j < avail.length; j++) {
        const x = avail[i], y = avail[j];
        const score = Math.max(counts.get(x) || 0, counts.get(y) || 0) * 100
          + ((counts.get(x) || 0) + (counts.get(y) || 0)) * 10
          + (partners.get(pk(x, y)) || 0) * 40
          + (x * 0.01 + y * 0.001);
        if (score < bestScore) { bestScore = score; best = [x, y]; }
      }
    }
    return best;
  };

  const pickMatchB = (pairA, usedB) => {
    const avail = activeB.filter((s) => !usedB.has(s));
    if (avail.length < 2) return null;
    let best = null, bestScore = Infinity;
    for (let i = 0; i < avail.length; i++) {
      for (let j = i + 1; j < avail.length; j++) {
        const x = avail[i], y = avail[j];
        const oRep =
          (opp.get(ok(pairA[0], x)) || 0) + (opp.get(ok(pairA[0], y)) || 0) +
          (opp.get(ok(pairA[1], x)) || 0) + (opp.get(ok(pairA[1], y)) || 0);
        const score = Math.max(countB.get(x) || 0, countB.get(y) || 0) * 100
          + ((countB.get(x) || 0) + (countB.get(y) || 0)) * 10
          + (partnerB.get(pk(x, y)) || 0) * 40
          + oRep * 12
          + (x * 0.01 + y * 0.001);
        if (score < bestScore) { bestScore = score; best = [x, y]; }
      }
    }
    return best;
  };

  const matches = [];
  let round = 1;
  while (matches.length < targetMatches && round <= MAX_MATCHES_PER_GROUP) {
    const usedA = new Set(), usedB = new Set();
    let placed = 0;
    for (let c = 0; c < maxPerRound && matches.length < targetMatches; c++) {
      const pA = pickPair(activeA, countA, partnerA, usedA);
      if (!pA) break;
      const pB = pickMatchB(pA, usedB);
      if (!pB) break;
      usedA.add(pA[0]); usedA.add(pA[1]);
      usedB.add(pB[0]); usedB.add(pB[1]);
      countA.set(pA[0], (countA.get(pA[0]) || 0) + 1);
      countA.set(pA[1], (countA.get(pA[1]) || 0) + 1);
      countB.set(pB[0], (countB.get(pB[0]) || 0) + 1);
      countB.set(pB[1], (countB.get(pB[1]) || 0) + 1);
      partnerA.set(pk(pA[0], pA[1]), (partnerA.get(pk(pA[0], pA[1])) || 0) + 1);
      partnerB.set(pk(pB[0], pB[1]), (partnerB.get(pk(pB[0], pB[1])) || 0) + 1);
      for (const sa of pA) for (const sb of pB) opp.set(ok(sa, sb), (opp.get(ok(sa, sb)) || 0) + 1);
      matches.push(makeEmptyMatch(matches.length + 1, round, cs + c, pA, pB));
      placed++;
    }
    if (!placed) break;
    round++;
  }
  return matches;
}

export function createGroup({
  id = "g1",
  name = "Gruppe A",
  teamAId = "t1",
  teamBId = "t2",
  preset = "liga4",
  courtCount = 2,
  courtStart = 1,
  playerCountA = 4,
  playerCountB = 4,
  matchesPerPlayer = 3,
  playersA = null,
  playersB = null,
  matches = null,
  notes = ""
} = {}) {
  const safePreset = ["liga4", "freundschaft6", "custom"].includes(preset) ? preset : "liga4";
  const pA = sanitizePlayers(playersA || makeDefaultPlayers());
  const pB = sanitizePlayers(playersB || makeDefaultPlayers());
  const nA = safePreset === "liga4" ? 4 : safePreset === "freundschaft6" ? 6 : Math.max(2, Math.min(MAX_PLAYERS, Number(playerCountA) || 4));
  const nB = safePreset === "liga4" ? 4 : safePreset === "freundschaft6" ? 6 : Math.max(2, Math.min(MAX_PLAYERS, Number(playerCountB) || 4));
  const cc = Math.max(1, Math.min(6, Number(courtCount) || 2));
  const cs = Math.max(1, Math.min(12, Number(courtStart) || 1));
  const mpp = Math.max(1, Math.min(6, Number(matchesPerPlayer) || 3));
  const builtMatches = Array.isArray(matches) && matches.length
    ? matches.slice(0, MAX_MATCHES_PER_GROUP).map((m, idx) => sanitizeMatch(m, idx + 1))
    : safePreset === "custom"
      ? generateCustomMatches({ playerCountA: nA, playerCountB: nB, courtCount: cc, courtStart: cs, matchesPerPlayer: mpp, playersA: pA, playersB: pB })
      : buildPresetMatches(safePreset, cc, cs);
  return {
    id: String(id).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 16) || "g1",
    name: String(name || "Gruppe A").trim().slice(0, 36) || "Gruppe A",
    teamAId: String(teamAId || "t1").slice(0, 16),
    teamBId: String(teamBId || "t2").slice(0, 16),
    preset: safePreset,
    courtCount: cc,
    courtStart: cs,
    playerCountA: nA,
    playerCountB: nB,
    matchesPerPlayer: mpp,
    playersA: pA,
    playersB: pB,
    matches: builtMatches,
    notes: String(notes || "").slice(0, 500)
  };
}

export function createDefaultState() {
  const t1 = sanitizeTeam({ id: "t1", name: "SG Dietzenbach" }, "t1", "SG Dietzenbach");
  const t2 = sanitizeTeam({ id: "t2", name: "Gastteam" }, "t2", "Gastteam");
  return {
    schemaVersion: 4,
    rev: 1,
    updatedAt: new Date().toISOString(),
    showDupr: true,
    meta: {
      teamA: t1.name,
      teamB: t2.name,
      date: getTomorrowIso(),
      time: "Einlass 13:00 · Start 14:00",
      location: "Halle Dietzenbach",
      klasse: "",
      staffel: ""
    },
    rules: { setsToWin: 2, target: 11, winBy: 2, maxPoints: 15, strict: true },
    teams: [t1, t2],
    groups: [createGroup({ id: "g1", name: "Gruppe A", teamAId: "t1", teamBId: "t2", preset: "liga4", courtCount: 2, courtStart: 1 })]
  };
}

function hydrateState(parsed) {
  const base = createDefaultState();
  if (!parsed || typeof parsed !== "object") return base;

  const meta = { ...base.meta, ...(parsed.meta || {}) };
  const rules = {
    setsToWin: Number(parsed.rules?.setsToWin) === 1 ? 1 : 2,
    target: Math.max(5, Math.min(21, Number(parsed.rules?.target) || 11)),
    winBy: Math.max(1, Math.min(5, Number(parsed.rules?.winBy) || 2)),
    maxPoints: Math.max(5, Math.min(30, Number(parsed.rules?.maxPoints) || 15)),
    strict: parsed.rules?.strict !== false
  };
  if (rules.maxPoints < rules.target) rules.maxPoints = rules.target;

  // Build teams[] (supports v2, v3, and v4!)
  let teams = [];
  if (Array.isArray(parsed.teams) && parsed.teams.length >= 2) {
    teams = parsed.teams.slice(0, MAX_TEAMS).map((tm, idx) =>
      sanitizeTeam(tm, `t${idx + 1}`, `Team ${idx + 1}`)
    );
  } else {
    const firstG = Array.isArray(parsed.groups) && parsed.groups[0] ? parsed.groups[0] : parsed;
    teams = [
      sanitizeTeam({ id: "t1", name: meta.teamA || "SG Dietzenbach", players: firstG?.playersA }, "t1", "SG Dietzenbach"),
      sanitizeTeam({ id: "t2", name: meta.teamB || "Gastteam", players: firstG?.playersB }, "t2", "Gastteam")
    ];
  }
  const teamIds = new Set(teams.map((tm) => tm.id));
  const fallbackA = teams[0].id;
  const fallbackB = teams[1]?.id || teams[0].id;

  // Keep meta.teamA / meta.teamB synced to teams[0]/teams[1] for clean display compatibility
  meta.teamA = teams[0].name;
  meta.teamB = teams[1]?.name || meta.teamB;

  let groups = [];
  if (Array.isArray(parsed.groups) && parsed.groups.length > 0) {
    groups = parsed.groups.slice(0, MAX_GROUPS).map((g, idx) => {
      const aId = teamIds.has(g?.teamAId) ? g.teamAId : fallbackA;
      const bId = teamIds.has(g?.teamBId) ? g.teamBId : fallbackB;
      return createGroup({
        id: g?.id || `g${idx + 1}`,
        name: g?.name || `Gruppe ${String.fromCharCode(65 + idx)}`,
        teamAId: aId,
        teamBId: bId,
        preset: g?.preset,
        courtCount: g?.courtCount,
        courtStart: g?.courtStart ?? (idx * 2 + 1),
        playerCountA: g?.playerCountA,
        playerCountB: g?.playerCountB,
        matchesPerPlayer: g?.matchesPerPlayer,
        playersA: g?.playersA,
        playersB: g?.playersB,
        matches: g?.matches,
        notes: g?.notes
      });
    });
  } else {
    // Seamless upgrade from v2 flat state
    const legacyPreset = parsed.preset === "freundschaft6" ? "freundschaft6" : "liga4";
    const legacyBase = PRESET_PAIRINGS[legacyPreset];
    const legacyMatches = Array.isArray(parsed.matches) && parsed.matches.length === 6
      ? parsed.matches.map((m, i) => {
          const p = legacyBase[i];
          return sanitizeMatch({ ...m, round: Math.floor(i / 2) + 1, court: 1 + (i % 2), a: [p[0], p[1]], b: [p[2], p[3]] }, i + 1);
        })
      : buildPresetMatches(legacyPreset, 2, 1);
    groups = [
      createGroup({
        id: "g1",
        name: "Gruppe A",
        teamAId: fallbackA,
        teamBId: fallbackB,
        preset: legacyPreset,
        courtCount: 2,
        courtStart: 1,
        playerCountA: legacyPreset === "freundschaft6" ? 6 : 4,
        playerCountB: legacyPreset === "freundschaft6" ? 6 : 4,
        playersA: parsed.playersA,
        playersB: parsed.playersB,
        matches: legacyMatches,
        notes: parsed.notes || ""
      })
    ];
  }

  return {
    schemaVersion: 4,
    rev: Number(parsed.rev) || 1,
    updatedAt: parsed.updatedAt || base.updatedAt,
    showDupr: parsed.showDupr !== false,
    meta,
    rules,
    teams,
    groups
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
    if (!res || res.statusCode !== 200 || !res.stream) return { state: createDefaultState(), etag: null };
    const text = await new Response(res.stream).text();
    let parsed = null;
    try { parsed = JSON.parse(text); } catch { parsed = null; }
    return { state: hydrateState(parsed), etag: normEtag(res.blob?.etag) || null };
  }

  const file = getStorePath();
  if (!fs.existsSync(file)) {
    const initial = createDefaultState();
    await writeState(initial);
    return { state: initial, etag: null };
  }
  try {
    return { state: hydrateState(JSON.parse(fs.readFileSync(file, "utf8"))), etag: null };
  } catch {
    return { state: createDefaultState(), etag: null };
  }
}

export async function readState() {
  const { state } = await readStateWithEtag();
  return state;
}

export async function writeState(next, ifMatchEtag = null) {
  const payload = { ...next, updatedAt: new Date().toISOString() };
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    const { put } = await import("@vercel/blob");
    const opts = { access: "private", allowOverwrite: true, addRandomSuffix: false, contentType: "application/json" };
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

export async function updateState(mutator, maxRetries = 4) {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    const { state: current, etag } = await readStateWithEtag();
    const next = mutator(current);
    const payload = { ...next, rev: (Number(current.rev) || 0) + 1 };
    try {
      return await writeState(payload, etag);
    } catch (err) {
      const isConflict = err && (err.name === "BlobPreconditionFailedError" || /precondition/i.test(String(err.message || "")));
      if (!isConflict || attempt === maxRetries - 1) throw err;
    }
  }
  throw new Error("Could not persist state after retries");
}
