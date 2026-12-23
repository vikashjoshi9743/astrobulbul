export type SupportedLanguage = 'en' | 'hi';

export interface LocalizedText {
  en: string;
  hi: string;
}

export type RouteKey =
  | 'home'
  | 'about'
  | 'services'
  | 'loveMatch'
  | 'stories'
  | 'guides'
  | 'privacyFaq'
  | 'privacyPolicy'
  | 'terms'
  | 'booking'
  | 'contact'
  | 'india'
  | 'uk'
  | 'canada'
  | 'australia'
  | 'usa'
  | 'uae'
  | 'locations'
  | 'universe'
  | 'navagraha'
  | 'rashis'
  | 'nakshatra'
  | 'sanatan'
  | 'panchang';

export interface NavItem {
  key: RouteKey;
  path: string;
  label: LocalizedText;
}

export interface ModulePreviewSpec {
  key: Exclude<
    RouteKey,
    | 'home'
    | 'about'
    | 'booking'
    | 'loveMatch'
    | 'stories'
    | 'guides'
    | 'privacyFaq'
    | 'privacyPolicy'
    | 'terms'
    | 'india'
    | 'uk'
    | 'canada'
    | 'australia'
    | 'usa'
    | 'uae'
    | 'locations'
  >;
  path: string;
  sanskritTerm: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  phaseRoadmap: {
    phaseLabel: LocalizedText;
    capabilities: LocalizedText[];
  };
}
