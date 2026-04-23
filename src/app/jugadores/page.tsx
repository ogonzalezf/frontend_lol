"use client"; // Necesario para usar React Hooks y TanStack Query en Next 16

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getPlayers } from "@/lib/api";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { YearSelector } from "@/components/ui/YearSelector";
import { PositionSelector } from "@/components/ui/PositionSelector";
import { PlayerSearch } from "@/components/ui/PlayerSearch";
import { useRouter } from "next/navigation";

export default function JugadoresPage() {
  const [page, setPage] = useState(1);
  const [year, setYear] = useState<string>("");
  const [position, setPosition] = useState<string>("");
  const [search, setSearch] = useState<string>("");

  // TanStack Query v5: El objeto requiere queryKey y queryFn
  const { data, isLoading, isError } = useQuery({
    queryKey: ["players", page, year, position, search],
    queryFn: () => getPlayers(page, year, position, search),
  });

  const router = useRouter();

  return (
    <div className="flex flex-col gap-6 max-w-7xl mx-auto">
      {/* Cabecera y Filtros */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-950 p-6 rounded-xl border border-slate-800">
        <div>
          <h1 className="text-2xl font-bold text-white">
            Directorio de Jugadores
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Explorador de rendimiento individual paginado
          </p>
        </div>

        <div className="flex gap-3">
          {/* Implementación de los componentes desacoplados */}
          <PlayerSearch
            onChange={(newSearch) => {
              setSearch(newSearch);
              setPage(1);
            }}
          />
          <YearSelector
            value={year}
            onChange={(newYear) => {
              setYear(newYear);
              setPage(1);
            }}
          />
          <PositionSelector
            value={position}
            onChange={(newPosition) => {
              setPosition(newPosition);
              setPage(1);
            }}
          />
        </div>
      </div>

      {/* Tabla de Datos */}
      <div className="bg-slate-950 rounded-xl border border-slate-800 overflow-hidden flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900 border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400">
                <th className="p-4 font-medium">Jugador</th>
                <th className="p-4 font-medium text-center">Partidas</th>
                <th className="p-4 font-medium text-center">Win Rate</th>
                <th className="p-4 font-medium text-center">KDA</th>
                <th className="p-4 font-medium text-center">DPM</th>
                <th className="p-4 font-medium text-center">Visión (VSPM)</th>
                <th className="p-4 font-medium text-center">Oro @ 15</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-sm">
              {isLoading ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-500">
                    Cargando métricas de la base de datos...
                  </td>
                </tr>
              ) : isError ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-red-400">
                    Error al conectar con el servidor Flask.
                  </td>
                </tr>
              ) : data?.data.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-500">
                    No se encontraron jugadores para estos filtros.
                  </td>
                </tr>
              ) : (
                data?.data.map((player) => (
                  <tr
                    key={`${player.player_id}-${player.team_name}`}
                    onClick={() =>
                      router.push(
                        `/jugadores/${encodeURIComponent(player.player_id)}`,
                      )
                    }
                    className="hover:bg-slate-900/50 transition-colors cursor-pointer group"
                  >
                    {/* Y dentro de la primera celda, puedes poner un efecto 'hover' en el nombre */}
                    <td className="p-4">
                      <div className="font-bold text-slate-200 text-base group-hover:text-blue-400 transition-colors">
                        {player.player_name}
                        {/* Añadimos el equipo en un tono más sutil para que el nombre del jugador siga destacando */}
                        <span className="text-slate-400 font-normal ml-2">
                          ({player.team_name})
                        </span>
                      </div>
                      <div className="text-xs text-slate-500 font-mono mt-0.5">
                        {player.player_id.split(":").pop()}
                      </div>
                    </td>
                    <td className="p-4 text-center font-mono text-slate-300">
                      {player.games_played}
                    </td>
                    <td className="p-4 text-center">
                      <span
                        className={`px-2 py-1 rounded text-xs font-bold ${player.win_rate >= 50 ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"}`}
                      >
                        {player.win_rate}%
                      </span>
                    </td>
                    <td className="p-4 text-center font-bold text-blue-400">
                      {player.kda}
                    </td>
                    <td className="p-4 text-center font-mono text-slate-300">
                      {player.averages.dpm}
                    </td>
                    <td className="p-4 text-center font-mono text-slate-300">
                      {player.averages.vspm}
                    </td>
                    <td className="p-4 text-center font-mono text-slate-300">
                      {player.early_game_diffs.gold_at_15 > 0 ? "+" : ""}
                      {player.early_game_diffs.gold_at_15}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Paginación */}
        {data && data.metadata && (
          <div className="flex items-center justify-between p-4 border-t border-slate-800 bg-slate-900/50">
            <span className="text-sm text-slate-500">
              Mostrando página{" "}
              <span className="font-bold text-slate-300">
                {data.metadata.pagination.current_page}
              </span>{" "}
              de{" "}
              <span className="font-bold text-slate-300">
                {data.metadata.pagination.total_pages}
              </span>{" "}
              ({data.metadata.pagination.total_items} registros)
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={!data.metadata.pagination.has_prev}
                className="p-2 rounded bg-slate-800 text-slate-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-700 transition-colors"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={!data.metadata.pagination.has_next}
                className="p-2 rounded bg-slate-800 text-slate-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-700 transition-colors"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
