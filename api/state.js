import { sendJson } from "./_auth.js";
import { readState } from "./_store.js";
import { getBuildInfo } from "./_version.js";

export default async function handler(req, res) {
  if ((req.method || "GET").toUpperCase() !== "GET") {
    return sendJson(res, 405, { error: "Method not allowed" });
  }
  res.setHeader("Cache-Control", "no-store, max-age=0");
  const state = await readState();
  return sendJson(res, 200, { state, version: getBuildInfo() });
}
