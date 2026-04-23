"use client";

import { useParams, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { getPlayerChampions } from "@/lib/api";
import {
  ArrowLeft,
  Swords,
  Target,  
  CalendarDays,
} from "lucide-react";

export default function PlayerProfilePage() {
  const params = useParams();
  const router = useRouter();

  // Extraemos el ID de la URL y lo decodificamos (por si tiene caracteres especiales)
  const rawPlayerId = params.id as string;
  const playerId = decodeURIComponent(rawPlayerId);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["player-champions", playerId],
    queryFn: () => getPlayerChampions(playerId),
  });

  // Limpiamos el ID para mostrarlo bonito en el título (ej: de "oe:player:chovy" a "Chovy")
  const displayName = playerId.split(":").pop()?.toUpperCase() || "JUGADOR";

  return (
    <div className="flex flex-col gap-6 max-w-7xl mx-auto">
      {/* Botón de regreso y Cabecera */}
      <div className="flex flex-col gap-4">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-slate-400 hover:text-blue-400 transition-colors w-fit"
        >
          <ArrowLeft size={18} /> Volver al Directorio
        </button>

        <div className="bg-slate-950 p-8 rounded-xl border border-slate-800 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">
              {displayName}
            </h1>
            <p className="text-slate-400 font-mono text-sm">ID: {playerId}</p>
          </div>
          <div className="h-16 w-16 bg-blue-500/10 text-blue-500 flex items-center justify-center rounded-2xl border border-blue-500/20">
            <Swords size={32} />
          </div>
        </div>
      </div>

      {/* Título de la Sección */}
      <div className="flex items-center gap-2 text-xl font-bold text-slate-200 mt-4">
        <Target className="text-orange-500" />
        <h2>Pool de Campeones (Signature Picks)</h2>
      </div>

      {/* Grilla de Campeones */}
      {isLoading ? (
        <div className="text-slate-500 p-8 text-center bg-slate-950 rounded-xl border border-slate-800">
          Analizando historial de campeones...
        </div>
      ) : isError ? (
        <div className="text-red-400 p-8 text-center bg-slate-950 rounded-xl border border-slate-800">
          Error al cargar el perfil del jugador.
        </div>
      ) : data?.champion_pool.length === 0 ? (
        <div className="text-slate-500 p-8 text-center bg-slate-950 rounded-xl border border-slate-800">
          No hay datos de campeones para este jugador en la temporada
          seleccionada.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {data?.champion_pool.map((champ) => (
            <div
              key={champ.champion}
              className="bg-slate-950 rounded-xl border border-slate-800 p-5 hover:border-slate-700 transition-colors relative overflow-hidden flex flex-col gap-4"
            >
              {/* Indicador visual de Win Rate en el borde superior */}
              <div
                className={`absolute top-0 left-0 w-full h-1 ${champ.win_rate >= 60 ? "bg-emerald-500" : champ.win_rate < 40 ? "bg-red-500" : "bg-blue-500"}`}
              />

              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold text-white">
                    {champ.champion}
                  </h3>
                  <div className="text-sm text-slate-400 flex items-center gap-1 mt-1">
                    <Swords size={14} /> {champ.games_played} Partidas jugadas
                  </div>
                </div>
                <div className="text-right">
                  <div
                    className={`text-lg font-bold ${champ.win_rate >= 50 ? "text-emerald-400" : "text-red-400"}`}
                  >
                    {champ.win_rate}% WR
                  </div>
                  <div className="text-xs text-slate-500 font-mono">
                    {champ.kda} KDA
                  </div>
                </div>
              </div>

              {/* Métricas de rendimiento */}
              <div className="grid grid-cols-2 gap-2 p-3 bg-slate-900 rounded-lg border border-slate-800">
                <div>
                  <span className="text-xs text-slate-500 block">
                    Daño / Min
                  </span>
                  <span className="text-sm font-bold text-slate-300">
                    {champ.avg_dpm}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-slate-500 block">Oro @ 15</span>
                  <span
                    className={`text-sm font-bold ${champ.avg_gold_diff_15 > 0 ? "text-emerald-400" : "text-slate-300"}`}
                  >
                    {champ.avg_gold_diff_15 > 0 ? "+" : ""}
                    {champ.avg_gold_diff_15}
                  </span>
                </div>
              </div>

              {/* Dato del Caster: Última Partida */}
              <div className="flex items-center gap-2 text-xs text-slate-400 mt-auto pt-2 border-t border-slate-800">
                <CalendarDays size={14} className="text-slate-500" />
                Última aparición:{" "}
                <span className="font-bold text-slate-300">
                  {champ.ultima_partida}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
