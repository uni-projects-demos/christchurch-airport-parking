import { fbLatinAlphLangs, fbNativeLangs } from "./lang_names.ts";
import { catalogs, localeCodes } from "./locale_catalogs.ts";
import templates from "./msg_templates.json";

const root: HTMLElement = document.documentElement;
const rtl: Set<string> = new Set([
  "ar",
  "arc",
  "ckb",
  "dv",
  "fa",
  "hbo",
  "he",
  "ks",
  "ps",
  "sam",
  "sd",
  "syc",
  "ug",
  "ur",
  "yi",
]);
const aliases: Record<string, string> = {
  nb: "no",
  nn: "no",
  iw: "he",
  in: "id",
  tl: "fil",
  ay: "ayr",
};
function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function save(key: string, val: string): void {
  try {
    localStorage.setItem(key, val);
  } catch {}
}
function resolveLocale(val: string): string | undefined {
  const base: string = val.toLowerCase().split("-")[0] ?? "en";
  return localeCodes.includes(base) ? base : aliases[base];
}
let locale: string =
  resolveLocale(read("seng-locale") ?? "") ??
  navigator.languages.map(resolveLocale).find(Boolean) ??
  "en";
const localeFallbacks: Record<string, string> = {
  nb: "no",
  nn: "no",
  tl: "fil",
  sh: "sr",
};
function lookup(key: string): string | undefined {
  const local: string | undefined = catalogs[locale]?.[key];
  if (local && local !== key) return local;
  const fallback: string | undefined = catalogs[localeFallbacks[locale] ?? ""]?.[key];
  return fallback && fallback !== key ? fallback : local;
}
const rules: { src: string; pattern: RegExp }[] = templates.map(
  (src: string): { src: string; pattern: RegExp } => ({
    src,
    pattern: new RegExp(
      `^${src
        .split(/\{\d+}/)
        .map((part): string => part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
        .join("(.+?)")}$`,
    ),
  }),
);
function localizedLabelFallback(key: string): string | undefined {
  if (locale === "en") return undefined;
  if (key === "Parking Rates") {
    const rates: string | undefined = lookup("Official drive-up rate");
    return rates && rates !== "Official drive-up rate" ? rates : undefined;
  }
  if (key === "View all flight information") {
    const arrivals: string | undefined = lookup("Arrivals");
    const departures: string | undefined = lookup("Departures");
    if (arrivals && departures && arrivals !== "Arrivals" && departures !== "Departures")
      return `${arrivals} / ${departures}`;
  }
  return undefined;
}
export function translateMsg(val: string, isDynamic = false): string {
  const key: string = val.trim();
  const direct: string | undefined = lookup(key);
  const translated: string | undefined =
    direct && direct !== key ? direct : (localizedLabelFallback(key) ?? direct);
  if (translated) return val.replace(key, (): string => translated);
  if (isDynamic)
    for (const rule of rules) {
      const match: RegExpMatchArray | null = key.match(rule.pattern);
      if (match) {
        const translated: string = (lookup(rule.src) ?? rule.src).replace(
          /\{(\d+)}/g,
          (_: string, idx: string): string => {
            const part: string = match[Number(idx) + 1] ?? "";
            const dur: RegExpExecArray | null = /^(\d+) days · (\d+) hours · (\d+) min$/.exec(part);
            if (!dur) return part;
            return (
              lookup("{0} days · {1} hours · {2} min") ?? "{0} days · {1} hours · {2} min"
            ).replace(/\{(\d+)}/g, (_: string, pos: string): string => dur[Number(pos) + 1] ?? "");
          },
        );
        return val.replace(key, (): string => translated);
      }
    }
  return val;
}
function element<T extends HTMLElement>(id: string): T {
  const node: HTMLElement | null = document.getElementById(id);
  if (!node) throw new Error(`Missing preference control: ${id}`);
  return node as T;
}
const excluded: string =
  "script,style,svg,textarea,[translate='no'],#languageOptions,wa-button,wa-badge,[data-feedback-source],#ownerNameDisplay,#ownerEmailDisplay,.vehicle-plate,.vehicle-name,#vehicleEditorSubtitle";
