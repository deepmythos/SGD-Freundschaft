import crypto from "node:crypto";

export const COOKIE_NAME = "sgd_fs_session";
const SESSION_TTL_SEC = 60 * 60 * 16; // 16h covers entire tournament day

const globalRef = globalThis;
function getSecret() {
  const fromEnv = (process.env.SESSION_SECRET || "").trim();
  if (fromEnv.length >= 16) return fromEnv;
  if (!globalRef.__sgdEphemeralSecret) {
    globalRef.__sgdEphemeralSecret = crypto.randomBytes(32).toString("hex");
  }
  return globalRef.__sgdEphemeralSecret;
}

export function getConfiguredPasswords() {
  return {
    scorer: (process.env.SCORER_PASSWORD || "").trim(),
    admin: (process.env.ADMIN_PASSWORD || "").trim()
  };
}

export function safeEqual(a, b) {
  const ab = Buffer.from(String(a || ""), "utf8");
  const bb = Buffer.from(String(b || ""), "utf8");
  if (ab.length === 0 || bb.length === 0) return false;
  // Constant-time comparison using SHA-256 digests so length does not leak
  const ah = crypto.createHash("sha256").update(ab).digest();
  const bh = crypto.createHash("sha256").update(bb).digest();
  return crypto.timingSafeEqual(ah, bh);
}

export function resolveRoleByPassword(inputPassword) {
  const pw = getConfiguredPasswords();
  if (!pw.scorer && !pw.admin) {
    return { ok: false, status: 503, error: "SCORER_PASSWORD / ADMIN_PASSWORD not configured in .env" };
  }
  const matchesAdmin = Boolean(pw.admin) && safeEqual(inputPassword, pw.admin);
  const matchesScorer = Boolean(pw.scorer) && safeEqual(inputPassword, pw.scorer);
  if (matchesAdmin) return { ok: true, role: "admin" };
  if (matchesScorer) return { ok: true, role: "scorer" };
  return { ok: false, status: 401, error: "Wrong password" };
}

function sign(payloadB64) {
  return crypto.createHmac("sha256", getSecret()).update(payloadB64).digest("base64url");
}

export function createSessionToken(role) {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SEC;
  const payload = Buffer.from(JSON.stringify({ role, exp }), "utf8").toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function parseCookies(cookieHeader) {
  const out = {};
  if (!cookieHeader) return out;
  for (const part of String(cookieHeader).split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    out[k] = decodeURIComponent(v);
  }
  return out;
}

export function getSessionRole(req) {
  const cookies = parseCookies(req.headers?.cookie || "");
  const token = cookies[COOKIE_NAME];
  if (!token || !token.includes(".")) return null;
  const [payloadB64, sig] = token.split(".", 2);
  if (!payloadB64 || !sig) return null;
  const expected = sign(payloadB64);
  if (!safeEqual(sig, expected)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));
    if (!parsed || !["scorer", "admin"].includes(parsed.role)) return null;
    if (!parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return parsed.role;
  } catch {
    return null;
  }
}

export function isHttpsRequest(req) {
  const xfProto = String(req.headers?.["x-forwarded-proto"] || "").toLowerCase();
  if (xfProto === "https") return true;
  if (req.socket && req.socket.encrypted) return true;
  return false;
}

export function buildSessionCookie(token, req) {
  const secure = isHttpsRequest(req) ? "; Secure" : "";
  return `${COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${SESSION_TTL_SEC}${secure}`;
}

export function buildClearCookie(req) {
  const secure = isHttpsRequest(req) ? "; Secure" : "";
  return `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${secure}`;
}

export function sendJson(res, status, data, headers = {}) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  for (const [k, v] of Object.entries(headers)) {
    res.setHeader(k, v);
  }
  res.end(JSON.stringify(data));
}

export async function readJsonBody(req, maxBytes = 512 * 1024) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") return JSON.parse(req.body || "{}");
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > maxBytes) {
        reject(new Error("Payload too large"));
        req.destroy();
      }
    });
    req.on("end", () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (e) {
        reject(e);
      }
    });
    req.on("error", reject);
  });
}
