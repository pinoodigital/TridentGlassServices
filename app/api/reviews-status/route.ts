import { NextResponse } from 'next/server';
import { getReviews } from '@/lib/reviews';

// Quick health check for the Google reviews connection: open /api/reviews-status in a browser.
// Never returns the API key itself.
export const dynamic = 'force-dynamic';

export async function GET() {
  const d = await getReviews({ fresh: true });
  return NextResponse.json({
    connected: d.source !== 'snapshot',
    source: d.source,
    rating: d.rating,
    total: d.total,
    reviewsReturned: d.reviews.length,
    error: d.error ?? null,
    placesKeySet: Boolean(process.env.GOOGLE_PLACES_API_KEY?.trim()),
    placeIdSet: Boolean(process.env.GOOGLE_PLACE_ID?.trim()),
    placeIdLooksRight: /^ChIJ/.test(process.env.GOOGLE_PLACE_ID?.trim() ?? ''),
  });
}
