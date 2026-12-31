export type AppEnvironment = "development" | "staging" | "uat" | "production";

const rawTimeout = Number(process.env.NEXT_PUBLIC_API_TIMEOUT ?? "15000");
const appEnv = (
  process.env.NEXT_PUBLIC_APP_ENV ??
  process.env.NODE_ENV ??
  "development"
) as AppEnvironment;

export const ENV = {
  APP_ENV: appEnv,
  API_BASE_URL:
    process.env.NEXT_PUBLIC_API_BASE_URL ?? "https://your-api-domain.com/api/",
  API_TIMEOUT:
    Number.isFinite(rawTimeout) && rawTimeout > 0 ? rawTimeout : 15000,
  IS_DEV: appEnv === "development",
  IS_STAGING: appEnv === "staging" || appEnv === "uat",
  IS_PROD: appEnv === "production",
} as const;

/**
 * Converts relative backend asset paths (e.g. "assets/img/photo.jpg")
 * into full URLs using the API origin.
 */
export function resolveAssetUrl(assetPath?: string | null): string | null {
  if (!assetPath) return null;
  try {
    if (/^https?:\/\//i.test(assetPath)) return encodeURI(assetPath);
    const origin = new URL(ENV.API_BASE_URL).origin;
    return encodeURI(`${origin}/${assetPath.replace(/^\/+/, "")}`);
  } catch {
    return encodeURI(assetPath);
  }
}
