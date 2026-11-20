import { element } from "./dom.ts";

interface ExchangeRate {
  base: string;
  quote: string;
  rate: number;
  date: string;
}

interface CachedRates {
  fetchedAt: number;
  rates: ExchangeRate[];
}

const selector: HTMLSelectElement = element("quoteCurrency") as HTMLSelectElement;
const defaultCurrencyNames: Map<string, string> = new Map(
  [...selector.options].map((option: HTMLOptionElement): [string, string] => [
    option.value,
    (option.textContent ?? option.value).split(" — ").slice(1).join(" — ") || option.value,
  ]),
);
const currencyNameOverrides: Record<string, Record<string, string>> = {
  eo: {
    NZD: "nov-zelanda dolaro",
    AUD: "aŭstralia dolaro",
    USD: "usona dolaro",
    EUR: "eŭro",
    GBP: "brita pundo",
    CAD: "kanada dolaro",
    SGD: "singapura dolaro",
    JPY: "japana eno",
    INR: "hinda rupio",
    SEK: "sveda krono",
    CNY: "ĉina juano",
    KRW: "sudkorea ŭono",
    TWD: "tajvana dolaro",
    HKD: "honkonga dolaro",
    MYR: "malajzia ringito",
    THB: "tajlanda bahto",
    IDR: "indonezia rupio",
    PHP: "filipina peso",
    CHF: "svisa franko",
    VND: "vjetnama dongo",
    NOK: "norvega krono",
    DKK: "dana krono",
    ZAR: "sudafrika rando",
    BRL: "brazila realo",
    MXN: "meksika peso",
    AED: "emirlanda dirhamo",
    SAR: "saud-araba rialo",
    FJD: "fiĝia dolaro",
  },
};

const ttl: HTMLElement = element("quoteTotal");
const currencies: string[] = [...selector.options]
  .map((option: HTMLOptionElement): string => option.value)
  .filter((currency: string): boolean => currency !== "NZD");
const rates: Map<string, ExchangeRate> = new Map();
const cacheKey: string = "seng-currency-rates";
const cacheDur: number = 24 * 60 * 60 * 1000;
let fetchedAt: number = 0;
let loading: Promise<void> | null = null;
let srcTtl: string = ttl.textContent ?? "—";
let renderedTtl: string = srcTtl;

function isExchangeRate(val: unknown): val is ExchangeRate {
  if (!val || typeof val !== "object") return false;
  const rate: Partial<ExchangeRate> = val as Partial<ExchangeRate>;
  return (
    rate.base === "NZD" &&
    typeof rate.quote === "string" &&
    currencies.includes(rate.quote) &&
    typeof rate.date === "string" &&
    typeof rate.rate === "number" &&
    Number.isFinite(rate.rate) &&
    rate.rate > 0
  );
}

try {
  const saved: string | null = localStorage.getItem("seng-currency");
  if (
    saved &&
    [...selector.options].some((option: HTMLOptionElement): boolean => option.value === saved)
  ) {
    selector.value = saved;
  }
  const cached: string | null = localStorage.getItem(cacheKey);
  if (cached) {
    const data: CachedRates = JSON.parse(cached) as CachedRates;
    if (
      Number.isFinite(data.fetchedAt) &&
      data.fetchedAt > 0 &&
      data.fetchedAt <= Date.now() &&
      Array.isArray(data.rates) &&
      data.rates.length <= currencies.length &&
      data.rates.every(isExchangeRate)
    ) {
      for (const rate of data.rates) rates.set(rate.quote, rate);
      fetchedAt = data.fetchedAt;
    }
  }
} catch {}

function localizeCurrencyNames(): void {
  const locale: string = document.documentElement.lang || "en";
  let names: Intl.DisplayNames | null = null;
  if (typeof Intl.DisplayNames === "function") {
    try {
      names = new Intl.DisplayNames([locale], { type: "currency" });
    } catch {
      names = new Intl.DisplayNames(["en"], { type: "currency" });
    }
  }
  for (const option of selector.options) {
    const currency: string = option.value;
    const translated: string | undefined =
      currencyNameOverrides[locale]?.[currency] ?? names?.of(currency);
    option.textContent = `${currency} — ${translated && translated !== currency ? translated : (defaultCurrencyNames.get(currency) ?? currency)}`;
  }
}

