"use client";

import { useQuery } from "@tanstack/react-query";
import { getFilterYears } from "@/lib/api";
import { Filter } from "lucide-react";

interface YearSelectorProps {
  value: string;
  onChange: (value: string) => void;
}

export function YearSelector({ value, onChange }: YearSelectorProps) {
  // El componente maneja su propia extracción de datos
  const { data, isLoading, isError } = useQuery({
    queryKey: ["meta-years"],
    queryFn: getFilterYears,
  });

  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={isLoading || isError}
        className="appearance-none bg-slate-900 border border-slate-700 text-slate-200 rounded-lg pl-4 pr-10 py-2 text-sm focus:outline-none focus:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors w-full min-w-[140px]"
      >
        <option value="">Todos los Años</option>
        {data?.data.map((y) => (
          <option key={y} value={y}>
            {y}
          </option>
        ))}
      </select>
      <Filter
        className="absolute right-3 top-2.5 text-slate-500 pointer-events-none"
        size={16}
      />
    </div>
  );
}
