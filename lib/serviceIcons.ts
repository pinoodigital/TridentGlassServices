import {
  AppWindow, Building2, CookingPot, DoorClosed, DoorOpen, Fence, House, Layers, RefreshCw, Ruler, ShowerHead, Sparkles, Store, Table,
  ToggleRight, Waves, Wrench, type LucideIcon,
} from 'lucide-react';

export const serviceIcons: Record<string, LucideIcon> = {
  'glass-repairs-services': Wrench,
  'glass-replacement': RefreshCw,
  'sliding-glass-door': DoorOpen,
  'shower-screens-repairs': ShowerHead,
  'glass-office-partitions': Building2,
  'glass-pool-fencing': Waves,
  'window-glazing-service': AppWindow,
  'shop-fronts': Store,
  'double-glazing-services': Layers,
  'glass-windows-doors': DoorClosed,
  'glass-balustrade-services': Fence,
  'glass-roof-services': House,
  'glass-splashbacks': CookingPot,
  'mirrors-and-lift-mirrors': Sparkles,
  'table-tops-repairs': Table,
  'switch-glass': ToggleRight,
  'custom-glass': Ruler,
};

export const iconFor = (slug: string): LucideIcon => serviceIcons[slug] ?? Wrench;
