export interface DeepLinkState {
  projectId: string | null;
  resumeOpen: boolean;
}

/**
 * Parses ?project=<id> / ?resume=1 (or #project=<id> / #resume fallback)
 * without treating root query params as a 404 path.
 */
export function parseDeepLink(search: string, hash: string): DeepLinkState {
  const params = new URLSearchParams(search);
  const hashClean = hash.startsWith("#") ? hash.slice(1) : hash;
  const hashParams = new URLSearchParams(
    hashClean.includes("=") ? hashClean : ""
  );

  const projectId =
    params.get("project") || hashParams.get("project") || null;

  const resumeParam = params.get("resume") || hashParams.get("resume");
  const resumeOpen =
    resumeParam === "1" ||
    resumeParam === "true" ||
    hashClean === "resume";

  return { projectId, resumeOpen };
}

/**
 * Builds the canonical URL search string for the current modal state.
 */
export function buildDeepLinkSearch(state: DeepLinkState): string {
  const params = new URLSearchParams();
  if (state.projectId) {
    params.set("project", state.projectId);
  } else if (state.resumeOpen) {
    params.set("resume", "1");
  }
  const encoded = params.toString();
  return encoded ? `?${encoded}` : "";
}

/**
 * Builds a full shareable URL for a specific project case study.
 */
export function buildShareableProjectUrl(
  origin: string,
  projectId: string
): string {
  return `${origin}/?project=${encodeURIComponent(projectId)}`;
}
