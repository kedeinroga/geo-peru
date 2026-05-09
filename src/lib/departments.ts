import type { Department } from "../types.js";
import rawData from "../data.json" with { type: "json" };

let _cache: Department[] | null = null;

export function getDepartments(): Department[] {
  if (_cache) return _cache;

  const seen = new Set<string>();
  const result: Department[] = [];

  for (const row of rawData) {
    const code = row.ubigeo.slice(0, 2);
    if (!seen.has(code)) {
      seen.add(code);
      result.push({ code, name: row.department });
    }
  }

  _cache = result.sort((a, b) => a.code.localeCompare(b.code));
  return _cache;
}
