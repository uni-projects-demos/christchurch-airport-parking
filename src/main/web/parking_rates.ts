import {
  curRateCurrency,
  exchangeRateState,
  formatParkingRate,
  refreshExchangeRates,
} from "./currency.ts";
import { element } from "./dom.ts";
import { translateMsg } from "./i18n/preferences.ts";

type DurUnit = "minute" | "hour" | "day";

interface RateTier {
  from: number;
  to: number;
  unit: DurUnit;
  price: number;
  startUnit?: DurUnit;
}

interface ParkingRates {
  id: string;
  name: string;
  tiers: RateTier[];
  additionalDay: number;
}

const parkingLots: ParkingRates[] = [
  {
    id: "express",
    name: "Express Park",
    tiers: [
      { from: 0, to: 15, unit: "minute", price: 3 },
      { from: 16, to: 30, unit: "minute", price: 6 },
      { from: 31, to: 45, unit: "minute", price: 9 },
      { from: 46, to: 60, unit: "minute", price: 12 },
      { from: 1, to: 2, unit: "hour", price: 20 },
      { from: 2, to: 3, unit: "hour", price: 27 },
      { from: 3, to: 4, unit: "hour", price: 34 },
      { from: 4, to: 1, startUnit: "hour", unit: "day", price: 55 },
      { from: 1, to: 2, unit: "day", price: 100 },
      { from: 2, to: 3, unit: "day", price: 140 },
      { from: 3, to: 4, unit: "day", price: 175 },
    ],
    additionalDay: 35,
  },
  {
    id: "parkride",
    name: "Park and Ride",
    tiers: [
      { from: 0, to: 1, unit: "day", price: 29 },
      { from: 1, to: 2, unit: "day", price: 58 },
      { from: 2, to: 3, unit: "day", price: 77 },
      { from: 3, to: 4, unit: "day", price: 95 },
    ],
    additionalDay: 18,
  },
  {
    id: "shortstay",
    name: "Short Stay",
    tiers: [
      { from: 0, to: 60, unit: "minute", price: 12 },
      { from: 1, to: 2, unit: "hour", price: 20 },
      { from: 2, to: 3, unit: "hour", price: 27 },
      { from: 3, to: 4, unit: "hour", price: 34 },
      { from: 4, to: 1, startUnit: "hour", unit: "day", price: 45 },
      { from: 1, to: 2, unit: "day", price: 86 },
      { from: 2, to: 3, unit: "day", price: 116 },
      { from: 3, to: 4, unit: "day", price: 144 },
    ],
    additionalDay: 26,
  },
  {
    id: "longstay",
    name: "Long Stay",
    tiers: [
      { from: 0, to: 60, unit: "minute", price: 12 },
      { from: 1, to: 2, unit: "hour", price: 20 },
      { from: 2, to: 3, unit: "hour", price: 27 },
      { from: 3, to: 4, unit: "hour", price: 34 },
      { from: 4, to: 1, startUnit: "hour", unit: "day", price: 45 },
      { from: 1, to: 2, unit: "day", price: 86 },
      { from: 2, to: 3, unit: "day", price: 116 },
      { from: 3, to: 4, unit: "day", price: 132 },
    ],
    additionalDay: 24,
  },
  {
    id: "orchard",
    name: "Orchard Road Car Park",
    tiers: [
      { from: 0, to: 2, unit: "hour", price: 12 },
      { from: 2, to: 3, unit: "hour", price: 20 },
      { from: 3, to: 4, unit: "hour", price: 26 },
      { from: 4, to: 1, startUnit: "hour", unit: "day", price: 40 },
      { from: 1, to: 2, unit: "day", price: 75 },
      { from: 2, to: 3, unit: "day", price: 104 },
      { from: 3, to: 4, unit: "day", price: 129 },
    ],
    additionalDay: 22,
  },
];

