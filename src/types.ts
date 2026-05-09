export interface Department {
  code: string;
  name: string;
}

export interface Province {
  code: string;
  name: string;
  departmentCode: string;
}

export interface Location {
  department: string;
  province: string;
  district: string;
}

export interface District {
  ubigeo: string;
  name: string;
  provinceCode: string;
  departmentCode: string;
  area: number;
  lat: number;
  lon: number;
}
