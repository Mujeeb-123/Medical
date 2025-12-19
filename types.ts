
export type Theme = 'clinical' | 'serenity' | 'midnight';

export interface SymptomExplanation {
  acknowledgement: string;
  symptomOverview: string;
  contributingFactors: string[];
  selfCare: string[];
  whenToSeekHelp: string[];
  reassurance: string;
  disclaimer: string;
  isEmergency: boolean;
}

export interface HistoryItem {
  id: string;
  query: string;
  explanation: SymptomExplanation;
  timestamp: number;
}
