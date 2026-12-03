/**
 * Session identity.
 *
 * Reuse the Magpie conversation session id from `chat.headers`
 * (input.sessionID — stable across turns of one conversation) instead of
 * generating a fresh UUID per request, which the reviewed plugin did and
 * which hurts caching and conversation continuity.
 *
 * A generated UUID is used ONLY as a fallback when Magpie supplies no
 * session id at all, and it is cached for the life of this process under a
 * single fallback key so repeated calls without a session id do not mint
 * a new identity every time.
 */

const byConversation = new Map<string, string>();

export const MUSE_SESSION_HEADER = "x-muse-session-id";

/** Return the stable session id for a Magpie conversation. */
export function resolveSessionId(magpieSessionId?: string): string {
  if (magpieSessionId) {
    const existing = byConversation.get(magpieSessionId);
    if (existing) return existing;
    byConversation.set(magpieSessionId, magpieSessionId);
    return magpieSessionId;
  }
  const fallback = byConversation.get("__fallback__");
  if (fallback) return fallback;
  const generated = crypto.randomUUID();
  byConversation.set("__fallback__", generated);
  return generated;
}

/** Test / diagnostics helper: how many conversation sessions are cached. */
export function cachedSessionCount(): number {
  return byConversation.size;
}

export function clearSessionCache(): void {
  byConversation.clear();
}
