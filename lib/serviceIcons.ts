import {
  AppWindow, Building2, CookingPot, DoorClosed, DoorOpen, Fence, House, Layers, RefreshCw, Ruler, ShowerHead, Sparkles, Store, Table,
  ToggleRight, Waves, Wrench, type LucideIcon,
} from 'lucide-react';

export const serviceIcons: Record<string, LucideIcon> = {
  'glass-repairs': Wrench,
  'glass-replacement': RefreshCw,
  'sliding-glass-doors': DoorOpen,
  'shower-screens': ShowerHead,
  'office-partitions': Building2,
  'pool-fencing': Waves,
  'window-glazing': AppWindow,
  'shop-fronts': Store,
  'double-glazing': Layers,
  'windows-doors': DoorClosed,
  'glass-balustrade': Fence,
  'glass-roof': House,
  'glass-splashbacks': CookingPot,
  mirrors: Sparkles,
  'table-tops': Table,
  'switch-glass': ToggleRight,
  'custom-glass': Ruler,
};

export const iconFor = (slug: string): LucideIcon => serviceIcons[slug] ?? Wrench;
