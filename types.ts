export interface Particle {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  density: number;
  color: string;
  uintColor: number; // Pre-calculated 32-bit color for fast buffer writing
}

export interface MouseState {
  x: number | null;
  y: number | null;
  radius: number;
}