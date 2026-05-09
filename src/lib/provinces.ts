import type { Province } from "../types.js";
import rawData from "../data.json" with { type: "json" };

let _all: Province[] | null = null;

function getAll(): Province[] {
  if (_all) return _all;

  const seen = new Set<string>();
  const result: Province[] = [];

  for (const row of rawData) {
    const code = row.ubigeo.slice(0, 4);
    if (!seen.has(code)) {
      seen.add(code);
      result.push({
        code,
        name: row.province,
        departmentCode: row.ubigeo.slice(0, 2),
      });
    }
  }

  _all = result.sort((a, b) => a.code.localeCompare(b.code));
  return _all;
}

export function getProvinces(): Province[];
export function getProvinces(departmentCode: string): Province[];
export function getProvinces(departmentCode?: string): Province[] {
  const all = getAll();
  if (!departmentCode) return all;
  return all.filter((p) => p.departmentCode === departmentCode);
}
