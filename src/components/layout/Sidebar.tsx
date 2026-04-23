import Link from "next/link";
import { Home, Users, Shield, Crosshair } from "lucide-react";

export function Sidebar() {
  return (
    <aside className="w-64 bg-slate-950 border-r border-slate-800 p-4 flex flex-col">
      <div className="text-2xl font-bold text-blue-500 mb-8 pl-2">
        LoL Analytics Pro
      </div>

      <nav className="flex flex-col gap-2">
        <Link
          href="/"
          className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
        >
          <Home size={20} /> Inicio
        </Link>
        <Link
          href="/jugadores"
          className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
        >
          <Users size={20} /> Jugadores
        </Link>
        <Link
          href="/equipos"
          className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
        >
          <Shield size={20} /> Equipos
        </Link>
        <Link
          href="/drafting"
          className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
        >
          <Crosshair size={20} /> Draft Analyzer
        </Link>
      </nav>
    </aside>
  );
}
