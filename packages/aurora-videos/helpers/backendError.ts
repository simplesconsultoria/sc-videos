/** What PloneClient rejects with when Plone answers with an error. */
interface PloneClientError {
  status?: unknown;
  data?: {
    error?: string;
    message?: string;
  };
}

/**
 * Turns an error from a PloneClient call into a JSON response: Plone's own
 * message and status when it gave them, else `fallback` and a 502.
 *
 * @param error - What the PloneClient call threw.
 * @param fallback - The message when Plone gave none.
 * @returns The error response.
 */
export function backendErrorResponse(error: unknown, fallback: string) {
  const { status, data } = (
    typeof error === 'object' && error !== null ? error : {}
  ) as PloneClientError;
  const code = Number(status);
  return Response.json(
    { error: data?.error || data?.message || fallback },
    { status: code >= 400 && code < 600 ? code : 502 },
  );
}
