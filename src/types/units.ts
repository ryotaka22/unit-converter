export type Category = "length" | "weight" | "temperature";

export type UnitDef = {
  id: string;
  label: string;
  /** カテゴリの基準単位への倍率（温度は非線形変換のため未使用） */
  toBase: number;
};
