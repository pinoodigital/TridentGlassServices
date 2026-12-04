import { getReviews } from '@/lib/reviews';
import ReviewsShowcase from './ReviewsShowcase';

function ago(iso?: string) {
  if (!iso) return undefined;
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
  if (days < 1) return 'today';
  if (days < 7) return days === 1 ? 'yesterday' : `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)} week${days < 14 ? '' : 's'} ago`;
  if (days < 365) return `${Math.floor(days / 30)} month${days < 60 ? '' : 's'} ago`;
  return `${Math.floor(days / 365)} year${days < 730 ? '' : 's'} ago`;
}

// Server component: loads Google reviews (cached) and hands them to the animated showcase.
export default async function GoogleReviews({ className = '', above, below }: { className?: string; above?: string; below?: string }) {
  const data = await getReviews();
  const reviews = data.reviews
    .filter((r) => r.rating >= 4)
    .slice(0, 40)
    .map((r) => ({ ...r, relative: r.relative ?? ago(r.time) }));
  return <ReviewsShowcase className={className} above={above} below={below} data={{ ...data, reviews }} />;
}
