import { sendJson } from "./_auth.js";
import { getBuildInfo } from "./_version.js";

export default async function handler(req, res) {
  if ((req.method || "GET").toUpperCase() !== "GET") {
    return sendJson(res, 405, { error: "Method not allowed" });
  }
  res.setHeader("Cache-Control", "no-store, max-age=0");
  return sendJson(res, 200, getBuildInfo());
}
