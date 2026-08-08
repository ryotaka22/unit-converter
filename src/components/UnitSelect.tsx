"use client";

import type { UnitDef } from "@/types/units";

type Props = {
  id: string;
  label: string;
  units: UnitDef[];
  value: string;
  onChange: (unitId: string) => void;
};

export function UnitSelect({ id, label, units, value, onChange }: Props) {
  return (
    <div className="flex flex-1 flex-col gap-1">
      <label
        htmlFor={id}
        className="text-xs font-medium text-black/60 dark:text-white/60"
      >
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 rounded-lg border border-black/10 bg-background px-3 text-sm outline-none focus:border-foreground/40 focus:ring-2 focus:ring-foreground/10 dark:border-white/15"
      >
        {units.map((unit) => (
          <option key={unit.id} value={unit.id}>
            {unit.label}
          </option>
        ))}
      </select>
    </div>
  );
}
