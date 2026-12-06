import type { RecognitionMode, Stroke } from "../../shared/src/index.js";

export interface RecognitionRequest {
  strokes: Stroke[];
  mode: RecognitionMode;
  alphabet?: string;
  language?: string;
}

export interface RecognitionAlternative {
  text: string;
  confidence: number;
}

export interface RecognitionResult {
  alternatives: RecognitionAlternative[];
  acceptedText?: string;
}

export interface RecognitionProvider {
  recognize(request: RecognitionRequest): Promise<RecognitionResult>;
}
