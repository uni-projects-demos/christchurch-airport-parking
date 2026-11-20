export function element(id: string | null): HTMLElement {
  const node: HTMLElement | null = id ? document.getElementById(id) : null;
  if (!node) throw new Error(`Missing UI element: ${id}`);
  return node;
}

export function itemAt<T>(items: readonly T[], idx: number): T {
  const i: T | undefined = items[idx];
  if (i === undefined) throw new RangeError(`Invalid UI index: ${idx}`);
  return i;
}
