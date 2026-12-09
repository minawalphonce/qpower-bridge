export interface CostCalculationResult {
  basePerChargerEur: number;
  totalBaseMonthlyEur: number;
  addOnsMonthlyEur: number;
  discountMonthlyEur: number;
  effectiveMonthlyEur: number;
  effectiveAnnualEur: number;
  effectivePerChargerEur: number;
  setupFeeEur: number;
  estimatedLegacySavingsEur: number;
}

export interface CostCalculatorState {
  chargePoints: number;
  tier: 'starter' | 'pro' | 'enterprise';
  billingPeriod: 'monthly' | 'annual';
  currencyCode: string;
  includeWhiteLabelApp: boolean;
  includeOcpiRoaming: boolean;
  includeSmartChargingDlm: boolean;
  includeDedicatedSla: boolean;
  includeCustomDomain: boolean;
}
