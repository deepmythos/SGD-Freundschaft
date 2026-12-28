import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import authHandler from "./api/auth.js";
import stateHandler from "./api/state.js";
import scoreHandler from "./api/score.js";
import protocolHandler from "./api/protocol.js";
import adminStateHandler from "./api/admin/state.js";
import versionHandler from "./api/version.js";

const ROOT = process.cwd();

// Minimal zero-dependency .env loader
function loadDotEnv() {
  const envPath = path.join(ROOT, ".env");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq <= 0) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (process.env[key] === undefined) {
      process.env[key] = val;
    }
  }
}

loadDotEnv();

const PORT = Number(process.env.PORT) || 3000;
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2"
};

const API_ROUTES = {
  "/api/auth": authHandler,
  "/api/state": stateHandler,
  "/api/score": scoreHandler,
  "/api/protocol": protocolHandler,
  "/api/admin/state": adminStateHandler,
  "/api/version": versionHandler
};

const server = http.createServer(async (req, res) => {
  const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);

  if (API_ROUTES[urlPath]) {
    try {
      await API_ROUTES[urlPath](req, res);
    } catch (err) {
      res.statusCode = 500;
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.end(JSON.stringify({ error: "Internal server error" }));
      console.error("[api error]", urlPath, err?.message || err);
    }
    return;
  }

  // Block sensitive files from ever being served statically
  if (urlPath.startsWith("/.env") || urlPath.startsWith("/api/") || urlPath.startsWith("/data/") || urlPath.includes("..")) {
    res.writeHead(404);
    res.end("Not found");
    return;
  }

  let filePath = path.join(ROOT, urlPath === "/" ? "index.html" : urlPath);
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404);
    res.end("Not found");
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, "0.0.0.0", () => {
  const hasScorer = Boolean((process.env.SCORER_PASSWORD || "").trim());
  const hasAdmin = Boolean((process.env.ADMIN_PASSWORD || "").trim());
  console.log(`SG Dietzenbach Freundschaft running at http://localhost:${PORT}`);
  console.log(`Roles configured -> Scorer: ${hasScorer ? "YES" : "MISSING (.env)"}, Admin: ${hasAdmin ? "YES" : "MISSING (.env)"}`);
});
