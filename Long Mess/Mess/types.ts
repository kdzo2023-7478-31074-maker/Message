
export interface FlowerStyle {
  colors: string[];
  petalCount: number;
  petalRoundness: number;
  bloomDensity: number;
  name: string;
}

export interface AnimationParams {
  speed: number;
  wind: number;
  scale: number;
}

export interface ExclusionZone {
  x: number;
  y: number;
  radius: number;
}

export type AppView = 'art' | 'letter' | 'long-message';
