import type { Instrument, Stroke, StrokePoint } from "../../shared/src/index.js";

export type StrokeListener = (stroke: Stroke) => void;

export class StrokeEngine {
  private readonly strokes = new Map<string, Stroke>();
  private readonly listeners = new Set<StrokeListener>();

  startStroke(id: string, instrument: Instrument, width = 2): Stroke {
    const stroke: Stroke = {
      id,
      instrument,
      color: "#111827",
      width,
      points: [],
      createdAt: performance.now()
    };
    this.strokes.set(id, stroke);
    this.emit(stroke);
    return stroke;
  }

  addPoint(id: string, point: StrokePoint): Stroke {
    const stroke = this.strokes.get(id);
    if (!stroke) throw new Error(`Unknown stroke: ${id}`);
    const updated = { ...stroke, points: [...stroke.points, point] };
    this.strokes.set(id, updated);
    this.emit(updated);
    return updated;
  }

  endStroke(id: string): Stroke {
    const stroke = this.strokes.get(id);
    if (!stroke) throw new Error(`Unknown stroke: ${id}`);
    const updated = { ...stroke, endedAt: performance.now() };
    this.strokes.set(id, updated);
    this.emit(updated);
    return updated;
  }

  getStroke(id: string): Stroke | undefined {
    return this.strokes.get(id);
  }

  subscribe(listener: StrokeListener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private emit(stroke: Stroke): void {
    for (const listener of this.listeners) listener(stroke);
  }
}
