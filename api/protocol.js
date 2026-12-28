import { getSessionRole, readJsonBody, sendJson } from "./_auth.js";
import { updateState } from "./_store.js";

export default async function handler(req, res) {
  if ((req.method || "GET").toUpperCase() !== "PUT") {
    return sendJson(res, 405, { error: "Method not allowed" });
  }

  const role = getSessionRole(req);
  if (!role) return sendJson(res, 401, { error: "Authentication required" });

  let body = {};
  try {
    body = await readJsonBody(req);
  } catch {
    return sendJson(res, 400, { error: "Invalid JSON body" });
  }

  const groupId = body.groupId ? String(body.groupId) : null;

  const saved = await updateState((current) => {
    const gIdx = groupId ? current.groups.findIndex((g) => g.id === groupId) : 0;
    if (gIdx === -1) return current;
    const g = current.groups[gIdx];
    const nextNotes = body.notes !== undefined ? String(body.notes).slice(0, 500) : g.notes;
    const nextGroups = current.groups.slice();
    nextGroups[gIdx] = { ...g, notes: nextNotes };
    return { ...current, groups: nextGroups };
  });

  return sendJson(res, 200, { ok: true, state: saved });
}
