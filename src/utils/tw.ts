// src/utils/tw.ts
export function parseClassName(className: string): Record<string, any> {
  const styleMap: Record<string, any> = {
    "text-xl": { fontSize: 20 },
    "font-bold": { fontWeight: "bold" },
    "p-4": { padding: 16 },
    "text-red-500": { color: "#ef4444" },
    "bg-yellow-300": { backgroundColor: "#fde68a" }
    // Add more class mappings
  };

  return className
    .split(" ")
    .map(cls => styleMap[cls])
    .filter(Boolean)
    .reduce((acc, val) => ({ ...acc, ...val }), {});
}
