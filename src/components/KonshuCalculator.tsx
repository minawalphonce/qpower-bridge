import React, { useState, useMemo } from 'react';
import {
  Calculator,
  Sparkles,
  Check,
  Download,
  Coins,
  CheckCircle2,
  ArrowRight,
  TrendingDown
} from 'lucide-react';
import { SUPPORTED_CURRENCIES, formatCurrencyValue } from '../data/currencies';
import { CostCalculationResult } from '../types';
import { useAppContext } from '../context/AppContext';

export const KonshuCalculator: React.FC = () => {
  const { openDemo: onOpenDemo, openTrial: onOpenTrial, currency: selectedCurrency, setCurrency: onSelectCurrency } = useAppContext();
  const [chargePoints, setChargePoints] = useState<number>(25);
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'annual'>('annual');
  const [includeWhiteLabelApp, setIncludeWhiteLabelApp] = useState<boolean>(true);
  const [includeOcpiRoaming, setIncludeOcpiRoaming] = useState<boolean>(true);
  const [includeSmartChargingDlm, setIncludeSmartChargingDlm] = useState<boolean>(true);
  const [includeDedicatedSla, setIncludeDedicatedSla] = useState<boolean>(false);
  const [exportedSuccess, setExportedSuccess] = useState(false);

  const results: CostCalculationResult = useMemo(() => {
    let baseRate = 4.5;
    if (chargePoints > 100) baseRate = 2.5;
    else if (chargePoints > 10) baseRate = 3.5;

    const totalBaseMonthly = chargePoints * baseRate;
    let addOns = 0;
    if (includeWhiteLabelApp) addOns += 149;
    if (includeOcpiRoaming) addOns += 89;
    if (includeSmartChargingDlm) addOns += 49;
    if (includeDedicatedSla) addOns += 199;

    const subtotalMonthly = totalBaseMonthly + addOns;
    const discountMonthly = billingPeriod === 'annual' ? subtotalMonthly * 0.2 : 0;
    const effectiveMonthly = subtotalMonthly - discountMonthly;
    const effectiveAnnual = effectiveMonthly * 12;
    const effectivePerCharger = effectiveMonthly / (chargePoints || 1);
    const legacyMonthly = chargePoints * 7.5 + 450;
    const estimatedLegacySavings = Math.max(0, legacyMonthly - effectiveMonthly);

    return {
      basePerChargerEur: baseRate,
      totalBaseMonthlyEur: totalBaseMonthly,
      addOnsMonthlyEur: addOns,
      discountMonthlyEur: discountMonthly,
      effectiveMonthlyEur: effectiveMonthly,
      effectiveAnnualEur: effectiveAnnual,
      effectivePerChargerEur: effectivePerCharger,
      setupFeeEur: 0,
      estimatedLegacySavingsEur: estimatedLegacySavings,
    };
  }, [chargePoints, billingPeriod, includeWhiteLabelApp, includeOcpiRoaming, includeSmartChargingDlm, includeDedicatedSla]);

  const handleExportQuote = () => {
    const quote = {
      qpower_quote_id: `QP-${Date.now()}`,
      platform: "QPower EV Platform Cloud",
      currency: selectedCurrency,
      charge_points_count: chargePoints,
      billing_schedule: billingPeriod,
      monthly_cost: formatCurrencyValue(results.effectiveMonthlyEur, selectedCurrency, true),
      annual_cost: formatCurrencyValue(results.effectiveAnnualEur, selectedCurrency, true),
      cost_per_charger_per_month: formatCurrencyValue(results.effectivePerChargerEur, selectedCurrency, true),
      setup_fee: "€0.00 (Waived for 14-Day Free Trial)"
    };
    const blob = new Blob([JSON.stringify(quote, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `qpower-platform-quote-${chargePoints}-chargers.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setExportedSuccess(true);
    setTimeout(() => setExportedSuccess(false), 3000);
  };

  return (
    <div className="bg-white rounded-3xl border border-[#D4E0D8] p-6 sm:p-10 shadow-lg space-y-8">
      <div className="border-b border-[#E2EAE5] pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#1A2E28] font-headline">
            QPower Cost Calculator
          </h2>
          <p className="text-xs sm:text-sm text-[#3e4946] mt-0.5">
            Calculate your operational software subscription cost on the QPower EV Platform.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportQuote}
            className="px-4 py-2 rounded-xl bg-[#FAFAF8] hover:bg-[#F5F7F6] border border-[#D4E0D8] text-xs font-bold text-[#1A2E28] font-headline flex items-center gap-2 cursor-pointer transition-all"
          >
            <Download className="w-3.5 h-3.5 text-[#007e6e]" />
            <span>Export Quote</span>
          </button>
        </div>
      </div>

      {exportedSuccess && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2 font-mono-code">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Quote downloaded for {chargePoints} charge points!</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div className="p-6 rounded-2xl bg-[#FAFAF8] border border-[#D4E0D8] space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <label className="text-sm font-bold text-[#1A2E28] font-headline block">
                  Connected Charge Points
                </label>
                <span className="text-xs text-[#6e7a76] font-mono-code">
                  Tier: {chargePoints <= 10 ? 'Starter' : chargePoints <= 100 ? 'Pro' : 'Enterprise'}
                </span>
              </div>
              <div className="text-2xl font-extrabold font-mono-code text-[#006356] bg-white px-4 py-1.5 rounded-xl border border-[#D4E0D8]">
                {chargePoints}
              </div>
            </div>

            <input
              type="range"
              min="1"
              max="300"
              value={chargePoints}
              onChange={(e) => setChargePoints(parseInt(e.target.value))}
              className="w-full h-2 bg-[#D4E0D8] rounded-lg appearance-none cursor-pointer accent-[#007e6e]"
            />
          </div>

          <div className="space-y-2">
            <label className="p-3.5 rounded-xl bg-white border border-[#D4E0D8] flex items-center justify-between cursor-pointer">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={includeWhiteLabelApp}
                  onChange={(e) => setIncludeWhiteLabelApp(e.target.checked)}
                  className="w-4 h-4 rounded text-[#006356] accent-[#007e6e]"
                />
                <span className="text-xs font-bold text-[#1A2E28]">Driver Mobile App (iOS / Android)</span>
              </div>
              <span className="text-xs font-mono-code font-bold text-[#006356]">
                +{formatCurrencyValue(149, selectedCurrency)}/mo
              </span>
            </label>

            <label className="p-3.5 rounded-xl bg-white border border-[#D4E0D8] flex items-center justify-between cursor-pointer">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={includeOcpiRoaming}
                  onChange={(e) => setIncludeOcpiRoaming(e.target.checked)}
                  className="w-4 h-4 rounded text-[#006356] accent-[#007e6e]"
                />
                <span className="text-xs font-bold text-[#1A2E28]">OCPI 2.2.1 Roaming Clearing</span>
              </div>
              <span className="text-xs font-mono-code font-bold text-[#006356]">
                +{formatCurrencyValue(89, selectedCurrency)}/mo
              </span>
            </label>
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#1A2E28] text-white rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
          <div>
            <span className="text-[10px] font-mono-code uppercase text-[#a3e635] font-bold">Total Monthly Cost</span>
            <div className="text-4xl font-extrabold font-mono-code text-white mt-1">
              {formatCurrencyValue(results.effectiveMonthlyEur, selectedCurrency)}
            </div>
            <div className="text-xs font-mono-code text-emerald-400 mt-1">
              ≈ {formatCurrencyValue(results.effectivePerChargerEur, selectedCurrency)} / charger / mo
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-white/10 text-xs font-mono-code">
            <div className="flex justify-between text-white/80">
              <span>Base Platform ({chargePoints} units)</span>
              <span>{formatCurrencyValue(results.totalBaseMonthlyEur, selectedCurrency)}/mo</span>
            </div>
            <div className="flex justify-between text-emerald-400">
              <span>Setup / Onboarding Fee</span>
              <span>€0 (Waived)</span>
            </div>
          </div>

          {onOpenTrial && (
            <button
              onClick={onOpenTrial}
              className="w-full py-3 rounded-xl bg-[#006356] hover:bg-[#007e6e] text-white font-bold text-xs font-headline flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <Sparkles className="w-4 h-4 text-[#a3e635]" />
              <span>Start 14-Day Free QPower Trial</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export const PlatformCalculator = KonshuCalculator;
export default KonshuCalculator;

