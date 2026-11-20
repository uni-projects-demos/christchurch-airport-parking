import { element } from "./dom.ts";
import { translateMsg } from "./i18n/preferences.ts";

type Direction = "arrivals" | "departures";

interface Flight {
  airline: string;
  airlineLogo?: string;
  flightNumbers: string[];
  loc: string;
  scheduled: string;
  estimated?: string;
  gate?: string;
  status?: string;
}

interface FlightBoard {
  updatedAt: string;
  flights: Flight[];
}

interface CachedBoard {
  fetchedAt: number;
  board: FlightBoard;
}

const officialUrl: string =
  "https://www.christchurch-airport.co.nz/travellers/flights/arrivals-and-departures/";
const feedUrl: string =
  document.querySelector<HTMLMetaElement>('meta[name="flight-feed-url"]')?.content.trim() ?? "";
const cacheDur: number = 10 * 60 * 1000;
const cache: Map<Direction, CachedBoard> = new Map();
const requests: Map<Direction, Promise<void>> = new Map();
const dialog: HTMLDialogElement = element("flightDialog") as HTMLDialogElement;
const heading: HTMLElement = element("flightHeading");
const state: HTMLElement = element("flightStatus");
const tableWrap: HTMLElement = element("flightTableWrap");
const rows: HTMLTableSectionElement = element("flightRows") as HTMLTableSectionElement;
const updated: HTMLElement = element("flightUpdated");
const locHeading: HTMLElement = element("flightLocationHeading");
const arrivalsButton: HTMLButtonElement = element("showArrivals") as HTMLButtonElement;
const departuresButton: HTMLButtonElement = element("showDepartures") as HTMLButtonElement;
let dir: Direction = "arrivals";
let refreshTimer: number | undefined;

function isRecord(val: unknown): val is Record<string, unknown> {
  return val !== null && typeof val === "object" && !Array.isArray(val);
}

function isFlight(val: unknown): val is Flight {
  if (!isRecord(val)) return false;
  return (
    typeof val.airline === "string" &&
    (val.airlineLogo === undefined || typeof val.airlineLogo === "string") &&
    Array.isArray(val.flightNums) &&
    val.flightNums.every((number: unknown): boolean => typeof number === "string") &&
    typeof val.loc === "string" &&
    typeof val.scheduled === "string" &&
    ["estimated", "gate", "status"].every(
      (key: string): boolean => val[key] === undefined || typeof val[key] === "string",
    )
  );
}

export function isFlightBoard(val: unknown): val is FlightBoard {
  return (
    isRecord(val) &&
    typeof val.updatedAt === "string" &&
    !Number.isNaN(Date.parse(val.updatedAt)) &&
    Array.isArray(val.flights) &&
    val.flights.every(isFlight)
  );
}

function localTime(val?: string): string {
  if (!val) return "—";
  const time: number = Date.parse(val);
  if (!Number.isFinite(time)) return "—";
  return new Intl.DateTimeFormat(document.documentElement.lang || "en", {
    timeZone: "Pacific/Auckland",
    weekday: "short",
    hour: "numeric",
    minute: "2-digit",
  }).format(time);
}

function addCell(row: HTMLTableRowElement, val: string): HTMLTableCellElement {
  const cell: HTMLTableCellElement = row.insertCell();
  cell.textContent = val;
  return cell;
}

function airlineCell(row: HTMLTableRowElement, flight: Flight): void {
  const cell: HTMLTableCellElement = row.insertCell();
  if (flight.airlineLogo) {
    try {
      const url: URL = new URL(flight.airlineLogo, officialUrl);
      if (url.protocol === "https:") {
        const logo: HTMLImageElement = document.createElement("img");
        logo.src = url.href;
        logo.alt = flight.airline;
        logo.loading = "lazy";
        logo.className = "flight-board__logo";
        cell.append(logo);
        return;
      }
    } catch {}
  }
  cell.textContent = flight.airline;
}

function render(): void {
  if (!dialog.open) return;
  heading.textContent = translateMsg(dir === "arrivals" ? "Arrivals" : "Departures");
  locHeading.textContent = translateMsg(dir === "arrivals" ? "Arriving From" : "Departing To");
  const cached: CachedBoard | undefined = cache.get(dir);
  rows.replaceChildren();
  tableWrap.hidden = !cached || cached.board.flights.length === 0;
  updated.textContent = cached
    ? `${translateMsg("Last updated")} ${localTime(cached.board.updatedAt)}`
    : "";
  if (cached) {
    for (const flight of cached.board.flights) {
      const row: HTMLTableRowElement = rows.insertRow();
      airlineCell(row, flight);
      addCell(row, flight.flightNumbers.join("\n")).className = "flight-board__numbers";
      addCell(row, flight.loc);
      addCell(row, localTime(flight.scheduled));
      addCell(row, localTime(flight.estimated));
      addCell(row, flight.gate ?? "");
      addCell(row, translateMsg(flight.status ?? "", true));
    }
  }
  if (!feedUrl) {
    state.textContent = "";
  } else if (requests.has(dir)) {
    state.textContent = translateMsg("Loading flight information…");
  } else if (!cached) {
    state.textContent = translateMsg("Flight information unavailable. See the official board.");
  } else if (cached.board.flights.length === 0) {
    state.textContent = translateMsg("No flights currently available.");
  } else if (Date.now() - cached.fetchedAt >= cacheDur) {
    state.textContent = translateMsg("Showing previously retrieved flight information.");
  } else {
    state.textContent = "";
  }
}

async function load(dirToLoad: Direction): Promise<void> {
  const endpoint: URL = new URL(feedUrl, window.location.href);
  endpoint.searchParams.set("direction", dirToLoad);
  const res: Response = await fetch(endpoint.href, { headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error(`Flight feed unavailable: ${res.status}`);
  const data: unknown = await res.json();
  if (!isFlightBoard(data)) throw new Error("Invalid flight feed response");
  cache.set(dirToLoad, { fetchedAt: Date.now(), board: data });
}

function refresh(): void {
  if (!feedUrl || requests.has(dir)) return;
  const existing: CachedBoard | undefined = cache.get(dir);
  if (existing && Date.now() - existing.fetchedAt < cacheDur) return;
  const requestedDir: Direction = dir;
  const request: Promise<void> = load(requestedDir)
    .catch((err: unknown): void => {
      console.warn("Could not load airport flights.", err);
    })
    .finally((): void => {
      requests.delete(requestedDir);
      render();
    });
  requests.set(requestedDir, request);
}

function open(nxt: Direction): void {
  dir = nxt;
  dialog.showModal();
  if (refreshTimer !== undefined) window.clearInterval(refreshTimer);
  if (feedUrl) refreshTimer = window.setInterval(refresh, 60 * 1000);
  refresh();
  render();
}

arrivalsButton.addEventListener("click", (): void => open("arrivals"));
departuresButton.addEventListener("click", (): void => open("departures"));
element("closeFlightBoard").addEventListener("click", (): void => dialog.close());
dialog.addEventListener("close", (): void => {
  if (refreshTimer !== undefined) window.clearInterval(refreshTimer);
  refreshTimer = undefined;
  (dir === "arrivals" ? arrivalsButton : departuresButton).focus();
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
new MutationObserver(render).observe(document.documentElement, {
  attributes: true,
  attributeFilter: ["lang"],
});
