import { useState, useEffect, useMemo } from 'react';
import {
  Sparkles, ArrowRight, Check, Plus, Minus, Info, Loader2, AlertTriangle, ShieldCheck, X, PlusCircle,
} from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import {
  fetchMarkets, fetchPricing, groupForProductCode, metricLinesForOffer,
  estimateMetricCostMinor, describeRate, CANONICAL_GROUPS,
  type Market, type Offer, type MetricLine,
} from '@/lib/thothCatalog';

function formatMoney(minor: number, currency: string): string {
  try {
    const probe = new Intl.NumberFormat('en-GB', { style: 'currency', currency }).resolvedOptions();
    const digits = probe.maximumFractionDigits ?? 2;
    const major = minor / Math.pow(10, digits);
    return new Intl.NumberFormat('en-GB', { style: 'currency', currency, maximumFractionDigits: digits }).format(major);
  } catch {
    return `${(minor / 100).toFixed(2)} ${currency}`;
  }
}

// The metric that just represents "this resource exists" (e.g. the CSO itself, the workspace
// base fee) — adding the instance already implies quantity 1 for it; it's never user-editable.
// Azure's calculator works the same way: adding a database doesn't ask "how many databases?",
// only the attributes (size, tier) inside it, which map to the OTHER metrics on the offer.
function isIdentityMetric(metricCode: string): boolean {
  return metricCode.endsWith('_instances') || metricCode === 'platform_base_fee';
}

function offerIsFree(offer: Offer): boolean {
  return offer.rates.every((r) => r.unitPriceMinor === 0 && (r.includedUnitPriceMinor || 0) === 0);
}

interface ResourceInstance {
  id: string;
  productCode: string;
  offerCode: string;
  qty: Record<string, number>;
}

