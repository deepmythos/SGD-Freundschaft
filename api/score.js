import { getSessionRole, readJsonBody, sendJson } from "./_auth.js";
import { sanitizeMatch, updateState } from "./_store.js";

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
  if (!Number.isInteger(matchId) || matchId < 1 || matchId > 6) {
    return sendJson(res, 400, { error: "Invalid matchId (1-6)" });
  }

  const sanitized = sanitizeMatch(body.match || {}, matchId);
  const saved = await updateState((current) => {
    const nextMatches = current.matches.slice();
    const idx = nextMatches.findIndex((m) => m.id === matchId);
    if (idx !== -1) nextMatches[idx] = sanitized;
    return { ...current, matches: nextMatches };
  });

  return sendJson(res, 200, { ok: true, state: saved });
}
