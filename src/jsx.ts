// src/jsx.ts
export function jsx(type: any, props: any, key?: any) {
  return { type, props: props || {}, key };
}

export const jsxs = jsx;
export const jsxDEV = jsx;
