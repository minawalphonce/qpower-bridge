// Real Thoth catalog/pricing client — GET /catalog/markets and GET /catalog/pricing?market=<code>.
// Both are public, unauthenticated endpoints (see thoth-billing-model.md §6). This is an ESTIMATE
// tool, not a quote: prices are calculated for real only once, at invoice time (§5.2).

export interface Market {
  code: string;        // 3-letter market code, e.g. "SWE", "EUR"
  name: string;
  currency: string;    // ISO currency code, e.g. "SEK"
  countries?: string[];
}

// Display names for market/country codes the API returns bare (alpha-3) — just for the selector label.
const COUNTRY_NAMES: Record<string, string> = {
  SWE: 'Sweden', NOR: 'Norway', DNK: 'Denmark', FIN: 'Finland',
  FRA: 'France', DEU: 'Germany', ESP: 'Spain', ITA: 'Italy',
  NLD: 'Netherlands', BEL: 'Belgium', AUT: 'Austria', CHE: 'Switzerland',
  GBR: 'United Kingdom', POL: 'Poland',
};

function marketDisplayName(code: string, countries?: string[]): string {
  if (code === 'EUR' || (countries && countries.length > 3)) return 'Eurozone';
  if (countries && countries.length === 1) return COUNTRY_NAMES[countries[0]] || countries[0];
  return COUNTRY_NAMES[code] || code;
}

export type IncludedPer = 'day' | 'month' | 'lifetime';

export interface Rate {
  metricCode: string;
  effectiveFrom?: string;
  unitPriceMinor: number;
  freeDays: number | null;
  includedUnits: number | null;
  includedPer: IncludedPer | null;
  includedUnitPriceMinor: number;
}

export interface Offer {
  marketCode?: string;
  productCode: string;
  code: string;
  name: string;
  description?: string | null;
  isDefault: boolean;
  isPublic?: boolean;
  isActive?: boolean;
  rates: Rate[];
}

const API_BASE = (import.meta.env.VITE_THOTH_API_URL || 'http://localhost:3003/api/http').replace(/\/$/, '');
const CATALOG_BASE = `${API_BASE}/admin/thoth/v1/catalog`;

export class CatalogFetchError extends Error {}

async function getJson<T>(url: string): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url);
  } catch (e) {
    throw new CatalogFetchError(`Could not reach the pricing service at ${url}.`);
  }
  if (!res.ok) throw new CatalogFetchError(`Pricing service returned ${res.status} for ${url}.`);
  const json = await res.json();
  if (json && json.success === false) throw new CatalogFetchError(`Pricing service reported failure for ${url}.`);
  return json as T;
}

// Real response envelope: { success: true, data: { markets: { CODE: { currency, countries, psp } } } }
// — markets come back as an object keyed by code, not an array.
export async function fetchMarkets(): Promise<Market[]> {
  const json = await getJson<any>(`${CATALOG_BASE}/markets`);
  const marketsObj = json?.data?.markets ?? {};
  return Object.entries<any>(marketsObj).map(([code, m]) => ({
    code,
    currency: m.currency,
    countries: m.countries,
    name: marketDisplayName(code, m.countries),
  }));
}

// Real response envelope: { success: true, data: { offers: [...] } }. isDefault comes back as 0/1.
// isPublic/isActive aren't in the payload — this endpoint already returns only public, active offers.
export async function fetchPricing(marketCode: string): Promise<Offer[]> {
  const json = await getJson<any>(`${CATALOG_BASE}/pricing?market=${encodeURIComponent(marketCode)}`);
  const offers: any[] = json?.data?.offers ?? [];
  return offers.map((o) => ({ ...o, isDefault: Boolean(o.isDefault), marketCode }));
}

// ─── Grouping — mirrors the Ra provisioning wizard's Pricing step grouping ──────────────────
// (thoth-onboarding-v2.md §8.6 / thoth-billing-model.md §6.1): workspace, customer directories,
// CSOs, apps, payment providers. Visitor never sees productCode/metricCode — plain English only.

