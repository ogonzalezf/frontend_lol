import { Trophy, Flame, TrendingUp, Search, Activity, Crosshair } from "lucide-react";

export default function Home() {
  // Mock Data: Simulamos la respuesta de nuestra API de Flask
  const topPlayers = [
    { id: "1", name: "Chovy", role: "Mid", kda: 8.4, winRate: 75.0, team: "Gen.G" },
    { id: "2", name: "Viper", role: "ADC", kda: 7.2, winRate: 68.5, team: "HLE" },
    { id: "3", name: "Canyon", role: "Jungle", kda: 6.9, winRate: 71.0, team: "Gen.G" },
  ];

  return (
    <div className="flex flex-col gap-8 max-w-7xl mx-auto">
      
      {/* SECCIÓN 1: Cabecera y Buscador Rápido */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-2">
            <Activity className="text-blue-500" />
            Centro de Mando
          </h1>
          <p className="text-slate-400 mt-1">Resumen estadístico global de la temporada actual.</p>
        </div>
        
        {/* Buscador estático por ahora */}
        <div className="relative w-full md:w-96">
          <input 
            type="text" 
            placeholder="Buscar jugador, equipo o campeón..." 
            className="w-full bg-slate-950 border border-slate-800 text-slate-200 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:border-blue-500 transition-colors"
          />
          <Search className="absolute left-3 top-2.5 text-slate-500" size={18} />
        </div>
      </section>

      {/* SECCIÓN 2: Tarjetas de Resumen Rápido (KPIs) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 flex flex-col gap-2 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10"><Trophy size={64} /></div>
          <span className="text-slate-400 text-sm font-medium">Mapas Analizados</span>
          <span className="text-4xl font-bold text-white">12,450</span>
          <span className="text-emerald-500 text-xs font-semibold">+145 esta semana</span>
        </div>
        
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 flex flex-col gap-2 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10"><Flame size={64} /></div>
          <span className="text-slate-400 text-sm font-medium">Campeón más disputado</span>
          <span className="text-4xl font-bold text-orange-500">K'Sante</span>
          <span className="text-slate-500 text-xs font-semibold">92% Presencia (Pick/Ban)</span>
        </div>

        <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 flex flex-col gap-2 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10"><TrendingUp size={64} /></div>
          <span className="text-slate-400 text-sm font-medium">Equipo en Racha</span>
          <span className="text-4xl font-bold text-blue-400">T1</span>
          <span className="text-slate-500 text-xs font-semibold">8 Victorias consecutivas</span>
        </div>
      </section>

      {/* SECCIÓN 3: Tablas de Resumen */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Panel de Top Jugadores */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-4 border-b border-slate-800 pb-2">
            Top KDA - Temporada Regular
          </h2>
          <div className="flex flex-col gap-4">
            {topPlayers.map((player, index) => (
              <div key={player.id} className="flex items-center justify-between p-3 hover:bg-slate-900 rounded-lg transition-colors border border-transparent hover:border-slate-800">
                <div className="flex items-center gap-4">
                  <div className="text-xl font-bold text-slate-600 w-6">{index + 1}</div>
                  <div>
                    <div className="font-bold text-slate-200">{player.name}</div>
                    <div className="text-xs text-slate-500">{player.team} • {player.role}</div>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <div className="font-mono text-lg font-bold text-emerald-400">{player.kda} KDA</div>
                  <div className="text-xs text-slate-500">{player.winRate}% WR</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Panel de Placeholder para Partidas o Drafts */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 flex flex-col justify-center items-center text-center">
          <div className="bg-slate-900 p-4 rounded-full mb-4">
            <Crosshair className="text-slate-600" size={32} />
          </div>
          <h3 className="text-lg font-bold text-slate-300">Análisis de Serie en Vivo</h3>
          <p className="text-sm text-slate-500 mt-2 max-w-xs">
            Selecciona el perfil de "Entrenador" en la barra superior para activar la telemetría de objetivos y vulnerabilidades de draft.
          </p>
        </div>

      </section>
    </div>
  );
}