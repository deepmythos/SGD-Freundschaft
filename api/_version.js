import { execSync } from "node:child_process";

export const APP_VERSION = "1.1.0";

let cachedBuild = null;

function resolveLocalBuildId() {
  if (process.env.VERCEL_GIT_COMMIT_SHA) {
    return process.env.VERCEL_GIT_COMMIT_SHA.slice(0, 7);
  }
  if (process.env.VERCEL_DEPLOYMENT_ID) {
    return String(process.env.VERCEL_DEPLOYMENT_ID).slice(0, 12);
  }
  try {
    return execSync("git rev-parse --short HEAD", {
      stdio: ["ignore", "pipe", "ignore"],
      timeout: 1500
    })
      .toString("utf8")
      .trim()
      .slice(0, 12);
  } catch {
    return "";
  }
}

export function getBuildInfo() {
  if (!cachedBuild) {
    const rawSha = process.env.VERCEL_GIT_COMMIT_SHA
      ? process.env.VERCEL_GIT_COMMIT_SHA.slice(0, 7)
      : "";
    const buildId =
      process.env.VERCEL_DEPLOYMENT_ID ||
      rawSha ||
      resolveLocalBuildId() ||
      `local-${APP_VERSION}`;
    const shortSha = rawSha || (buildId.length <= 10 ? buildId : "");
    cachedBuild = {
      app: APP_VERSION,
      buildId,
      shortSha
    };
  }
  return cachedBuild;
}