function render(): void {
  const currency: string = selector.value;
  const exchange: ExchangeRate | undefined = rates.get(currency);
  const amount: RegExpMatchArray | null = srcTtl.match(/^NZD\s+([\d,]+(?:\.\d{1,2})?)$/);
  let displayed: string = srcTtl;
  if (amount && exchange) {
    const nzd: number = Number((amount[1] ?? "").replaceAll(",", ""));
    displayed = new Intl.NumberFormat(document.documentElement.lang || "en", {
      style: "currency",
      currency,
      currencyDisplay: "code",
    }).format(nzd * exchange.rate);
  }
  renderedTtl = displayed;
  if (ttl.textContent !== displayed) ttl.textContent = displayed;
}

async function loadRates(): Promise<void> {
  const res: Response = await fetch(
    `https://api.frankfurter.dev/v2/rates?base=NZD&quotes=${currencies.join(",")}`,
  );
  if (!res.ok) throw new Error(`Exchange rate request failed: ${res.status}`);
  const rows: unknown = await res.json();
  if (!Array.isArray(rows)) throw new Error("Invalid exchange rate response");
  const freshRates: Map<string, ExchangeRate> = new Map();
  for (const row of rows as unknown[]) {
    if (isExchangeRate(row)) freshRates.set(row.quote, row);
  }
  if (freshRates.size === 0) throw new Error("No exchange rates returned");
  rates.clear();
  for (const [currency, rate] of freshRates) rates.set(currency, rate);
  fetchedAt = Date.now();
  try {
    const cached: CachedRates = { fetchedAt, rates: [...rates.values()] };
    localStorage.setItem(cacheKey, JSON.stringify(cached));
  } catch {}
}

function requestRates(): void {
  if (selector.value === "NZD" || loading || (fetchedAt > 0 && Date.now() - fetchedAt < cacheDur)) {
    return;
  }
  loading = loadRates()
    .catch((err: unknown): void => {
      console.warn("Could not load exchange rates.", err);
    })
    .finally((): void => {
      loading = null;
      render();
      window.dispatchEvent(new Event("parking-currency-change"));
    });
}

function updateCurrency(): void {
  try {
    localStorage.setItem("seng-currency", selector.value);
  } catch {}
  requestRates();
  render();
  window.dispatchEvent(new Event("parking-currency-change"));
}

export function refreshExchangeRates(): void {
  requestRates();
}

export function curRateCurrency(): string {
  return selector.value === "NZD" || rates.has(selector.value) ? selector.value : "NZD";
}

export function exchangeRateState(): "nzd" | "ready" | "loading" | "unavailable" {
  if (selector.value === "NZD") return "nzd";
  if (rates.has(selector.value)) return "ready";
  return loading ? "loading" : "unavailable";
}

export function formatParkingRate(amountNZD: number): string {
  const currency: string = curRateCurrency();
  const amount: number = amountNZD * (rates.get(currency)?.rate ?? 1);
  return new Intl.NumberFormat(document.documentElement.lang || "en", {
    style: "currency",
    currency,
    currencyDisplay: "code",
  }).format(amount);
}

new MutationObserver((): void => {
  const cur: string = ttl.textContent ?? "";
  if (cur === renderedTtl) return;
  srcTtl = cur;
  requestRates();
  render();
}).observe(ttl, { childList: true, characterData: true, subtree: true });
new MutationObserver((): void => {
  localizeCurrencyNames();
  render();
}).observe(document.documentElement, {
  attributes: true,
  attributeFilter: ["lang"],
});
selector.addEventListener("change", updateCurrency);
localizeCurrencyNames();
updateCurrency();
