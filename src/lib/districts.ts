import type { District, Location } from "../types.js";
import rawData from "../data.json" with { type: "json" };

let _all: District[] | null = null;

function getAll(): District[] {
  if (_all) return _all;

  _all = rawData.map((row) => ({
    ubigeo: row.ubigeo,
    name: row.district,
    provinceCode: row.ubigeo.slice(0, 4),
    departmentCode: row.ubigeo.slice(0, 2),
    area: row.area,
    lat: row.lat,
    lon: row.lon,
  }));

  return _all;
}

export function getDistricts(): District[];
export function getDistricts(provinceCode: string): District[];
export function getDistricts(provinceCode?: string): District[] {
  const all = getAll();
  if (!provinceCode) return all;
  return all.filter((d) => d.provinceCode === provinceCode);
}

export function getByUbigeo(ubigeo: string): District | undefined {
  return getAll().find((d) => d.ubigeo === ubigeo);
}

export function getLocation(ubigeo: string): Location | undefined {
  const row = rawData.find((r) => r.ubigeo === ubigeo);
  if (!row) return undefined;
  return {
    department: row.department,
    province: row.province,
    district: row.district,
  };
}
