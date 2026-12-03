'use client';

import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { locationHref, locations, type Location } from '@/lib/site';

const MapView = dynamic(() => import('./MapView'), {
  ssr: false,
  loading: () => <div className="grid h-full w-full place-items-center bg-[#EAE6DF] text-sm text-navy/50">Loading map…</div>,
});

// Map for a suburb page: the suburb plus its neighbours. Tapping another pin opens that suburb's page.
export default function LocationMap({ current, nearby }: { current: string; nearby: string[] }) {
  const router = useRouter();
  const list = [current, ...nearby].map((n) => locations.find((l) => l.name === n)).filter(Boolean) as Location[];
  return (
    <MapView
      locations={list}
      selected={current}
      onSelect={(name) => {
        const l = locations.find((x) => x.name === name);
        if (l && name !== current) router.push(locationHref(l.slug));
      }}
    />
  );
}
