const RAW_BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Normalized basePath without trailing slash (e.g. "/NalarDigital" or "").
 */
export const BASE_PATH =
  RAW_BASE_PATH === "/" ? "" : RAW_BASE_PATH.replace(/\/+$/, "");

/**
 * Prefixes root-relative public asset paths ("/images/...", "/assets/...")
 * with the configured Next.js basePath so static exports hosted under a subpath
 * (e.g. GitHub Pages project sites) resolve all assets without 404 errors.
 */
export function withBasePath(path: string, basePath: string = BASE_PATH): string {
  if (!path) return path;
  if (
    /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(path) ||
    !path.startsWith("/")
  ) {
    return path;
  }

  const normalizedBase =
    basePath === "/" ? "" : basePath.replace(/\/+$/, "");

  if (!normalizedBase) return path;

  if (path === normalizedBase || path.startsWith(`${normalizedBase}/`)) {
    return path;
  }

  return `${normalizedBase}${path}`;
}
