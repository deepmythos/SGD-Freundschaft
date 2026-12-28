import { getSessionRole, readJsonBody, sendJson } from "./_auth.js";
import { sanitizeMatch, updateState } from "./_store.js";

function formatPairNames(players, slots, prefix) {
  return slots.map((s) => {
    const p = players?.[s - 1];
    const name = p?.name?.trim();
    return name || `${prefix}${s}`;
  }).join(" + ");
}

export default async function handler(req, res) {
  if ((req.method || "GET").toUpperCase() !== "PUT") {
    return sendJson(res, 405, { error: "Method not allowed" });
  }

  const role = getSessionRole(req);
  if (!role) return sendJson(res, 401, { error: "Authentication required" });
  if (role !== "scorer") return sendJson(res, 403, { error: "Only Scorer role can record scores" });

  let body = {};
  try {
    body = await readJsonBody(req);
  } catch {
    return sendJson(res, 400, { error: "Invalid JSON body" });
  }

  const matchId = Number(body.matchId);
  if (!Number.isInteger(matchId) || matchId < 1 || matchId > 24) {
    return sendJson(res, 400, { error: "Invalid matchId" });
  }
  const groupId = body.groupId ? String(body.groupId) : null;

  const saved = await updateState((current) => {
    const gIdx = groupId ? current.groups.findIndex((g) => g.id === groupId) : 0;
    if (gIdx === -1) return current;
    const g = current.groups[gIdx];
    const mIdx = g.matches.findIndex((m) => m.id === matchId);
    if (mIdx === -1) return current;

    const existing = g.matches[mIdx];
    const nextMatch = sanitizeMatch(body.match || {}, matchId, existing);
    // Preserve exact pairing/round/court owned by Admin; only score/status/note updated by scorer
    nextMatch.round = existing.round;
    nextMatch.court = existing.court;
    nextMatch.a = existing.a;
    nextMatch.b = existing.b;
    // Snapshot player names when finalized so future substitutions never rewrite history
    if (nextMatch.status === "final") {
      nextMatch.snapshotA = formatPairNames(g.playersA, existing.a, "A");
      nextMatch.snapshotB = formatPairNames(g.playersB, existing.b, "B");
    } else {
      nextMatch.snapshotA = null;
      nextMatch.snapshotB = null;
    }

    const nextMatches = g.matches.slice();
    nextMatches[mIdx] = nextMatch;
    const nextGroups = current.groups.slice();
    nextGroups[gIdx] = { ...g, matches: nextMatches };
    return { ...current, groups: nextGroups };
  });

  return sendJson(res, 200, { ok: true, state: saved });
}
