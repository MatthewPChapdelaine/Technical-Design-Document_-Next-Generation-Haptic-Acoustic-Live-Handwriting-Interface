import type { Instrument, KinematicState, StrokePoint } from "../../shared/src/index.js";

export interface AudioProfile {
  instrument: Instrument;
  substrate: "smooth" | "copy" | "tooth" | "rough";
  baseGain: number;
}

export function deriveKinematics(previous: StrokePoint, current: StrokePoint): KinematicState {
  const dx = current.x - previous.x;
  const dy = current.y - previous.y;
  const dt = Math.max(1, current.timestamp - previous.timestamp);
  const speed = Math.sqrt(dx * dx + dy * dy) / dt;
  const tilt = (Math.abs(current.tiltX) + Math.abs(current.tiltY)) / 2;
  return {
    speed,
    pressure: current.pressure,
    tilt,
    direction: Math.atan2(dy, dx)
  };
}

export interface AcousticControl {
  gain: number;
  playbackRate: number;
  brush: number;
}

export function synthesizeControl(profile: AudioProfile, state: KinematicState): AcousticControl {
  const speedFactor = Math.min(1.5, 0.25 + state.speed * 0.8);
  const substrateFactor = profile.substrate === "rough" ? 1.35 :
    profile.substrate === "tooth" ? 1.15 :
      profile.substrate === "smooth" ? 0.8 : 1;
  return {
    gain: Math.max(0, Math.min(1, profile.baseGain * state.pressure * speedFactor * substrateFactor)),
    playbackRate: Math.max(0.5, Math.min(2, 0.7 + state.speed)),
    brush: Math.max(0, Math.min(1, state.tilt))
  };
}
