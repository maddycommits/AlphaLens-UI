export type CapCategory = 'LARGE' | 'MID' | 'SMALL';

export interface Company {
  ticker: string;
  name: string;
  sector: string;
  industry: string;
  exchange: string;
  marketCapCrores: number;
  capCategory: CapCategory;
  description: string;
}
