import { heroPlaylistId, labChannelId, playlistSnapshot, unlistedAllowedIds, type Video } from '@/content/videos';

const AGE_UNITS: Record<string, number> = {
  second: 1, minute: 60, hour: 3600, day: 86400, week: 604800, month: 2629800, year: 31557600,
};

/** "3 weeks ago" (anywhere in the serialized metadata) → seconds; unknown → Infinity */
function ageSeconds(metaJson: string): number {
  const m = metaJson.match(/(\d+)\s+(second|minute|hour|day|week|month|year)s?\s+ago/);
  return m ? parseInt(m[1], 10) * AGE_UNITS[m[2]] : Number.POSITIVE_INFINITY;
}

type Item = Video & { age: number; own: boolean };

/** One page (up to 100 items) of a YouTube playlist via the public web endpoint (no API key). */
async function browsePlaylist(listId: string): Promise<Item[]> {
  const res = await fetch(
    'https://www.youtube.com/youtubei/v1/browse?key=AIzaSyAO_FJ2SlqU8Q4STEHLGCilw_Y9_11qcW8',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        context: { client: { clientName: 'WEB', clientVersion: '2.20240101.00.00' } },
        browseId: `VL${listId}`,
      }),
      next: { revalidate: 600 },
    }
  );
  if (!res.ok) return [];
  const data = await res.json();
  const out: Item[] = [];
  const seen = new Set<string>();
  // "own" = uploaded by the lab channel (its id or name appears in the item's byline)
  const isOwn = (o: unknown) => {
    const json = JSON.stringify(o ?? {});
    return json.includes(labChannelId) || json.includes('"RIM Lab."');
  };
  const walk = (o: unknown): void => {
    if (Array.isArray(o)) { o.forEach(walk); return; }
    if (!o || typeof o !== 'object') return;
    const rec = o as Record<string, unknown>;
    // New web UI ("lockupViewModel") and classic ("playlistVideoRenderer") shapes
    const lv = rec.lockupViewModel as Record<string, unknown> | undefined;
    if (lv && typeof lv.contentId === 'string') {
      const meta = lv.metadata as { lockupMetadataViewModel?: { title?: { content?: string } } } | undefined;
      const title = meta?.lockupMetadataViewModel?.title?.content ?? '';
      if (title && !seen.has(lv.contentId)) {
        seen.add(lv.contentId);
        out.push({ id: lv.contentId, title, age: ageSeconds(JSON.stringify(lv.metadata ?? {})), own: isOwn(lv) });
      }
    }
    const pv = rec.playlistVideoRenderer as
      | { videoId?: string; title?: { runs?: { text?: string }[]; simpleText?: string } }
      | undefined;
    if (pv?.videoId) {
      const title = pv.title?.simpleText ?? (pv.title?.runs ?? []).map((r) => r.text ?? '').join('');
      if (title && !seen.has(pv.videoId)) {
        seen.add(pv.videoId);
        out.push({ id: pv.videoId, title, age: Number.POSITIVE_INFINITY, own: isOwn(pv) });
      }
    }
    Object.values(rec).forEach(walk);
  };
  walk(data);
  return out;
}

/**
 * Fetch the full YouTube "Research" playlist (no API key) — at build time and on each
 * ISR regeneration of the home page (data cached 10 min).
 *
 * UNLISTED videos never reach the site (professor's instruction 2026-11-29 — they are kept
 * unlisted on purpose, and the playlist does contain some): every lab-channel item must also
 * be in the channel's PUBLIC uploads list (or in `unlistedAllowedIds`, the professor's
 * explicit exceptions). Fail-closed: if either list cannot be read, the
 * static snapshot in content/videos.ts (public videos only) is returned instead, so a blocked
 * fetch can neither break the build nor leak an unlisted video.
 * Other unlisted video ids are deliberately NOT written anywhere in this (public) repository.
 */
export async function getResearchPlaylist(): Promise<Video[]> {
  try {
    const [items, uploads] = await Promise.all([
      browsePlaylist(heroPlaylistId),
      browsePlaylist(`UU${labChannelId.slice(2)}`),
    ]);
    if (items.length >= 5 && uploads.length >= 5) {
      const publicOwn = new Set(uploads.map((v) => v.id));
      // newest first; items with unknown age keep their playlist position at the end
      return items
        .map((v, i) => ({ ...v, i }))
        .filter((v) => !v.own || publicOwn.has(v.id) || unlistedAllowedIds.includes(v.id))
        .sort((a, b) => (a.age - b.age) || (a.i - b.i))
        .map(({ id, title }) => ({ id, title }));
    }
  } catch { /* fall through */ }
  return playlistSnapshot;
}
