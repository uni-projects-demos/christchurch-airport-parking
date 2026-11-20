import { formatParkingRate, refreshExchangeRates } from "./currency.ts";
import { element } from "./dom.ts";
import { translateMsg } from "./i18n/preferences.ts";

interface GateReceipt {
  reg: string;
  lot: string;
  timestamp: string;
  total: string;
  detail: string;
  checkedIn: boolean;
}

const receipt: HTMLElement = element("gateReceipt");
const title: HTMLElement = element("gateReceiptTitle");
const total: HTMLElement = element("gateReceiptTotal");
const dur: HTMLElement = element("gateReceiptDuration");
let lastReceipt: GateReceipt | null = null;

function fill(template: string, vals: string[]): string {
  return translateMsg(template).replace(
    /\{(\d+)\}/g,
    (_: string, idx: string): string => vals[Number(idx)] ?? "",
  );
}

function formatTimestamp(timestamp: string): string {
  const date: Date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return timestamp;
  try {
    return new Intl.DateTimeFormat(document.documentElement.lang || "en", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(date);
  } catch {
    return timestamp.replace("T", " ");
  }
}

function formatDur(detail: string): string {
  const parts: RegExpMatchArray | null = detail.match(/^(\d+) days · (\d+) hours · (\d+) min$/);
  return parts
    ? fill("{0} days · {1} hours · {2} min", [parts[1] ?? "", parts[2] ?? "", parts[3] ?? ""])
    : detail;
}

function render(): void {
  if (!lastReceipt) return;
  const entry: GateReceipt = lastReceipt;
  title.textContent = fill(
    entry.checkedIn ? "{0} checked in to {1} at {2}." : "{0} checked out from {1} at {2}.",
    [entry.reg, translateMsg(entry.lot), formatTimestamp(entry.timestamp)],
  );
  const amount: RegExpMatchArray | null = entry.total.match(/^NZD\s+([\d,]+(?:\.\d{1,2})?)$/);
  total.textContent = amount
    ? formatParkingRate(Number((amount[1] ?? "").replaceAll(",", "")))
    : entry.total;
  dur.textContent = formatDur(entry.detail);
  receipt.classList.remove("hidden");
}

window.addEventListener("parking-gate-receipt", (event: Event): void => {
  const detail: GateReceipt | undefined = (event as CustomEvent<GateReceipt>).detail;
  if (!detail) return;
  lastReceipt = detail;
  refreshExchangeRates();
  render();
});
window.addEventListener("parking-currency-change", render);
new MutationObserver(render).observe(document.documentElement, {
  attributes: true,
  attributeFilter: ["lang"],
});
