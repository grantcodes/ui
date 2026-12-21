// Credential-bearing query parameters, JSON fields and bearer headers that must never reach logs.
const secretParameters =
  /([?&;](?:code|state|code_verifier|code_challenge|token|access_token|refresh_token|id_token|client_secret|password)=)[^&\s"'#]+/gi;
const secretFields =
  /("(?:code|state|code_verifier|token|access_token|refresh_token|id_token|client_secret|password)"\s*:\s*")[^"]*(")/gi;
const bearer = /\b(Bearer)\s+[A-Za-z0-9._~+/=-]+/gi;

/** Removes credentials from text destined for logs. */
export function redact(text: string) {
  return text
    .replace(secretParameters, '$1<redacted>')
    .replace(secretFields, '$1<redacted>$2')
    .replace(bearer, '$1 <redacted>');
}

/** Serialises a thrown value as a redacted, bounded `{ name, message, stack }`: never its cause, request or response. */
export function serializeError(value: unknown) {
  // Error-shaped objects too, such as a browser report's `{ name, message, stack }`.
  if (value instanceof Error || (value && typeof (value as Error).message === 'string')) {
    const { name, message, stack } = value as Error;
    return {
      name: typeof name === 'string' ? name : 'Error',
      message: redact(message).slice(0, 4000),
      stack: typeof stack === 'string' ? redact(stack).slice(0, 4000) : undefined,
    };
  }
  if (typeof value === 'string') return { name: 'Error', message: redact(value).slice(0, 4000) };
  return { name: 'NonError', message: 'Non-error value thrown' };
}
