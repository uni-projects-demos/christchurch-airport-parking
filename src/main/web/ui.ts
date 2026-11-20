import { element, itemAt } from "./dom.ts";
import { srcTxt } from "./i18n/preferences.ts";

((): void => {
  const ttl: HTMLElement = element("pageTitle");
  function updateTtl(): void {
    if (ttl.textContent === "Airport parking") {
      ttl.textContent = "Christchurch International Airport Parking";
    }
  }
  new MutationObserver(updateTtl).observe(ttl, {
    childList: true,
    characterData: true,
    subtree: true,
  });
  updateTtl();
  const tabs: HTMLButtonElement[] = [
    ...document.querySelectorAll<HTMLButtonElement>('.auth-tabs [role="tab"]'),
  ];
  const msg: HTMLElement = element("registryAuthMessage");
  function activate(tab: HTMLButtonElement, focus: boolean = false): void {
    for (const item of tabs) {
      const selected: boolean = item === tab;
      item.setAttribute("aria-selected", String(selected));
      item.tabIndex = selected ? 0 : -1;
      item.classList.toggle("active", selected);
      element(item.getAttribute("aria-controls")).hidden = !selected;
    }
    msg.textContent = "";
    msg.className = "session-message compact-message";
    if (focus) tab.focus();
  }
  tabs.forEach((tab: HTMLButtonElement, index: number): void => {
    tab.addEventListener("click", (): void => activate(tab));
    tab.addEventListener("keydown", (event: KeyboardEvent): void => {
      let next: number | undefined;
      if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft") next = (index + tabs.length - 1) % tabs.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = tabs.length - 1;
      if (next !== undefined) {
        event.preventDefault();
        activate(itemAt(tabs, next), true);
      }
    });
  });
  element("logoutOwner").addEventListener("click", (): void => activate(itemAt(tabs, 0)));
  const dur: HTMLElement = element("quoteDuration");
  function updateDuration(): void {
    const text: string = srcTxt(dur).trim();
    dur.hidden =
      !text ||
      [
        "Use the original pricing rules.",
        "Using current published drive-up rates.",
        "Use legacy rates.",
        "Use current rates.",
      ].includes(text);
  }
  new MutationObserver(updateDuration).observe(dur, {
    childList: true,
    characterData: true,
    subtree: true,
  });
  updateDuration();

  const compact: MediaQueryList = window.matchMedia("(max-width: 1050px)");
  type SelectPanel = (idx: number, focus?: boolean) => void;
  const workspaces: Map<HTMLElement, SelectPanel> = new Map<HTMLElement, SelectPanel>();
  document
    .querySelectorAll<HTMLElement>(".panel-workspace")
    .forEach((workspace: HTMLElement): void => {
      const panelTabs: HTMLButtonElement[] = [
        ...workspace.querySelectorAll<HTMLButtonElement>('.panel-tabs [role="tab"]'),
      ];
      const panels: HTMLElement[] = panelTabs.map(
        (tab: HTMLButtonElement): HTMLElement => element(tab.getAttribute("aria-controls")),
      );
      let selected: number = 0;
      function render(): void {
        panels.forEach((panel: HTMLElement, idx: number): void => {
          panel.hidden = compact.matches && idx !== selected;
          if (compact.matches) {
            panel.setAttribute("role", "tabpanel");
            panel.setAttribute("aria-labelledby", itemAt(panelTabs, idx).id);
          } else {
            panel.removeAttribute("role");
            panel.removeAttribute("aria-labelledby");
          }
          itemAt(panelTabs, idx).setAttribute("aria-selected", String(idx === selected));
          itemAt(panelTabs, idx).tabIndex = idx === selected ? 0 : -1;
        });
        workspace.dataset.panelsReady = "true";
      }
      function select(idx: number, focus: boolean = false): void {
        selected = idx;
        render();
        if (focus && compact.matches) itemAt(panelTabs, idx).focus();
      }
      panelTabs.forEach((tab: HTMLButtonElement, idx: number): void => {
        tab.addEventListener("click", (): void => select(idx));
        tab.addEventListener("keydown", (event: KeyboardEvent): void => {
          const keys: Partial<Record<string, number>> = {
            ArrowRight: (idx + 1) % panelTabs.length,
            ArrowLeft: (idx + panelTabs.length - 1) % panelTabs.length,
            Home: 0,
            End: panelTabs.length - 1,
          };
          const nxt: number | undefined = keys[event.key];
          if (nxt !== undefined) {
            event.preventDefault();
            select(nxt, true);
          }
        });
      });
      compact.addEventListener("change", (): void => {
        const focusedPanel: number = panels.findIndex((panel: HTMLElement): boolean =>
          panel.contains(document.activeElement),
        );
        if (focusedPanel >= 0) selected = focusedPanel;
        const isFocusedTab: boolean = panelTabs.some(
          (tab: HTMLButtonElement): boolean => tab === document.activeElement,
        );
        render();
        if (!compact.matches && isFocusedTab) {
          itemAt(panels, selected)
            .querySelector<HTMLElement>(
              "input, select, wa-button, button:not([data-wa-native-source])",
            )
            ?.focus();
        }
      });
      workspaces.set(workspace, select);
      render();
    });
  function openEditor(): void {
    if (compact.matches) workspaces.get(element("registrationDashboard"))?.(2, true);
  }
  element("newVehicle").addEventListener("click", openEditor);
  element("vehicleList").addEventListener("click", (event: MouseEvent): void => {
    if (event.target instanceof Element && event.target.closest("[data-plate]")) openEditor();
  });
  for (const srdId of ["message", "registryMessage"]) {
    const src: HTMLElement = element(srdId);
    const copies: HTMLElement[] = [
      ...document.querySelectorAll<HTMLElement>(`[data-feedback-source="${srdId}"]`),
    ];
    function syncFeedback(): void {
      for (const copy of copies) {
        copy.textContent = src.textContent;
        copy.className = `compact-feedback ${src.className}`;
      }
    }
    new MutationObserver(syncFeedback).observe(src, {
      childList: true,
      characterData: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class"],
    });
    syncFeedback();
  }
})();

const histState: HTMLElement = element("vehicleHistTabState");
const histTab: HTMLElement = element("vehicleHistTab");
const detailsTab: HTMLElement = element("vehicleDetailsTab");
function syncHistoryTab(): void {
  const selected: boolean = histState.classList.contains("active");
  histTab.classList.toggle("active", selected);
  for (const [tab, active] of [
    [histTab, selected],
    [detailsTab, !selected],
  ] as const) {
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
  }
}
new MutationObserver(syncHistoryTab).observe(histState, {
  attributes: true,
  attributeFilter: ["class"],
});
syncHistoryTab();
for (const tab of [detailsTab, histTab]) {
  tab.addEventListener("keydown", (event: KeyboardEvent): void => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const target: HTMLElement =
      event.key === "Home"
        ? detailsTab
        : event.key === "End"
          ? histTab
          : tab === detailsTab
            ? histTab
            : detailsTab;
    target.click();
    target.focus();
  });
}
