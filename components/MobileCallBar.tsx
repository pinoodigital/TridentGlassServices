import { Phone } from 'lucide-react';
import { site } from '@/lib/site';

export default function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-navy/10 bg-white/90 p-3 backdrop-blur-xl sm:hidden">
      <div className="grid grid-cols-2 gap-2">
        <a href={site.phoneHref} className="btn-dark !py-3">
          <Phone className="h-4 w-4" /> Call now
        </a>
        <a href="/#quote" className="btn-primary !py-3">
          Free quote
        </a>
      </div>
    </div>
  );
}
