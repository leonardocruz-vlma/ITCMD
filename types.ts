
export type OpportunityType = 'Sim' | 'Não' | 'Projeto';

export interface StateITCMDData {
  id: string; // State Abbreviation
  name: string;
  opportunity: OpportunityType;
  opportunityLabel: string; // Full text from the table (e.g., "Projeto de Lei nº 7/2024")
  lawDisposition: string; // "Dispõe de Lei Complementar?" column
  temporalAspect: string; // "Aspecto Temporal" column
  observations: string; // "Observações" column from the PDF
}

export interface FilterState {
  searchQuery: string;
  opportunityFilter: 'Todos' | 'Sim' | 'Não' | 'Projeto';
}
