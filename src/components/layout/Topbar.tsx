export function Topbar() {
  return (
    <header className="h-16 border-b border-slate-800 bg-slate-950/50 flex items-center justify-between px-6 backdrop-blur-sm">
      <div className="text-sm text-slate-400">
        Temporada 2026 - Datos en Vivo
      </div>

      <div className="flex items-center gap-4">
        <span className="text-sm font-medium">Perfil de Vista:</span>
        <select className="bg-slate-800 border border-slate-700 text-white text-sm rounded-md px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option value="fan">Espectador (Fan)</option>
          <option value="caster">Comentarista (Caster)</option>
          <option value="coach">Analista / Entrenador</option>
        </select>
      </div>
    </header>
  );
}
