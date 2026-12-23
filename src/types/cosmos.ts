import type { RouteKey, LocalizedText } from './i18n';

export interface CosmicPillar {
  id: Exclude<RouteKey, 'home' | 'about' | 'services' | 'booking' | 'contact'>;
  index: string;
  sanskritName: string;
  path: string;
  title: LocalizedText;
  summary: LocalizedText;
  coordinateNote: LocalizedText;
}

export interface CelestialSceneSpec {
  targetFrameId: string;
  rendererTarget: 'threejs-r3f-phase-2';
  axialTiltDeg: number;
  eclipticDivisions: number;
  nakshatraArcCount: number;
  orbitalRings: ReadonlyArray<{
    id: string;
    label: string;
    sanskrit: string;
    radiusRatio: number;
    eccentricity: number;
    speedFactor: number;
  }>;
}
