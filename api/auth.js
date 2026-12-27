import {
  buildClearCookie,
  buildSessionCookie,
  createSessionToken,
  getConfiguredPasswords,
  getSessionRole,
  readJsonBody,
  resolveRoleByPassword,
  sendJson
} from "./_auth.js";

const attempts = new Map();
const MAX_FAILS = 10;
const WINDOW_MS = 5 * 60 * 1000;

function checkRateLimit(ip) {
  const now = Date.now();
  const entry = attempts.get(ip);
  if (!entry || now > entry.resetAt) return true;
  return entry.count < MAX_FAILS;
}

function recordFailure(ip) {
  const now = Date.now();
  const entry = attempts.get(ip);
  if (!entry || now > entry.resetAt) {
    attempts.set(ip, { count: 1, resetAt: now + WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

export default async function handler(req, res) {
  const method = (req.method || "GET").toUpperCase();
  const ip = String(req.headers?.["x-forwarded-for"] || req.socket?.remoteAddress || "local").split(",")[0].trim();

  if (method === "GET") {
    const role = getSessionRole(req);
    const pw = getConfiguredPasswords();
    return sendJson(res, 200, {
      authenticated: Boolean(role),
      role: role || "viewer",
      configured: {
        scorer: Boolean(pw.scorer),
        admin: Boolean(pw.admin)
      }
    });
  }

  if (method === "DELETE") {
    return sendJson(res, 200, { authenticated: false, role: "viewer" }, {
      "Set-Cookie": buildClearCookie(req)
    });
  }

  if (method === "POST") {
    if (!checkRateLimit(ip)) {
      return sendJson(res, 429, { error: "Too many failed attempts. Please wait a few minutes." });
    }
    let body = {};
    try {
      body = await readJsonBody(req);
    } catch {
      return sendJson(res, 400, { error: "Invalid JSON body" });
    }

    const password = String(body.password || "");
    if (!password) {
      return sendJson(res, 400, { error: "Password required" });
    }

    const result = resolveRoleByPassword(password);
    if (!result.ok) {
      if (result.status === 401) recordFailure(ip);
      return sendJson(res, result.status, { error: result.error });
    }

    attempts.delete(ip);
    const token = createSessionToken(result.role);
    return sendJson(res, 200, { authenticated: true, role: result.role }, {
      "Set-Cookie": buildSessionCookie(token, req)
    });
  }

  return sendJson(res, 405, { error: "Method not allowed" });
}
