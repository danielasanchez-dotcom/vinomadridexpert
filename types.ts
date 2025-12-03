export enum AnalysisStatus {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface AnalysisResult {
  rawText: string;
  imagePreview: string;
}

export interface SectionContent {
  title: string;
  content: string;
}