export interface ProductGroup {
  key: string;
  label: string;
  helper: string;
  unitNounSingular: string; // what one "instance" of this product is called (a station, an app...)
  unitNounPlural: string;
}

// The real, canonical productCode per entity kind — mirrors Thoth's tenant module
// (KNOWN_PRODUCT_CODES / PRODUCT_CODE_BY_ENTITY_KIND in Ra's codebase). Only sobek_cso and
// tenant are actually priced in any market yet; the rest are legitimate future product codes
// that simply have no offers published yet — they still belong in the calculator (so a visitor
// can see them and add them), same as Ra's own wizard shows "no offers yet" for them rather than
// hiding them outright.
export const CANONICAL_GROUPS: Array<{ productCode: string; group: ProductGroup }> = [
  { productCode: 'tenant', group: { key: 'workspace', label: 'Workspace', helper: 'The tenant-wide platform subscription itself.', unitNounSingular: 'workspace', unitNounPlural: 'workspaces' } },
  { productCode: 'maat_directory', group: { key: 'directories', label: 'Customer Directories', helper: 'Where your end-customer accounts live — shared across your apps and stations.', unitNounSingular: 'directory', unitNounPlural: 'directories' } },
  { productCode: 'sobek_cso', group: { key: 'stations', label: 'Charging Stations (CSOs)', helper: 'Charge point operators connected to your network over OCPP.', unitNounSingular: 'station operator', unitNounPlural: 'station operators' } },
  { productCode: 'anubis_app', group: { key: 'apps', label: 'Driver Apps', helper: 'White-labeled driver mobile apps.', unitNounSingular: 'app', unitNounPlural: 'apps' } },
  { productCode: 'khnum_psp', group: { key: 'payments', label: 'Payment Providers', helper: 'Payment service provider connections (card, Swish, wallet).', unitNounSingular: 'provider connection', unitNounPlural: 'provider connections' } },
];

export function groupForProductCode(productCode: string): ProductGroup {
  const known = CANONICAL_GROUPS.find((g) => g.productCode === productCode);
  if (known) return known.group;
  const label = productCode.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  return { key: productCode, label, helper: '', unitNounSingular: 'unit', unitNounPlural: 'units' };
}

// ─── Metric labels — humanized, no codes shown to the visitor ──────────────────────────────

const METRIC_LABELS: Record<string, { label: string; unit: string; kind: 'gauge' | 'flow' }> = {
  sobek_cso_instances: { label: 'Charge point operators (CSOs)', unit: 'operators', kind: 'gauge' },
  sobek_stations: { label: 'Physical charging stations', unit: 'stations', kind: 'gauge' },
  sobek_transactions: { label: 'Charging sessions', unit: 'sessions / month', kind: 'flow' },
  sobek_kwh: { label: 'Energy delivered', unit: 'kWh / month', kind: 'flow' },
  sobek_roaming_peers: { label: 'OCPI roaming peers', unit: 'peers', kind: 'gauge' },
  sobek_local_auth_tokens: { label: 'Local auth tokens (RFID/fleet cards)', unit: 'tokens', kind: 'gauge' },
  anubis_customers: { label: 'Active app customers', unit: 'customers', kind: 'gauge' },
  platform_base_fee: { label: 'Platform subscription', unit: 'flat fee', kind: 'gauge' },
};

function humanizeMetric(metricCode: string, rate: Rate): { label: string; unit: string; kind: 'gauge' | 'flow' } {
  if (METRIC_LABELS[metricCode]) return METRIC_LABELS[metricCode];
  const label = metricCode.replace(/^[a-z]+_/, '').replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  // A metric with freeDays or a day/month allowance behaves like a recurring gauge (a count that
  // exists over time); one with only a lifetime allowance (or none) behaves like monthly usage.
  const kind: 'gauge' | 'flow' = rate.freeDays != null || rate.includedPer === 'day' || rate.includedPer === 'month' ? 'gauge' : 'flow';
  return { label, unit: kind === 'gauge' ? 'count' : 'per month', kind };
}

