
export enum SceneType {
  INTRO = 'INTRO',
  POINTS = 'GL_POINTS',
  LINES = 'GL_LINES',
  STRIP = 'GL_LINE_STRIP',
  LOOP = 'GL_LINE_LOOP',
  POLYGON = 'GL_POLYGON',
  ATTRIBUTES = 'ATTRIBUTES',
  DDA = 'DDA_ALGORITHM',
  BRESENHAM_LINE = 'BRESENHAM_LINE',
  BRESENHAM_CIRCLE = 'BRESENHAM_CIRCLE',
  WAVEFORM = 'SIGNAL_WAVEFORM',
  SUMMARY = 'SUMMARY',
  OUTRO = 'OUTRO',
  FOREST = 'FOREST',
  CITY = 'CITY',
  OCEAN = 'OCEAN'
}

export interface StorySegment {
  id: SceneType;
  title: string;
  text: string;
  voiceName: string;
}

export interface AudioState {
  loading: boolean;
  playing: boolean;
  error: string | null;
}

export type UserRecordings = Record<string, AudioBuffer | null>;

export interface VoiceProfile {
  id: string;
  name: string;
  recordings: UserRecordings;
  timestamp: number;
}
