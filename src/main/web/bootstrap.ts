import "./i18n/preferences.ts";
import "./ui.ts";
import "./currency.ts";
import "./parking_rates.ts";
import "./flights.ts";
import "./gate_receipt.ts";
import "./webawesome_init.ts";

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", (): void => main(), { once: true });
} else {
  main();
}
