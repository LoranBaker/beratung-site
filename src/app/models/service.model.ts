
// models/service.model.ts
export interface EnergyService {
  id: string;
  name: string;
  description?: string;
  originalCost: string;
  subsidy: string;
  finalPrice: string;
  subtext?: string;
  subtext2?: string;
  finalPrice2?: string;
  icon: string;
  highlight?: boolean;
  featured?: boolean;
}

export interface ContactInfo {
  name: string;
  address: string;
  phone: string;
  email: string;
}