const newId = () => (typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`);

const NumInput = ({ value, onChange, min = 0, max = 99999 }: { value: number; onChange: (n: number) => void; min?: number; max?: number }) => (
  <div className="flex items-center gap-1 bg-white border border-[#D4E0D8] rounded-xl overflow-hidden">
    <button onClick={() => onChange(Math.max(min, value - (value > 100 ? 10 : 1)))} className="px-3 py-2 text-[#6e7a76] hover:text-[#1A2E28] hover:bg-[#F5F7F6] transition-colors cursor-pointer">
      <Minus className="w-3.5 h-3.5" />
    </button>
    <input
      type="number" value={value} min={min} max={max}
      onChange={(e) => onChange(Math.max(min, Math.min(max, parseInt(e.target.value) || 0)))}
      className="w-20 text-center text-sm font-bold font-mono-code text-[#1A2E28] focus:outline-none py-1.5 bg-transparent"
    />
    <button onClick={() => onChange(Math.min(max, value + (value >= 100 ? 10 : 1)))} className="px-3 py-2 text-[#6e7a76] hover:text-[#1A2E28] hover:bg-[#F5F7F6] transition-colors cursor-pointer">
      <Plus className="w-3.5 h-3.5" />
    </button>
  </div>
);

export default function PricingPage() {
  const { openDemo, openTrial } = useAppContext();

  const [markets, setMarkets] = useState<Market[] | 'loading' | 'error'>('loading');
  const [marketCode, setMarketCode] = useState<string | null>(null);
  const [offers, setOffers] = useState<Offer[] | 'loading' | 'error' | null>(null);
  const [instances, setInstances] = useState<ResourceInstance[]>([]);

  useEffect(() => {
    let cancelled = false;
    fetchMarkets()
      .then((ms) => { if (!cancelled) { setMarkets(ms); if (ms.length) setMarketCode(ms[0].code); } })
      .catch(() => { if (!cancelled) setMarkets('error'); });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!marketCode) return;
    let cancelled = false;
    setOffers('loading');
    setInstances([]);
    fetchPricing(marketCode)
      .then((o) => {
        if (cancelled) return;
        setOffers(o);
        // Workspace (tenant) is a singleton that's always present — auto-add it once, un-removable.
        const tenantOffer = o.find((x) => x.productCode === 'tenant' && x.isDefault) || o.find((x) => x.productCode === 'tenant');
        if (tenantOffer) setInstances([{ id: 'workspace', productCode: 'tenant', offerCode: tenantOffer.code, qty: {} }]);
      })
      .catch(() => { if (!cancelled) setOffers('error'); });
    return () => { cancelled = true; };
  }, [marketCode]);

  const market = Array.isArray(markets) ? markets.find((m) => m.code === marketCode) : undefined;
  const currency = market?.currency || 'EUR';

  // Always show every real product group (Directories, CSOs, Apps, Payment Providers) — the
  // same set Ra's own provisioning wizard knows about — not just whichever productCodes the
  // live /catalog/pricing response happens to have offers for today. A product with no
  // published offers yet still appears, with a "not priced yet" state instead of being hidden,
  // mirroring Ra's own pricing-step fallback ("No charge" shown per item rather than vanishing).
  const sections = useMemo(() => {
    const offerList = Array.isArray(offers) ? offers : [];
    return CANONICAL_GROUPS
      .filter(({ productCode }) => productCode !== 'tenant')
      .map(({ productCode, group }) => ({
        productCode,
        group,
        offers: offerList.filter((o) => o.productCode === productCode),
      }));
  }, [offers]);

  const workspaceOffer = Array.isArray(offers) ? offers.find((o) => o.productCode === 'tenant') : undefined;
  const workspaceInstance = instances.find((i) => i.productCode === 'tenant');

  const addInstance = (productCode: string, productOffers: Offer[]) => {
    const defaultOffer = productOffers.find((o) => o.isDefault) || productOffers[0];
    setInstances((s) => [...s, { id: newId(), productCode, offerCode: defaultOffer?.code ?? '', qty: {} }]);
  };
  const removeInstance = (id: string) => setInstances((s) => s.filter((i) => i.id !== id));
  const setInstanceOffer = (id: string, offerCode: string) => setInstances((s) => s.map((i) => (i.id === id ? { ...i, offerCode } : i)));
  const setInstanceQty = (id: string, metricCode: string, n: number) =>
    setInstances((s) => s.map((i) => (i.id === id ? { ...i, qty: { ...i.qty, [metricCode]: n } } : i)));

  const offerFor = (productCode: string, offerCode: string): Offer | undefined =>
    Array.isArray(offers) ? offers.find((o) => o.productCode === productCode && o.code === offerCode) : undefined;

  const totals = useMemo(() => {
    let first = 0, normal = 0;
    const lineItems: { label: string; first: number; normal: number }[] = [];
    instances.forEach((inst, idx) => {
      const offer = offerFor(inst.productCode, inst.offerCode);
      if (!offer) return;
      const group = groupForProductCode(inst.productCode);
      const lines = metricLinesForOffer(offer);
      let instFirst = 0, instNormal = 0;
      lines.forEach((line) => {
        const q = isIdentityMetric(line.metricCode) ? 1 : (inst.qty[line.metricCode] ?? 0);
        instFirst += estimateMetricCostMinor(line.rate, q, 'first', line.kind);
        instNormal += estimateMetricCostMinor(line.rate, q, 'normal', line.kind);
      });
      first += instFirst; normal += instNormal;
      const sameProductCount = instances.filter((i) => i.productCode === inst.productCode).length;
      const label = inst.productCode === 'tenant' ? group.label : `${group.label} ${sameProductCount > 1 ? `#${instances.filter((i) => i.productCode === inst.productCode).indexOf(inst) + 1}` : ''}`.trim();
      if (instFirst > 0 || instNormal > 0) lineItems.push({ label: `${label} (${offer.name})`, first: instFirst, normal: instNormal });
    });
    return { first, normal, lineItems };
  }, [instances, offers]);

  return (
    <div className="py-12 sm:py-16 bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e1f9ef] border border-[#bdc9c5]/60 text-xs font-bold text-[#006356] uppercase tracking-wider font-mono-code">
            <Sparkles className="w-3.5 h-3.5 text-[#007e6e]" />
            Live Pricing Calculator
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1A2E28] tracking-tight font-headline">
            Build Your QPower Stack
          </h1>
          <p className="text-sm sm:text-base text-[#3e4946]">
            Add the resources you need, configure each one, and watch the estimated monthly cost update live — priced straight from our own catalog, for the market you pick.
          </p>

          {Array.isArray(markets) && markets.length > 0 && (
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <div className="flex items-center gap-2 p-1.5 px-3 rounded-xl bg-white border border-[#D4E0D8] text-xs font-mono-code">
                <span className="font-bold text-[#1A2E28]">Market:</span>
                <select value={marketCode ?? ''} onChange={(e) => setMarketCode(e.target.value)} className="bg-transparent font-bold text-[#006356] focus:outline-none cursor-pointer">
                  {markets.map((m) => <option key={m.code} value={m.code}>{m.name} ({m.currency})</option>)}
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Loading / error states */}
        {markets === 'loading' && (
          <div className="flex items-center justify-center gap-2 text-sm text-[#6e7a76] py-16">
            <Loader2 className="w-4 h-4 animate-spin" /> Loading markets…
          </div>
        )}
        {markets === 'error' && (
          <div className="max-w-xl mx-auto p-6 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-sm flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Live pricing isn't reachable right now.</p>
              <p className="mt-1 text-xs">We couldn't load the catalog service. Talk to sales for a quote in the meantime, or try again shortly.</p>
              <button onClick={() => openDemo('Pricing Consultation')} className="mt-3 px-4 py-2 rounded-xl bg-[#1A2E28] text-white text-xs font-bold font-headline cursor-pointer">Talk to Sales</button>
            </div>
          </div>
        )}

        {Array.isArray(markets) && markets.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            {/* Left: resource picker */}
            <div className="lg:col-span-7 space-y-5">
              {offers === 'loading' && (
                <div className="flex items-center gap-2 text-sm text-[#6e7a76] py-10 justify-center">
                  <Loader2 className="w-4 h-4 animate-spin" /> Loading pricing for {market?.name}…
                </div>
              )}
              {offers === 'error' && (
                <div className="p-6 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-sm flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <p>Couldn't load pricing for this market. Try another market, or talk to sales for a quote.</p>
                </div>
              )}
              {Array.isArray(offers) && offers.length === 0 && (
                <div className="p-6 rounded-2xl bg-white border border-[#D4E0D8] text-sm text-[#3e4946]">No public offers are published for this market yet.</div>
              )}

              {/* Workspace — always-present singleton, nothing to add or configure */}
              {workspaceOffer && workspaceInstance && (
                <div className="p-5 rounded-2xl bg-[#1A2E28] text-white space-y-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold font-headline">Workspace</h3>
                    <span className="text-[10px] font-mono-code font-bold px-2 py-0.5 rounded bg-white/10 text-emerald-300">Always included</span>
                  </div>
                  <p className="text-[11px] text-white/60 font-mono-code">{workspaceOffer.name} — your tenant-wide platform subscription.</p>
                </div>
              )}

              {Array.isArray(offers) && sections.map(({ productCode, group, offers: productOffers }) => {
                const productInstances = instances.filter((i) => i.productCode === productCode);
                const soleOffer = productOffers.length === 1 ? productOffers[0] : null;
                const isFreeProduct = soleOffer ? offerIsFree(soleOffer) : false;
                const notPricedYet = productOffers.length === 0;
                const showsFreeBadge = isFreeProduct || notPricedYet;

                return (
                  <div key={productCode} className="space-y-3">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div>
                        <h3 className="text-sm font-bold text-[#1A2E28] font-headline flex items-center gap-2">
                          {group.label}
                          {showsFreeBadge && <span className="text-[10px] font-mono-code font-bold px-2 py-0.5 rounded bg-[#e1f9ef] text-[#006356] border border-[#006356]/20">Free</span>}
                        </h3>
                        {group.helper && <p className="text-[11px] text-[#6e7a76] font-mono-code">{group.helper}</p>}
                      </div>
                      <button
                        onClick={() => addInstance(productCode, productOffers)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#D4E0D8] hover:border-[#006356] text-xs font-bold text-[#006356] font-headline cursor-pointer transition-all"
                      >
                        <PlusCircle className="w-3.5 h-3.5" />
                        Add {group.unitNounSingular}{showsFreeBadge ? ' · Free' : ''}
                      </button>
                    </div>

                    {productInstances.length === 0 && (
                      <div className="p-4 rounded-xl border border-dashed border-[#D4E0D8] text-xs text-[#6e7a76] text-center">
                        No {group.unitNounPlural} added yet — click "Add {group.unitNounSingular}" above.
                      </div>
                    )}

                    {productInstances.map((inst, i) => {
                      const offer = offerFor(productCode, inst.offerCode) || productOffers[0];
                      const lines = offer ? metricLinesForOffer(offer) : [];
                      const identityLines = lines.filter((l) => isIdentityMetric(l.metricCode));
                      const configurableLines = lines.filter((l) => !isIdentityMetric(l.metricCode));
                      const hasChoice = productOffers.length > 1;

                      if (!offer) {
                        // No published offer for this product yet — still addable, just free for now.
                        return (
                          <div key={inst.id} className="p-5 rounded-2xl bg-white border-2 border-[#D4E0D8] space-y-2">
                            <div className="flex items-center justify-between gap-2">
                              <h4 className="text-xs font-bold text-[#1A2E28] font-headline uppercase tracking-wide">
                                {group.unitNounSingular} {productInstances.length > 1 ? `#${i + 1}` : ''}
                              </h4>
                              <button onClick={() => removeInstance(inst.id)} className="p-1 rounded-lg text-[#6e7a76] hover:text-red-600 hover:bg-red-50 cursor-pointer transition-colors">
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <div className="flex items-center gap-2 text-[11px] text-[#6e7a76] font-mono-code">
                              <Check className="w-3.5 h-3.5 text-[#007e6e]" />
                              No charge — included free while pricing is finalized for this market.
                            </div>
                          </div>
                        );
                      }

                      return (
                        <div key={inst.id} className="p-5 rounded-2xl bg-white border-2 border-[#D4E0D8] space-y-4">
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="text-xs font-bold text-[#1A2E28] font-headline uppercase tracking-wide">
                              {group.unitNounSingular} {productInstances.length > 1 ? `#${i + 1}` : ''}
                            </h4>
                            <button onClick={() => removeInstance(inst.id)} className="p-1 rounded-lg text-[#6e7a76] hover:text-red-600 hover:bg-red-50 cursor-pointer transition-colors">
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {hasChoice && (
                            <div className="flex flex-wrap gap-2">
                              {productOffers.map((o) => (
                                <button
                                  key={o.code}
                                  onClick={() => setInstanceOffer(inst.id, o.code)}
                                  className={`px-3 py-2 rounded-xl border-2 text-left cursor-pointer transition-all text-xs ${offer.code === o.code ? 'border-[#006356] bg-[#e1f9ef]/40' : 'border-[#D4E0D8] hover:border-[#bdc9c5]'}`}
                                >
                                  <div className="font-bold text-[#1A2E28]">{o.name}{o.isDefault ? ' · Recommended' : ''}{offerIsFree(o) ? ' · Free' : ''}</div>
                                  {o.description && <div className="text-[10px] text-[#6e7a76] mt-0.5 max-w-[220px]">{o.description}</div>}
                                </button>
                              ))}
                            </div>
                          )}

                          {identityLines.length > 0 && (
                            <div className="flex items-center gap-2 text-[11px] text-[#6e7a76] font-mono-code">
                              <Check className="w-3.5 h-3.5 text-[#007e6e]" />
                              {identityLines.map((l) => describeRate(l, (m) => formatMoney(m, currency))).join(' · ')}
                            </div>
                          )}

                          <div className="space-y-3">
                            {configurableLines.map((line) => {
                              const current = inst.qty[line.metricCode] ?? 0;
                              return (
                                <div key={line.metricCode} className="flex items-center justify-between flex-wrap gap-3">
                                  <div className="text-xs text-[#3e4946]">
                                    {line.label}
                                    <div className="text-[10px] text-[#6e7a76] font-mono-code mt-0.5">
                                      {describeRate(line, (m) => formatMoney(m, currency))}
                                    </div>
                                  </div>
                                  <NumInput value={current} onChange={(n) => setInstanceQty(inst.id, line.metricCode, n)} />
                                </div>
                              );
                            })}
                            {configurableLines.length === 0 && <div className="text-xs text-[#6e7a76]">Nothing else to configure for this one.</div>}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>

            {/* Right: cost summary */}
            <div className="lg:col-span-5 sticky top-24 space-y-4">
              <div className="bg-[#1A2E28] text-white rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
                <div>
                  <span className="text-[10px] font-mono-code font-bold uppercase tracking-wider text-[#a3e635]">
                    Estimated First Month
                  </span>
                  <div className="text-4xl sm:text-5xl font-extrabold font-mono-code text-white mt-1">
                    {formatMoney(totals.first, currency)}
                  </div>
                  <div className="text-xs font-mono-code text-emerald-400 mt-1">
                    then ≈ {formatMoney(totals.normal, currency)} / month after
                  </div>
                </div>

                {totals.lineItems.length > 0 && (
                  <div className="space-y-2.5 pt-4 border-t border-white/10 text-xs font-mono-code">
                    {totals.lineItems.map((li, i) => (
                      <div key={i} className="flex justify-between gap-3 text-white/80">
                        <span className="truncate">{li.label}</span>
                        <span className="flex-shrink-0">{formatMoney(li.normal, currency)}/mo</span>
                      </div>
                    ))}
                  </div>
                )}
                {totals.lineItems.length === 0 && (
                  <div className="pt-4 border-t border-white/10 text-xs text-white/50 font-mono-code">Add resources on the left to see pricing build up here.</div>
                )}

                <div className="space-y-2.5">
                  <button
                    onClick={openTrial}
                    className="w-full py-3 px-4 rounded-xl bg-[#006356] hover:bg-[#007e6e] text-white font-bold text-xs font-headline flex items-center justify-center gap-2 cursor-pointer shadow-md transition-all"
                  >
                    <Sparkles className="w-4 h-4 text-[#a3e635]" />
                    Start 30-Day Free Trial
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => openDemo('Custom Pricing Consultation')}
                    className="w-full py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs font-headline cursor-pointer transition-all text-center"
                  >
                    Talk to Sales
                  </button>
                </div>

                <div className="flex items-start gap-2 pt-2 border-t border-white/10 text-[11px] text-white/50">
                  <Info className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                  <p>This is an estimate from our public rate catalog, not a quote — your actual invoice is calculated at billing time and isn't guaranteed to match exactly.</p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-[#D4E0D8] space-y-3">
                <h4 className="text-xs font-bold text-[#1A2E28] font-mono-code uppercase tracking-wider">Always Included</h4>
                <div className="space-y-2">
                  {['Cloud hosting & infrastructure', 'Protocol updates as standards evolve', 'Zero setup fee'].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs text-[#3e4946]">
                      <Check className="w-3.5 h-3.5 text-[#007e6e] flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                  <div className="flex items-center gap-2 text-xs text-[#3e4946]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#007e6e] flex-shrink-0" />
                    GDPR-compliant by default
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
