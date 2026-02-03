export const getDiv = (id: string) => {
  const element = document.getElementById(id);
  if (element instanceof HTMLDivElement) {
    return element;
  }
  throw Error(`element with id: ${id} doesn't exist or isn't a Div`);
};

export const $e = <K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props: Partial<HTMLElementTagNameMap[K]> = {},
  children: (Node | string)[] = [],
): HTMLElementTagNameMap[K] => {
  let element = document.createElement(tag);
  Object.assign(element, props);
  element.append(...children);
  return element;
};
