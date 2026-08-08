import type { Category, UnitDef } from "@/types/units";

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: "length", label: "長さ" },
  { id: "weight", label: "重さ" },
  { id: "temperature", label: "温度" },
];

export const UNITS: Record<Category, UnitDef[]> = {
  length: [
    { id: "mm", label: "ミリメートル (mm)", toBase: 0.001 },
    { id: "cm", label: "センチメートル (cm)", toBase: 0.01 },
    { id: "m", label: "メートル (m)", toBase: 1 },
    { id: "km", label: "キロメートル (km)", toBase: 1000 },
    { id: "in", label: "インチ (in)", toBase: 0.0254 },
    { id: "ft", label: "フィート (ft)", toBase: 0.3048 },
    { id: "yd", label: "ヤード (yd)", toBase: 0.9144 },
    { id: "mi", label: "マイル (mi)", toBase: 1609.344 },
  ],
  weight: [
    { id: "mg", label: "ミリグラム (mg)", toBase: 0.001 },
    { id: "g", label: "グラム (g)", toBase: 1 },
    { id: "kg", label: "キログラム (kg)", toBase: 1000 },
    { id: "t", label: "トン (t)", toBase: 1_000_000 },
    { id: "oz", label: "オンス (oz)", toBase: 28.349523125 },
    { id: "lb", label: "ポンド (lb)", toBase: 453.59237 },
  ],
  temperature: [
    { id: "c", label: "摂氏 (°C)", toBase: 1 },
    { id: "f", label: "華氏 (°F)", toBase: 1 },
    { id: "k", label: "ケルビン (K)", toBase: 1 },
  ],
};

function convertTemperature(
  value: number,
  fromId: string,
  toId: string,
): number {
  let celsius: number;
  switch (fromId) {
    case "f":
      celsius = ((value - 32) * 5) / 9;
      break;
    case "k":
      celsius = value - 273.15;
      break;
    default:
      celsius = value;
  }

  switch (toId) {
    case "f":
      return (celsius * 9) / 5 + 32;
    case "k":
      return celsius + 273.15;
    default:
      return celsius;
  }
}

export function convert(
  category: Category,
  value: number,
  fromId: string,
  toId: string,
): number {
  if (Number.isNaN(value)) return NaN;

  if (category === "temperature") {
    return convertTemperature(value, fromId, toId);
  }

  const units = UNITS[category];
  const from = units.find((u) => u.id === fromId);
  const to = units.find((u) => u.id === toId);
  if (!from || !to) return NaN;

  return (value * from.toBase) / to.toBase;
}
