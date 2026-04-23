"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getPlayerChampions } from "@/lib/api";
import {
  ArrowLeft,  
  Target,
  Search,
  Users,
  CalendarDays,
  Swords,
} from "lucide-react";
import { ChampionIcon } from "@/components/ui/ChampionIcon";

export default function PlayerProfilePage() {
  const params = useParams();
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");

  const rawPlayerId = params.id as string;
  const playerId = decodeURIComponent(rawPlayerId);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["player-champions", playerId],
    queryFn: () => getPlayerChampions(playerId),
  });

  // Filtro de búsqueda local
  const filteredPool = useMemo(() => {
    if (!data?.champion_pool) return [];
    return data.champion_pool.filter((champ) =>
      champ.champion.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [data, searchTerm]);

  if (isLoading)
    return (
      <div className="p-8 text-center text-slate-400">
        Cargando perfil profesional...
      </div>
    );
  if (isError)
    return (
      <div className="p-8 text-center text-red-400">
        Error al conectar con la base de datos.
      </div>
    );

  return (
    <div className="flex flex-col gap-6 max-w-7xl mx-auto p-4">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-slate-400 hover:text-blue-400 transition-colors w-fit"
      >
        <ArrowLeft size={18} /> Volver al Directorio
      </button>

      {/* Header con Nombre Real y Equipo Actualizado */}
      <div className="bg-slate-950 p-8 rounded-xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h1 className="text-5xl font-black text-white mb-2 tracking-tight">
            {data?.player_name}
          </h1>
          <p className="text-slate-500 font-mono text-xs bg-slate-900 px-3 py-1 rounded-full border border-slate-800">
            {playerId}
          </p>
        </div>

        <div className="flex items-center gap-4 bg-blue-500/5 p-5 rounded-2xl border border-blue-500/10 min-w-[260px]">
          <div className="bg-blue-500/20 p-3 rounded-xl text-blue-400">
            <Users size={32} />
          </div>
          <div>
            <p className="text-[10px] text-blue-500 font-black uppercase tracking-[0.2em]">
              Equipo Actual
            </p>
            <p className="text-2xl font-bold text-slate-100">
              {data?.team_name}
            </p>
          </div>
        </div>
      </div>

      {/* Barra de Filtro de Campeones */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mt-2 bg-slate-950 p-6 rounded-xl border border-slate-800">
        <div className="flex items-center gap-3 text-xl font-bold text-slate-200">
          <Target className="text-orange-500" size={24} />
          <h2>Análisis de Signature Picks</h2>
          <span className="text-sm font-medium text-slate-500 bg-slate-900 px-2 py-0.5 rounded">
            {filteredPool.length} registrados
          </span>
        </div>

        <div className="relative w-full md:w-96">
          <input
            type="text"
            placeholder="Filtrar por nombre del campeón..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 text-slate-200 rounded-lg pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
          />
          <Search
            className="absolute left-3 top-3.5 text-slate-500"
            size={18}
          />
        </div>
      </div>

      {/* Grilla de Campeones */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPool.map((champ) => (
          <div
            key={champ.champion}
            className="bg-slate-950 rounded-2xl border border-slate-800 p-6 relative overflow-hidden flex flex-col gap-6 group hover:border-blue-500/30 transition-all"
          >
            <div
              className={`absolute top-0 left-0 w-full h-1.5 ${champ.win_rate >= 60 ? "bg-emerald-500" : "bg-blue-600"}`}
            />

            <div className="flex justify-between items-start">
              <div className="flex items-center gap-3">
                <ChampionIcon championName={champ.champion} size={56} />
                <div>

              <div>
        <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
          {champ.champion}
        </h3>
        <div className="text-sm text-slate-500 flex items-center gap-1.5 mt-1 font-medium">
          <Swords size={16} /> {champ.games_played} Partidas
        </div>
      </div>

                </div>
              </div>

              <div className="text-right">
                <div
                  className={`text-2xl font-black ${champ.win_rate >= 50 ? "text-emerald-400" : "text-red-400"}`}
                >
                  {champ.win_rate}%
                </div>
                <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                  Win Rate
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-800/50">
                <p className="text-[9px] text-slate-500 font-bold uppercase mb-1">
                  KDA
                </p>
                <p className="text-lg font-bold text-slate-200">{champ.kda}</p>
              </div>
              <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-800/50">
                <p className="text-[9px] text-slate-500 font-bold uppercase mb-1">
                  Partidas
                </p>
                <p className="text-lg font-bold text-slate-200">
                  {champ.games_played}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-auto pt-4 border-t border-slate-800/50 italic">
              <CalendarDays size={14} />
              Último registro:{" "}
              <span className="text-slate-400 not-italic font-medium">
                {champ.ultima_partida}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
