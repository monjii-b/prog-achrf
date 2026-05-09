export interface EmotionResult {
  emotion: string;
  score: number;
  color: string;
  icon: string;
}

export interface ImageAnalysis {
  colors: { hex: string; name: string; percentage: number }[];
  composition: string;
  mood: string;
  psychologicalImpact: string;
  reliabilityScore: number;
  technicalQuality: number;
  emotions: EmotionResult[];
  tags: string[];
}

export interface FakeRealResult {
  isFake: boolean;
  confidence: number;
  indicators: string[];
  explanation: string;
}

export interface GameRound {
  id: number;
  imageUrl: string;
  isFake: boolean;
  score: number;
}
