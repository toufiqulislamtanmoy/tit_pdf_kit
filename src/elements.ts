// src/elements.ts
import { parseClassName } from "./utils/tw";

export const Document = ({ children }: any) => ({
  type: "document",
  children
});

export const Page = ({ children }: any) => ({
  type: "page",
  children
});

export const Text = ({ className = "", children }: any) => ({
  type: "text",
  style: parseClassName(className),
  children
});
