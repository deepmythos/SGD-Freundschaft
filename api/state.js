import { sendJson } from "./_auth.js";
import { readState } from "./_store.js";

export default async function handler(req, res) {
  if ((req.method || "GET").toUpperCase() !== "GET") {
    return sendJson(res, 405, { error: "Method not allowed" });
  }
  const state = await readState();
  return sendJson(res, 200, { state });
}
