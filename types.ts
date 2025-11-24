export enum AppView {
  DASHBOARD = 'DASHBOARD',
  STRATEGY = 'STRATEGY',
  SIMULATOR = 'SIMULATOR',
  ROADMAP = 'ROADMAP',
  RISK = 'RISK'
}

export interface SimulationConfig {
  productCost: number; 
  packagingCost: number; 
  logisticsCost: number; 
  adRevenuePerUnit: number; // NEW: 广告补贴收入
  retailPrice: number; 
  vipEntryFee: number;
  vipCommissionRate: number; 
  agentEntryFee: number;
  agentDiscountRate: number; 
  factoryEntryFee: number;
  factoryDiscountRate: number; 
}

export interface ProfitResult {
  marginPerUnit: number;
  roi: number;
  breakEvenUnits: number;
  details: string[];
}

export interface RoadmapStep {
  id: string;
  phase: string;
  title: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed';
  date?: string;
}

export interface StrategySection {
  id: string;
  title: string;
  icon: string;
  content: string; // Markdown content
}

export interface AiFusionRequest {
  originalContent: string;
  userIdeas: string;
  sectionTitle: string;
}

export interface AiAnalysisResult {
  loading: boolean;
  content: string;
  error?: string;
  sources?: Array<{
    title: string;
    uri: string;
  }>;
}