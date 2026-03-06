/**
 * Instagram Graph API client — fetches latest media from @swadeshi_hotels.
 *
 * Required env var:
 *   INSTAGRAM_ACCESS_TOKEN  — long-lived user access token (never expires if refreshed)
 *
 * Docs: https://developers.facebook.com/docs/instagram-basic-display-api/reference/media
 */

export interface InstagramPost {
  id: string;
  mediaType: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
  mediaUrl: string;
  thumbnailUrl?: string; // for VIDEO
  permalink: string;
  caption?: string;
  timestamp: string;
}

interface GraphMediaEdge {
  id: string;
  media_type: string;
  media_url: string;
  thumbnail_url?: string;
  permalink: string;
  caption?: string;
  timestamp: string;
}

interface GraphResponse {
  data: GraphMediaEdge[];
  paging?: { cursors?: { before?: string; after?: string } };
  error?: { message: string };
}

const ACCESS_TOKEN = import.meta.env.INSTAGRAM_ACCESS_TOKEN as string | undefined;
const BASE_URL = 'https://graph.instagram.com/v19.0';

/**
 * Fetches the latest `limit` posts from the authenticated Instagram account.
 * Returns an empty array if the token is missing or the API call fails.
 */
export async function fetchInstagramPosts(limit = 6): Promise<InstagramPost[]> {
  if (!ACCESS_TOKEN) {
    return [];
  }

  const fields = 'id,media_type,media_url,thumbnail_url,permalink,caption,timestamp';
  const url = `${BASE_URL}/me/media?fields=${fields}&limit=${limit}&access_token=${ACCESS_TOKEN}`;

  const res = await fetch(url, {
    headers: { Accept: 'application/json' },
    // 5-minute timeout via AbortSignal
    signal: AbortSignal.timeout(5_000),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({})) as GraphResponse;
    throw new Error(
      `Instagram API error ${res.status}: ${body.error?.message ?? res.statusText}`
    );
  }

  const json = await res.json() as GraphResponse;

  return (json.data ?? [])
    .filter((p) => p.media_type !== 'VIDEO' || Boolean(p.thumbnail_url))
    .map<InstagramPost>((p) => ({
      id: p.id,
      mediaType: p.media_type as InstagramPost['mediaType'],
      mediaUrl: p.media_type === 'VIDEO' ? (p.thumbnail_url ?? p.media_url) : p.media_url,
      thumbnailUrl: p.thumbnail_url,
      permalink: p.permalink,
      caption: p.caption,
      timestamp: p.timestamp,
    }));
}
