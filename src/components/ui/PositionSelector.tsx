"use client";

import { useQuery } from "@tanstack/react-query";
import { getFilterPositions } from "@/lib/api";

interface PositionSelectorProps {
  value: string;
  onChange: (value: string) => void;
}

export function PositionSelector({ value, onChange }: PositionSelectorProps) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["meta-positions"],
    queryFn: getFilterPositions,
  });

  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={isLoading || isError}
        className="appearance-none bg-slate-900 border border-slate-700 text-slate-200 rounded-lg pl-4 pr-10 py-2 text-sm focus:outline-none focus:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors w-full min-w-[160px]"
      >
        <option value="">Todas las Posiciones</option>
        {data?.data.map((p) => (
          <option key={p} value={p}>
            {p.toUpperCase()}
          </option>
        ))}
      </select>
      {/* Se puede omitir el icono aquí para no sobrecargar la interfaz si ya se usó en el año */}
      <div className="absolute right-3 top-2.5 text-slate-500 pointer-events-none">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
    </div>
  );
}