const dynamic: string =
  "#message,#registryMessage,#registryAuthMessage,#registrationStatusTitle,#gateSelectedFree,.free-count,#quoteDuration,#registrationStatusDetail";
interface Source {
  original: string;
  rendered: string;
}
const txtSrcs: WeakMap<Text, Source> = new WeakMap<Text, Source>();
const attributeSrcs: WeakMap<Element, Map<string, Source>> = new WeakMap<
  Element,
  Map<string, Source>
>();

export function srcTxt(node: Node): string {
  if (node instanceof Text) {
    const src: Source | undefined = txtSrcs.get(node);
    return src?.rendered === node.data ? src.original : node.data;
  }
  return [...node.childNodes].map(srcTxt).join("");
}

function render(node: Node): void {
  if (node instanceof Text) {
    const parent: HTMLElement | null = node.parentElement;
    if (!parent || parent.closest(excluded)) return;
    if (parent.closest("#registrySessionBadge") && node.data.includes("@")) return;
    const prev: Source | undefined = txtSrcs.get(node);
    const original: string = prev?.rendered === node.data ? prev.original : node.data;
    const record: Element | null = parent.closest(
      ".vehicle-meta, #registrationStatus.registered #registrationStatusDetail",
    );
    const rendered: string = record
      ? original.replace(
          /( · )(PETROL|DIESEL|ELECTRIC|GAS|OTHER|NA)$/,
          (_: string, separator: string, fuel: string): string => separator + translateMsg(fuel),
        )
      : translateMsg(original, Boolean(parent.closest(dynamic)));
    txtSrcs.set(node, { original, rendered });
    if (node.data !== rendered) node.data = rendered;
    return;
  }
  if (!(node instanceof Element) || node.closest(excluded)) return;
  let srcs: Map<string, Source> | undefined = attributeSrcs.get(node);
  if (!srcs) {
    srcs = new Map();
    attributeSrcs.set(node, srcs);
  }
  for (const name of ["placeholder", "aria-label", "title"]) {
    const val: string | null = node.getAttribute(name);
    if (val === null) continue;
    const prev: Source | undefined = srcs.get(name);
    const original: string = prev?.rendered === val ? prev.original : val;
    const rendered: string = translateMsg(original);
    srcs.set(name, { original, rendered });
    if (val !== rendered) node.setAttribute(name, rendered);
  }
  for (const child of node.childNodes) render(child);
}
const obs = new MutationObserver((records: MutationRecord[]): void => {
  obs.disconnect();
  for (const record of records) {
    if (record.type === "childList") for (const added of record.addedNodes) render(added);
    else render(record.target);
  }
  observe();
});
function observe(): void {
  obs.observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["placeholder", "aria-label", "title"],
  });
}
const nativeConfirm: (msg?: string | undefined) => boolean = window.confirm.bind(window);
window.confirm = (msg?: string): boolean => nativeConfirm(translateMsg(msg ?? "", true));

const themeButton: HTMLButtonElement = element<HTMLButtonElement>("themeToggle");
const systemTheme: MediaQueryList = matchMedia("(prefers-color-scheme: dark)");
let themePreference: string | null = read("seng-theme");
function applyTheme(preference: string | null): void {
  const isDark: boolean = preference === "dark" || (preference !== "light" && systemTheme.matches);
  root.dataset.theme = isDark ? "dark" : "light";
  root.classList.toggle("wa-dark", isDark);
  root.classList.toggle("wa-light", !isDark);
  themeButton.setAttribute("aria-pressed", String(isDark));
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", isDark ? "#101820" : "#142c3e");
}
themeButton.addEventListener("click", (): void => {
  const next: "dark" | "light" = root.dataset.theme === "dark" ? "light" : "dark";
  themePreference = next;
  save("seng-theme", next);
  applyTheme(next);
});
systemTheme.addEventListener("change", (): void => applyTheme(themePreference));
applyTheme(themePreference);

