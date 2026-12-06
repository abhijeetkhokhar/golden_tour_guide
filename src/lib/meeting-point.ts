/**
 * Helpers for the meeting point pages. They only read the existing map embed URL in
 * src/data/tours.ts (its `q` parameter is the meeting point's address); nothing is stored.
 */

/** The address encoded in a Google Maps embed URL, or undefined if it has none. */
export function addressFromMapUrl(mapEmbedUrl: string): string | undefined {
  try {
    const q = new URL(mapEmbedUrl).searchParams.get("q");
    return q?.trim() || undefined;
  } catch {
    return undefined;
  }
}

/** A Google Maps link that opens directions-ready search for the same address. */
export function mapsLinkFromMapUrl(mapEmbedUrl: string): string | undefined {
  const address = addressFromMapUrl(mapEmbedUrl);
  return address
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
    : undefined;
}
