import languageNames from "./lang_names.json";

const names: Record<string, Record<string, string>> = languageNames;
const formatters: Map<string, Intl.DisplayNames | null> = new Map();

export function localeTag(code: string): string {
  return code === "ns" ? "nso" : code;
}

function formatter(locale: string): Intl.DisplayNames | null {
  const tag: string = localeTag(locale);
  if (!formatters.has(tag)) {
    let value: Intl.DisplayNames | null = null;
    try {
      if (Intl.DisplayNames.supportedLocalesOf([tag]).length > 0) {
        value = new Intl.DisplayNames([tag], { type: "language", fallback: "none" });
      }
    } catch {}
    formatters.set(tag, value);
  }
  return formatters.get(tag) ?? null;
}

export function languageName(code: string, displayLocale: string): { name: string; lang: string } {
  const tag: string = localeTag(displayLocale);
  const bundled: string | undefined = names[displayLocale]?.[code];
  if (bundled) return { name: bundled, lang: tag };
  const displayed: string | undefined = formatter(displayLocale)?.of(localeTag(code));
  if (displayed && displayed !== localeTag(code)) return { name: displayed, lang: tag };
  const native: string | undefined = names[code]?.[code];
  return native
    ? { name: native, lang: localeTag(code) }
    : { name: names.en?.[code] ?? code, lang: "en" };
}