const dialog: HTMLDialogElement = element<HTMLDialogElement>("languageDialog");
const langButton: HTMLButtonElement = element<HTMLButtonElement>("languageToggle");
const search: HTMLInputElement = element<HTMLInputElement>("languageSearch");
const options: HTMLElement = element("languageOptions");
function fbLangName(code: string, displayLocale: string): string {
  if (displayLocale === "en") return fbLatinAlphLangs[code] ?? fbNativeLangs[code] ?? code;
  return fbNativeLangs[code] ?? code;
}
function langName(code: string, displayLocale: string): string {
  const fallback: string = fbLangName(code, displayLocale);
  try {
    const displayed: string | undefined = new Intl.DisplayNames([displayLocale], {
      type: "language",
    }).of(code);
    return displayed && displayed !== code ? displayed : fallback;
  } catch {
    return fallback;
  }
}
const langNameCollator: Intl.Collator = new Intl.Collator("en", { sensitivity: "base" });
const langs: { code: string; native: string; english: string }[] = localeCodes
  .map((code: string): { code: string; native: string; english: string } => ({
    code,
    native: fbNativeLangs[code] ?? langName(code, code),
    english: langName(code, "en"),
  }))
  .sort(
    (
      a: { code: string; native: string; english: string },
      b: { code: string; native: string; english: string },
    ): number => langNameCollator.compare(a.english, b.english) || a.code.localeCompare(b.code),
  );
function norm(val: string): string {
  return val.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}
function renderLangs(): void {
  options.replaceChildren();
  const query: string = norm(search.value.trim());
  for (const lang of langs) {
    if (!norm(`${lang.native} ${lang.english} ${lang.code}`).includes(query)) continue;
    const button: HTMLButtonElement = document.createElement("button");
    button.type = "button";
    button.className = "language-option";
    button.dataset.locale = lang.code;
    button.setAttribute("aria-pressed", String(lang.code === locale));
    const name: HTMLSpanElement = document.createElement("span");
    name.textContent = lang.native;
    name.lang = lang.code;
    name.dir = "auto";
    const code: HTMLElement = document.createElement("small");
    code.textContent = lang.code.toUpperCase();
    code.dir = "ltr";
    button.append(name, code);
    button.addEventListener("click", (): void => {
      setLocale(lang.code);
      dialog.close();
    });
    options.append(button);
  }
  element("languageEmpty").hidden = options.childElementCount > 0;
}
function setLocale(next: string, persist = true): void {
  const resolved: string | undefined = resolveLocale(next);
  if (!resolved) return;
  locale = resolved;
  if (persist) save("seng-locale", locale);
  root.lang = locale;
  root.dir = rtl.has(locale) ? "rtl" : "ltr";
  element("localeCode").textContent = locale.toUpperCase();
  obs.disconnect();
  render(document.body);
  const title: HTMLTitleElement | null = document.querySelector("title");
  if (title) render(title);
  observe();
  renderLangs();
}
langButton.addEventListener("click", (): void => {
  search.value = "";
  renderLangs();
  dialog.showModal();
  langButton.setAttribute("aria-expanded", "true");
  search.focus();
});
element("closeLanguage").addEventListener("click", (): void => dialog.close());
dialog.addEventListener("close", (): void => {
  langButton.setAttribute("aria-expanded", "false");
  langButton.focus();
});
dialog.addEventListener("click", (event: MouseEvent): void => {
  if (event.target !== dialog) return;
  const box: DOMRect = dialog.getBoundingClientRect();
  if (
    event.clientX < box.left ||
    event.clientX > box.right ||
    event.clientY < box.top ||
    event.clientY > box.bottom
  )
    dialog.close();
});
search.addEventListener("input", renderLangs);
setLocale(locale, false);
window.addEventListener("storage", (event: StorageEvent): void => {
  if (event.key === "seng-theme" || event.key === null) {
    themePreference = read("seng-theme");
    applyTheme(themePreference);
  }
  if (event.key === "seng-locale" || event.key === null)
    setLocale(read("seng-locale") ?? "en", false);
});
