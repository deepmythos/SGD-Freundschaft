import { getSessionRole, readJsonBody, sendJson } from "./_auth.js";
import { updateState } from "./_store.js";

function sanitizeSignature(val) {
  const s = String(val || "");
  if (!s) return "";
  if (!s.startsWith("data:image/png;base64,")) return "";
  if (s.length > 180 * 1024) return "";
  return s;
}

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

  const saved = await updateState((current) => {
    const nextNotes = body.notes !== undefined ? String(body.notes).slice(0, 500) : current.notes;
    const nextSigs = { ...current.signatures };
    if (body.signatures && typeof body.signatures === "object") {
      for (const k of ["ref", "teamA", "teamB"]) {
        if (body.signatures[k] !== undefined) nextSigs[k] = sanitizeSignature(body.signatures[k]);
      }
    }
    return { ...current, notes: nextNotes, signatures: nextSigs };
  });

  return sendJson(res, 200, { ok: true, state: saved });
}
