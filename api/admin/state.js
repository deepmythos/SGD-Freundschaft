import { getSessionRole, readJsonBody, sendJson } from "../_auth.js";
import {
  createDefaultState,
  makeEmptyMatches,
  sanitizeMatch,
  sanitizePlayers,
  updateState
} from "../_store.js";

export default async function handler(req, res) {
  if ((req.method || "GET").toUpperCase() !== "PUT") {
    return sendJson(res, 405, { error: "Method not allowed" });
  }

  const role = getSessionRole(req);
  if (!role) return sendJson(res, 401, { error: "Authentication required" });
  if (role !== "admin") return sendJson(res, 403, { error: "Only Admin role can modify roster and settings" });

  let body = {};
  try {
    body = await readJsonBody(req);
  } catch {
    return sendJson(res, 400, { error: "Invalid JSON body" });
  }

  const base = createDefaultState();

  const saved = await updateState((current) => {
    if (body.action === "resetScores") {
      return { ...current, matches: makeEmptyMatches() };
    }
    if (body.action === "resetAll") {
      return { ...base };
    }
    if (body.action === "importState" && body.state && typeof body.state === "object") {
      const imp = body.state;
      return {
        ...base,
        preset: imp.preset === "freundschaft6" ? "freundschaft6" : "liga4",
        meta: {
          teamA: String(imp.meta?.teamA ?? base.meta.teamA).slice(0, 40),
          teamB: String(imp.meta?.teamB ?? base.meta.teamB).slice(0, 40),
          date: String(imp.meta?.date ?? base.meta.date).slice(0, 20),
          time: String(imp.meta?.time ?? base.meta.time).slice(0, 50),
          location: String(imp.meta?.location ?? base.meta.location).slice(0, 60),
          klasse: String(imp.meta?.klasse ?? "").slice(0, 30),
          staffel: String(imp.meta?.staffel ?? "").slice(0, 20)
        },
        rules: {
          setsToWin: Number(imp.rules?.setsToWin) === 1 ? 1 : 2,
          target: Math.max(5, Math.min(21, Number(imp.rules?.target) || 11)),
          winBy: Math.max(1, Math.min(5, Number(imp.rules?.winBy) || 2)),
          maxPoints: Math.max(5, Math.min(30, Number(imp.rules?.maxPoints) || 15)),
          strict: imp.rules?.strict !== false
        },
        playersA: sanitizePlayers(imp.playersA, base.playersA),
        playersB: sanitizePlayers(imp.playersB, base.playersB),
        matches: Array.isArray(imp.matches) && imp.matches.length === 6
          ? imp.matches.map((m, i) => sanitizeMatch(m, i + 1))
          : current.matches,
        notes: String(imp.notes ?? "").slice(0, 500),
        signatures: current.signatures
      };
    }

    const nextAllowSix = body.allowSixPlayers !== undefined ? Boolean(body.allowSixPlayers) : Boolean(current.allowSixPlayers);
    const nextShowDupr = body.showDupr !== undefined ? Boolean(body.showDupr) : current.showDupr !== false;
    const rawPreset = body.preset === "freundschaft6" ? "freundschaft6" : body.preset === "liga4" ? "liga4" : current.preset;
    const nextPreset = nextAllowSix ? rawPreset : "liga4";
    const nextMeta = body.meta && typeof body.meta === "object"
      ? {
          teamA: String(body.meta.teamA ?? current.meta.teamA).trim().slice(0, 40) || "Mannschaft A",
          teamB: String(body.meta.teamB ?? current.meta.teamB).trim().slice(0, 40) || "Mannschaft B",
          date: String(body.meta.date ?? current.meta.date).slice(0, 20),
          time: String(body.meta.time ?? current.meta.time).slice(0, 50),
          location: String(body.meta.location ?? current.meta.location).slice(0, 60),
          klasse: String(body.meta.klasse ?? current.meta.klasse).slice(0, 30),
          staffel: String(body.meta.staffel ?? current.meta.staffel).slice(0, 20)
        }
      : current.meta;

    const nextRules = body.rules && typeof body.rules === "object"
      ? {
          setsToWin: Number(body.rules.setsToWin) === 1 ? 1 : 2,
          target: Math.max(5, Math.min(21, Number(body.rules.target) || 11)),
          winBy: Math.max(1, Math.min(5, Number(body.rules.winBy) || 2)),
          maxPoints: Math.max(5, Math.min(30, Number(body.rules.maxPoints) || 15)),
          strict: body.rules.strict !== false
        }
      : current.rules;
    if (nextRules.maxPoints < nextRules.target) nextRules.maxPoints = nextRules.target;

    return {
      ...current,
      preset: nextPreset,
      allowSixPlayers: nextAllowSix,
      showDupr: nextShowDupr,
      meta: nextMeta,
      rules: nextRules,
      playersA: body.playersA ? sanitizePlayers(body.playersA, current.playersA) : current.playersA,
      playersB: body.playersB ? sanitizePlayers(body.playersB, current.playersB) : current.playersB,
      matches: current.matches
    };
  });

  return sendJson(res, 200, { ok: true, state: saved });
}
