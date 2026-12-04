import { NextResponse } from 'next/server';
import { site } from '@/lib/site';
import { findPlaces, getReviews } from '@/lib/reviews';

// Quick health check for the Google reviews connection: open /api/reviews-status in a browser.
// Never returns the API key itself.
export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  // /api/reviews-status?find=Trident Glass Services  → lists matching Google listings with their Place IDs
  const find = new URL(req.url).searchParams.get('find');
  if (find) return NextResponse.json(await findPlaces(find.slice(0, 100)));

  const d = await getReviews({ fresh: true });
  return NextResponse.json({
    connected: d.source !== 'snapshot',
    source: d.source,
    rating: d.rating,
    total: d.total,
    reviewsReturned: d.reviews.length,
    error: d.error ?? null,
    placesKeySet: Boolean(process.env.GOOGLE_PLACES_API_KEY?.trim()),
    placeIdFromVercel: Boolean(process.env.TRIDENT_PLACE_ID?.trim()),
    placeIdInUse: process.env.TRIDENT_PLACE_ID?.trim().split(/\s+/)[0] || site.googlePlaceId,
  });
}
