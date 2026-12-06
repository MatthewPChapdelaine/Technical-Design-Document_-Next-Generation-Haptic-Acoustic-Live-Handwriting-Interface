export type Instrument = "pencil" | "crayon" | "marker" | "ballpoint" | "fountain";

export interface StrokePoint {
  x: number;
  y: number;
  pressure: number;
  tiltX: number;
  tiltY: number;
  timestamp: number;
  pointerId: number;
}

export interface Stroke {
  id: string;
  instrument: Instrument;
  color: string;
  width: number;
  points: StrokePoint[];
  createdAt: number;
  endedAt?: number;
}

export interface KinematicState {
  speed: number;
  pressure: number;
  tilt: number;
  direction: number;
}

export type RecognitionMode = "pure-ink" | "text" | "code";