export interface MetricLine {
  metricCode: string;
  label: string;
  unit: string;
  kind: 'gauge' | 'flow';
  rate: Rate;
}

export function metricLinesForOffer(offer: Offer): MetricLine[] {
  return offer.rates.map((rate) => ({ metricCode: rate.metricCode, rate, ...humanizeMetric(rate.metricCode, rate) }));
}

// ─── Estimate math — thoth-billing-model.md §6.2 ───────────────────────────────────────────
// "First month" applies freeDays and lifetime included units. "A normal month" applies only
// day/month included units (freeDays and lifetime allowances don't recur). This is an estimate
// for a prospective customer, not the real invoicing calculation (§5.2) — that happens server-side
// at invoice time and is never guaranteed to match.

const DAYS_IN_MONTH = 30;

// "Flow" metrics (kWh, sessions) — quantity is a monthly usage total. Lifetime/month allowances
// subtract directly from that total; a lifetime allowance only ever applies in the first month
// (it never refills), per thoth-billing-model.md §6.2.
function estimateFlowCostMinor(rate: Rate, quantity: number, month: 'first' | 'normal'): number {
  let allowance = 0;
  if (month === 'first' && rate.includedPer === 'lifetime' && rate.includedUnits) allowance += rate.includedUnits;
  if (rate.includedPer === 'month' && rate.includedUnits) allowance += rate.includedUnits;
  const atIncluded = Math.min(quantity, allowance);
  const remainder = Math.max(0, quantity - atIncluded);
  return atIncluded * (rate.includedUnitPriceMinor || 0) + remainder * rate.unitPriceMinor;
}

// "Gauge" metrics (stations, CSOs, customers) — quantity is a count that exists continuously
// through the month, priced per day. freeDays shortens the billable days in the first month only;
// a day-based included allowance reduces the billable count every day (first/normal alike).
function estimateGaugeCostMinor(rate: Rate, quantity: number, month: 'first' | 'normal'): number {
  const dailyAllowance = rate.includedPer === 'day' && rate.includedUnits ? rate.includedUnits : 0;
  const billableQty = Math.max(0, quantity - dailyAllowance);
  const atIncludedQty = Math.min(quantity, dailyAllowance);

  let billableDays = DAYS_IN_MONTH;
  if (month === 'first' && rate.freeDays) billableDays = Math.max(0, DAYS_IN_MONTH - rate.freeDays);

  let cost = billableQty * rate.unitPriceMinor * billableDays;
  if (atIncludedQty > 0 && rate.includedUnitPriceMinor) cost += atIncludedQty * rate.includedUnitPriceMinor * billableDays;

  if (month === 'normal' && rate.includedPer === 'month' && rate.includedUnits) {
    // Flat monthly credit applied once, as a rough equivalent of a day-based allowance.
    cost = Math.max(0, cost - rate.includedUnits * rate.unitPriceMinor);
  }
  return cost;
}

export function estimateMetricCostMinor(rate: Rate, quantity: number, month: 'first' | 'normal', kind: 'gauge' | 'flow'): number {
  if (!quantity || quantity <= 0) return 0;
  return kind === 'flow' ? estimateFlowCostMinor(rate, quantity, month) : estimateGaugeCostMinor(rate, quantity, month);
}

export function describeRate(line: MetricLine, currencyFmt: (minor: number) => string): string {
  const { rate, unit, kind } = line;
  const per = kind === 'gauge' ? 'day' : 'unit';
  const parts: string[] = [`${currencyFmt(rate.unitPriceMinor)} / ${per}`];
  if (rate.includedUnits && rate.includedPer) {
    const periodWord = rate.includedPer === 'lifetime' ? 'ever' : `per ${rate.includedPer}`;
    parts.push(`first ${rate.includedUnits.toLocaleString()} ${unit} free ${periodWord}`);
  }
  if (rate.freeDays) parts.push(`first ${rate.freeDays} days free`);
  if (rate.unitPriceMinor === 0 && !rate.includedUnits && !rate.freeDays) parts[0] = 'No charge';
  return parts.join(' · ');
}
