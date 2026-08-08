"use client";

import { useMemo, useState } from "react";
import { CategoryTabs } from "@/components/CategoryTabs";
import { UnitSelect } from "@/components/UnitSelect";
import { UNITS, convert } from "@/lib/units";
import type { Category } from "@/types/units";

function formatResult(value: number): string {
  if (Number.isNaN(value)) return "—";
  return new Intl.NumberFormat("ja-JP", { maximumFractionDigits: 6 }).format(
    value,
  );
}

export default function Home() {
  const [category, setCategory] = useState<Category>("length");
  const [inputValue, setInputValue] = useState("1");
  const [fromUnit, setFromUnit] = useState(UNITS.length[1].id); // cm
  const [toUnit, setToUnit] = useState(UNITS.length[2].id); // m

  const handleCategoryChange = (next: Category) => {
    setCategory(next);
    setFromUnit(UNITS[next][0].id);
    setToUnit(UNITS[next][1].id);
  };

  const result = useMemo(() => {
    const numericValue = parseFloat(inputValue);
    return convert(category, numericValue, fromUnit, toUnit);
  }, [category, inputValue, fromUnit, toUnit]);

  const units = UNITS[category];

  return (
    <div className="mx-auto flex w-full max-w-lg flex-1 flex-col gap-6 px-6 py-16">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">単位変換ツール</h1>
        <p className="mt-1 text-sm text-black/50 dark:text-white/50">
          数値と単位を選ぶだけで、その場で変換結果を確認できます。
        </p>
      </div>

      <CategoryTabs selected={category} onSelect={handleCategoryChange} />

      <div className="flex flex-col gap-1">
        <label
          htmlFor="value"
          className="text-xs font-medium text-black/60 dark:text-white/60"
        >
          数値
        </label>
        <input
          id="value"
          type="number"
          inputMode="decimal"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="h-11 rounded-lg border border-black/10 bg-background px-3 text-sm outline-none focus:border-foreground/40 focus:ring-2 focus:ring-foreground/10 dark:border-white/15"
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <UnitSelect
          id="from-unit"
          label="変換元"
          units={units}
          value={fromUnit}
          onChange={setFromUnit}
        />
        <UnitSelect
          id="to-unit"
          label="変換先"
          units={units}
          value={toUnit}
          onChange={setToUnit}
        />
      </div>

      <div className="rounded-lg border border-black/10 px-6 py-8 text-center dark:border-white/15">
        <p className="text-xs font-medium text-black/50 dark:text-white/50">
          変換結果
        </p>
        <p
          className="mt-2 text-3xl font-semibold tracking-tight"
          aria-live="polite"
        >
          {formatResult(result)}
        </p>
      </div>
    </div>
  );
}
