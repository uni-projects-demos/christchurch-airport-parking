export function enhanceWebAwesome(root: ParentNode = document): HTMLElement[] {
  const upgraded: HTMLElement[] = [];
  function bind(src: HTMLButtonElement, tagName: "wa-button"): void;
  function bind(src: HTMLElement, tagName: "wa-badge" | "wa-divider"): void;
  function bind(src: HTMLElement, tagName: "wa-button" | "wa-badge" | "wa-divider"): void {
    if (src.hasAttribute("data-wa-native-source")) return;
    const component: HTMLElement = document.createElement(tagName);
    if (src.id) {
      component.id = `${src.id}Component`;
      component.dataset.sourceId = src.id;
    }
    const nativeButton: HTMLButtonElement | null =
      tagName === "wa-button" ? (src as HTMLButtonElement) : null;
    const button: WebAwesomeButtonElement | null =
      tagName === "wa-button" ? (component as WebAwesomeButtonElement) : null;
    if (button && nativeButton) {
      button.type = "button";
      component.setAttribute("type", "button");
      component.setAttribute(
        "variant",
        src.classList.contains("button-primary")
          ? "brand"
          : src.classList.contains("button-danger-outline")
            ? "danger"
            : "neutral",
      );
      component.setAttribute(
        "appearance",
        src.classList.contains("button-primary") ? "accent" : "outlined",
      );
      component.addEventListener("click", (event: MouseEvent): void => {
        if (nativeButton.disabled || src.hidden || src.classList.contains("hidden")) {
          event.preventDefault();
          event.stopImmediatePropagation();
          return;
        }
        nativeButton.click();
      });
    }
    if (tagName === "wa-divider") component.setAttribute("aria-hidden", "true");
    function sync(): void {
      component.className = src.className;
      component.textContent = src.textContent;
      component.hidden = src.hidden;
      if (button && nativeButton) button.disabled = nativeButton.disabled;
      for (const name of [
        "title",
        "aria-label",
        "aria-describedby",
        "aria-haspopup",
        "aria-controls",
      ]) {
        const value: string | null = src.getAttribute(name);
        if (value !== null) component.setAttribute(name, value);
        else component.removeAttribute(name);
      }
    }
    sync();
    const isHadFocus: boolean = document.activeElement === src;
    src.after(component);
    src.setAttribute("data-wa-native-source", "");
    new MutationObserver(sync).observe(src, {
      childList: true,
      characterData: true,
      subtree: true,
      attributes: true,
      attributeFilter: [
        "class",
        "hidden",
        "disabled",
        "title",
        "aria-label",
        "aria-describedby",
        "aria-haspopup",
        "aria-controls",
      ],
    });
    if (isHadFocus && button) {
      void button.updateComplete.then((): void => button.focus());
    }
    upgraded.push(component);
  }
  for (const src of root.querySelectorAll<HTMLButtonElement>(
    "button.button, button.small-button",
  )) {
    bind(src, "wa-button");
  }
  for (const src of root.querySelectorAll<HTMLDivElement>("div.divider")) {
    bind(src, "wa-divider");
  }
  const badge: HTMLElement | null = root.querySelector<HTMLElement>("#registrySessionBadge");
  if (badge) bind(badge, "wa-badge");
  return upgraded;
}
