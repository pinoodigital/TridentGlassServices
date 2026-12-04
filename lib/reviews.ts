// Live Google reviews for the testimonials section.
//
// Two ways to connect (set these as Environment Variables in Vercel → Project → Settings):
//
// 1) Google Business Profile API — ALL reviews (recommended, you own the profile)
//    GBP_CLIENT_ID, GBP_CLIENT_SECRET, GBP_REFRESH_TOKEN  (OAuth client + refresh token for the owner account)
//    GBP_ACCOUNT_ID, GBP_LOCATION_ID                       (numbers only, e.g. 1234567890)
//
// 2) Google Places API (New) — rating, total count and up to 5 reviews (quick to set up)
//    GOOGLE_PLACES_API_KEY, TRIDENT_PLACE_ID
//
// TRIDENT_PLACE_ID is also used for the "Write a review" link.
// Results are cached and refreshed every 6 hours. With nothing set, the section shows the
// rating snapshot from lib/site.ts and links to Google — no reviews are ever made up.

import { site } from './site';

export type Review = {
  id: string;
  author: string;
  photo?: string;
  authorUrl?: string;
  rating: number;
  text: string;
  time?: string; // ISO date
  relative?: string;
  reply?: string;
};

export type ReviewData = {
  source: 'gbp' | 'places' | 'snapshot';
  rating: number;
  total: number;
  reviews: Review[];
  readUrl: string;
  writeUrl: string;
  error?: string;
};

const REVALIDATE = 60 * 60 * 6;
const STARS: Record<string, number> = { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5 };

const env = (k: string) => process.env[k]?.trim() || undefined;
// A Place ID is one word — ignore anything pasted after it (e.g. an address).
const placeIdEnv = () => env('TRIDENT_PLACE_ID')?.split(/\s+/)[0] || site.googlePlaceId;

function links() {
  const placeId = placeIdEnv();
  return {
    readUrl: placeId ? `https://search.google.com/local/reviews?placeid=${placeId}` : site.googleReviewsUrl,
    writeUrl: placeId ? `https://search.google.com/local/writereview?placeid=${placeId}` : site.googleReviewsUrl,
  };
}

// Google adds "(Translated by Google) … (Original) …" to some comments — keep the original text.
function cleanText(t = '') {
  const orig = t.split('(Original)')[1];
  if (orig) return orig.trim();
  return t.split('(Translated by Google)')[0].trim();
}

async function fromBusinessProfile(fresh = false): Promise<ReviewData | null> {
  const [id, secret, refresh, account, location] = ['GBP_CLIENT_ID', 'GBP_CLIENT_SECRET', 'GBP_REFRESH_TOKEN', 'GBP_ACCOUNT_ID', 'GBP_LOCATION_ID'].map(env);
  if (!id || !secret || !refresh || !account || !location) return null;

  const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: id, client_secret: secret, refresh_token: refresh, grant_type: 'refresh_token' }),
    ...(fresh ? { cache: 'no-store' as const } : { next: { revalidate: 60 * 50 } }),
  });
  if (!tokenRes.ok) throw new Error(`GBP token ${tokenRes.status}`);
  const { access_token } = (await tokenRes.json()) as { access_token: string };

  type GbpReview = {
    reviewId: string;
    reviewer?: { displayName?: string; profilePhotoUrl?: string; isAnonymous?: boolean };
    starRating?: string;
    comment?: string;
    createTime?: string;
    reviewReply?: { comment?: string };
  };
  const all: GbpReview[] = [];
  let pageToken: string | undefined;
  let rating = 0;
  let total = 0;
  for (let i = 0; i < 10; i++) {
    const url = new URL(`https://mybusiness.googleapis.com/v4/accounts/${account}/locations/${location}/reviews`);
    url.searchParams.set('pageSize', '50');
    url.searchParams.set('orderBy', 'updateTime desc');
    if (pageToken) url.searchParams.set('pageToken', pageToken);
    const res = await fetch(url, { headers: { Authorization: `Bearer ${access_token}` }, ...(fresh ? { cache: 'no-store' as const } : { next: { revalidate: REVALIDATE } }) });
    if (!res.ok) throw new Error(`GBP reviews ${res.status}`);
    const j = (await res.json()) as { reviews?: GbpReview[]; averageRating?: number; totalReviewCount?: number; nextPageToken?: string };
    all.push(...(j.reviews ?? []));
    rating = j.averageRating ?? rating;
    total = j.totalReviewCount ?? total;
    pageToken = j.nextPageToken;
    if (!pageToken) break;
  }

  return {
    source: 'gbp',
    rating: Math.round(rating * 10) / 10,
    total,
    ...links(),
    reviews: all.map((r) => ({
      id: r.reviewId,
      author: r.reviewer?.isAnonymous ? 'A Google user' : r.reviewer?.displayName || 'A Google user',
      photo: r.reviewer?.profilePhotoUrl,
      rating: STARS[r.starRating ?? ''] ?? 5,
      text: cleanText(r.comment),
      time: r.createTime,
      reply: r.reviewReply?.comment ? cleanText(r.reviewReply.comment) : undefined,
    })),
  };
}