const dialog: HTMLDialogElement = element("parkingRatesDialog") as HTMLDialogElement;
const openButton: HTMLButtonElement = element("showParkingRates") as HTMLButtonElement;
const select: HTMLSelectElement = element("quoteParkingLot") as HTMLSelectElement;
const lots: HTMLElement = element("parkingRatesLots");
const caption: HTMLElement = element("parkingRatesLot");
const rows: HTMLElement = element("parkingRatesRows");
const heading: HTMLElement = element("parkingRatesCurrencyHeading");
const note: HTMLElement = element("parkingRatesNote");
const legacyNote: HTMLElement = element("parkingRatesLegacyNote");
let selectedLot: string = parkingLots[0]?.id ?? "express";

function formatStay(tier: RateTier): string {
  const locale: string = document.documentElement.lang || "en";
  try {
    const units = (value: number, unit: DurUnit): string =>
      new Intl.NumberFormat(locale, { style: "unit", unit, unitDisplay: "short" }).format(value);
    const start: string = tier.startUnit
      ? units(tier.from, tier.startUnit)
      : new Intl.NumberFormat(locale).format(tier.from);
    return `${start}–${units(tier.to, tier.unit)}`;
  } catch {
    return `${tier.from}–${tier.to} ${tier.unit}`;
  }
}

function addRow(label: string, rate: string): void {
  const row: HTMLTableRowElement = document.createElement("tr");
  const stay: HTMLTableCellElement = document.createElement("td");
  const price: HTMLTableCellElement = document.createElement("td");
  stay.textContent = label;
  price.textContent = rate;
  row.append(stay, price);
  rows.append(row);
}

function render(): void {
  if (!dialog.open) return;
  const lot: ParkingRates | undefined =
    parkingLots.find((item: ParkingRates): boolean => item.id === selectedLot) ?? parkingLots[0];
  if (!lot) return;
  caption.textContent = translateMsg(lot.name);
  heading.textContent = `${translateMsg("Drive-up rates")} (${curRateCurrency()})`;
  rows.replaceChildren();
  for (const tier of lot.tiers) addRow(formatStay(tier), formatParkingRate(tier.price));
  addRow(
    translateMsg("Subsequent days (or part thereof)"),
    `+${formatParkingRate(lot.additionalDay)} ${translateMsg("per day")}`,
  );
  for (const button of lots.querySelectorAll<HTMLButtonElement>("button")) {
    const active: boolean = button.dataset.lot === selectedLot;
    button.setAttribute("aria-pressed", String(active));
  }
  const state: ReturnType<typeof exchangeRateState> = exchangeRateState();
  note.hidden = state === "nzd" || state === "ready";
  note.textContent =
    state === "loading"
      ? translateMsg("Loading exchange rates. NZD shown until available.")
      : state === "unavailable"
        ? translateMsg("Exchange rates unavailable. Amounts remain in NZD.")
        : "";
  legacyNote.hidden = !element("versionLegacy").classList.contains("active");
}

for (const lot of parkingLots) {
  const button: HTMLButtonElement = document.createElement("button");
  button.type = "button";
  button.className = "parking-rates__lot";
  button.dataset.lot = lot.id;
  button.textContent = lot.name;
  button.addEventListener("click", (): void => {
    selectedLot = lot.id;
    render();
  });
  lots.append(button);
}

function open(): void {
  const selected: string = select.value.toLowerCase();
  selectedLot = parkingLots.some((lot: ParkingRates): boolean => lot.id === selected)
    ? selected
    : "express";
  refreshExchangeRates();
  dialog.showModal();
  render();
}

openButton.addEventListener("click", open);
element("closeParkingRates").addEventListener("click", (): void => dialog.close());
dialog.addEventListener("close", (): void => {
  (document.getElementById("showParkingRatesComponent") ?? openButton).focus();
});
dialog.addEventListener("click", (event: MouseEvent): void => {
  if (event.target !== dialog) return;
  const rect: DOMRect = dialog.getBoundingClientRect();
  if (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  ) {
    dialog.close();
  }
});
window.addEventListener("parking-currency-change", render);
new MutationObserver((): void => {
  for (const lot of parkingLots) {
    const button: HTMLButtonElement | undefined = [
      ...lots.querySelectorAll<HTMLButtonElement>("button"),
    ].find((item: HTMLButtonElement): boolean => item.dataset.lot === lot.id);
    if (button) button.textContent = translateMsg(lot.name);
  }
  render();
}).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
