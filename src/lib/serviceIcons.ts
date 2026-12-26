import {
  Baby,
  BookOpen,
  Briefcase,
  Building2,
  CalendarDays,
  CalendarHeart,
  Clock,
  Coins,
  Compass,
  Eye,
  Feather,
  Flame,
  Flower2,
  Gem,
  Globe,
  GraduationCap,
  Hash,
  Heart,
  HeartCrack,
  HeartHandshake,
  Home,
  Layers,
  MoonStar,
  Orbit,
  Plane,
  RefreshCw,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Sprout,
  Star,
  Sun,
  TrendingUp,
  Users,
  Wand2,
  type LucideIcon,
} from 'lucide-react';

/**
 * Consistent, warm, women-friendly Lucide icons mapped to every
 * Astro Aaradhya main category, extra home offering, and all 46 sub-services.
 */
export const CATEGORY_ICON_MAP: Record<string, LucideIcon> = {
  'love-relationship': HeartHandshake,
  'marriage-astrology': Gem,
  'husband-married-life': Home,
  'career-finance': Briefcase,
  'family-children': Users,
  'personal-spiritual': Flower2,
  'special-readings': MoonStar,
  'vastu-home-energy': Compass,
  'muhurta-panchang': CalendarHeart,
};

export const SUB_SERVICE_ICON_MAP: Record<string, LucideIcon> = {
  // 1. Love & Relationship (9)
  'love-problems': Heart,
  'breakup-separation': HeartCrack,
  'ex-partner-reading': RefreshCw,
  'one-sided-love': Feather,
  'cheating-trust-issues': ShieldAlert,
  'relationship-compatibility': HeartHandshake,
  'soulmate-reading': Star,
  'twin-flame-reading': Flame,
  'long-distance-relationship': Globe,

  // 2. Marriage Astrology (8)
  'marriage-prediction': CalendarHeart,
  'marriage-delay': Clock,
  'love-marriage': Heart,
  'arranged-marriage': Users,
  'future-life-partner': Sparkles,
  'kundli-matching': Orbit,
  'second-marriage': Flower2,
  'marriage-compatibility': Gem,

  // 3. Husband & Married Life (6)
  'husband-wife-problems': Scale,
  'marital-conflicts': ShieldAlert,
  'emotional-distance': HeartCrack,
  'trust-understanding': ShieldCheck,
  'in-laws-problems': Home,
  'married-life-guidance': HeartHandshake,

  // 4. Career & Finance (6)
  'career-prediction': Compass,
  'job-promotion': TrendingUp,
  'business-astrology': Building2,
  'financial-stability': Coins,
  'career-change': RefreshCw,
  'foreign-career-opportunities': Plane,

  // 5. Family & Children (5)
  'family-problems': Home,
  'family-harmony': Flower2,
  'children-parenting': Baby,
  'child-education': GraduationCap,
  'family-relationship-guidance': Users,

  // 6. Personal & Spiritual Growth (6)
  'life-path-reading': Compass,
  'self-confidence': Sun,
  'personal-growth': Sprout,
  'spiritual-guidance': Flower2,
  'future-prediction': Eye,
  'birth-chart-reading': Orbit,

  // 7. Special Astrology Readings (6)
  'tarot-card-reading': Layers,
  'numerology-reading': Hash,
  'vedic-astrology': BookOpen,
  'horoscope-reading': MoonStar,
  'planetary-remedies': Wand2,
  'annual-prediction': CalendarDays,
};

export function getServiceCategoryIcon(categoryId: string): LucideIcon {
  return CATEGORY_ICON_MAP[categoryId] ?? Sparkles;
}

export function getSubServiceIcon(
  subServiceId: string,
  fallbackCategoryId?: string
): LucideIcon {
  if (SUB_SERVICE_ICON_MAP[subServiceId]) {
    return SUB_SERVICE_ICON_MAP[subServiceId];
  }
  if (fallbackCategoryId && CATEGORY_ICON_MAP[fallbackCategoryId]) {
    return CATEGORY_ICON_MAP[fallbackCategoryId];
  }
  return Sparkles;
}