async function fromPlaces(fresh = false): Promise<ReviewData | null> {
  const key = env('GOOGLE_PLACES_API_KEY');
  const placeId = placeIdEnv();
  if (!key || !placeId) return null;
  const res = await fetch(`https://places.googleapis.com/v1/places/${placeId}?languageCode=en`, {
    headers: { 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': 'rating,userRatingCount,reviews,googleMapsUri' },
    ...(fresh ? { cache: 'no-store' as const } : { next: { revalidate: REVALIDATE } }),
  });
  if (!res.ok) {
    // Google explains the problem in the body (API not enabled, billing off, key restricted, bad Place ID…)
    let msg = '';
    try {
      msg = ((await res.json()) as { error?: { message?: string } }).error?.message ?? '';
    } catch {}
    throw new Error(`Places ${res.status}${msg ? `: ${msg}` : ''}`);
  }
  type PlaceReview = {
    name: string;
    rating?: number;
    relativePublishTimeDescription?: string;
    publishTime?: string;
    text?: { text?: string };
    originalText?: { text?: string };
    authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
  };
  const j = (await res.json()) as { rating?: number; userRatingCount?: number; reviews?: PlaceReview[]; googleMapsUri?: string };
  if (!j.rating && !j.reviews?.length)
    throw new Error('Places: this Place ID has no rating or reviews on Google. It is probably not your main Business Profile listing.');
  return {
    source: 'places',
    rating: j.rating ?? 0,
    total: j.userRatingCount ?? 0,
    ...links(),
    reviews: (j.reviews ?? []).map((r) => ({
      id: r.name,
      author: r.authorAttribution?.displayName || 'A Google user',
      photo: r.authorAttribution?.photoUri,
      authorUrl: r.authorAttribution?.uri,
      rating: r.rating ?? 5,
      text: (r.originalText?.text || r.text?.text || '').trim(),
      time: r.publishTime,
      relative: r.relativePublishTimeDescription,
    })),
  };
}

export async function getReviews({ fresh = false } = {}): Promise<ReviewData> {
  let error: string | undefined;
  for (const load of [fromBusinessProfile, fromPlaces]) {
    try {
      const d = await load(fresh);
      if (d) return { ...d, reviews: d.reviews.filter((r) => r.text) };
    } catch (e) {
      error = (e as Error).message;
      console.error('[reviews]', error);
    }
  }
  return { source: 'snapshot', rating: Number(site.rating), total: site.reviewCount, reviews: [], ...links(), error };
}

/** Find candidate listings by name, to pick the right Place ID (used by /api/reviews-status?find=...). */
export async function findPlaces(query: string) {
  const key = env('GOOGLE_PLACES_API_KEY');
  if (!key) return { error: 'GOOGLE_PLACES_API_KEY is not set' };
  const res = await fetch('https://places.googleapis.com/v1/places:searchText', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': key,
      'X-Goog-FieldMask': 'places.id,places.displayName,places.formattedAddress,places.rating,places.userRatingCount',
    },
    body: JSON.stringify({ textQuery: query, regionCode: 'AU' }),
    cache: 'no-store',
  });
  const j = (await res.json()) as {
    places?: { id: string; displayName?: { text?: string }; formattedAddress?: string; rating?: number; userRatingCount?: number }[];
    error?: { message?: string };
  };
  if (!res.ok) return { error: `Places ${res.status}: ${j.error?.message ?? ''}` };
  return {
    results: (j.places ?? []).map((p) => ({ placeId: p.id, name: p.displayName?.text, address: p.formattedAddress, rating: p.rating ?? null, reviews: p.userRatingCount ?? 0 })),
  };
}
