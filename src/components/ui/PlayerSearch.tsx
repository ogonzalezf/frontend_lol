"use client";

import { useState, useEffect } from "react";
import { Search } from "lucide-react";

interface PlayerSearchProps {
  placeholder?: string;
  onChange: (value: string) => void;
}

export function PlayerSearch({
  placeholder = "Buscar jugador...",
  onChange,
}: PlayerSearchProps) {
  const [inputValue, setInputValue] = useState("");

  // Efecto Debounce (Antirrebote)
  useEffect(() => {
    const handler = setTimeout(() => {
      onChange(inputValue);
    }, 500); // Espera 500ms sin teclear antes de ejecutar la búsqueda

    // Si el usuario teclea antes de los 500ms, se limpia el temporizador anterior
    return () => clearTimeout(handler);
  }, [inputValue, onChange]);

  return (
    <div className="relative w-full md:w-64">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-slate-900 border border-slate-700 text-slate-200 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-blue-500 transition-colors"
      />
      <Search className="absolute left-3 top-2.5 text-slate-500" size={16} />
    </div>
  );
}
