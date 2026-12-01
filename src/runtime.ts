import type {
  AudioFileInfo,
  DetectSegmentsOptions,
  DetectSegmentsResult,
  JoinMp3Request,
  SplitSegmentsRequest,
} from './types.js';

export interface AudioBytes {
  name: string;
  data: Uint8Array;
}

export interface AudioRuntime {
  probe(input: AudioBytes): Promise<AudioFileInfo>;
  histogram(input: AudioBytes, bars?: number): Promise<number[]>;
  detectSegments(input: AudioBytes, options: DetectSegmentsOptions): Promise<DetectSegmentsResult>;
  split(input: AudioBytes, request: SplitSegmentsRequest): Promise<AudioBytes[]>;
  join(inputs: AudioBytes[], request: JoinMp3Request): Promise<AudioBytes>;
}
