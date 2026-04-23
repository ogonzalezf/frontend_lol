// ==========================================
// METADATOS Y PAGINACIÓN
// ==========================================

export interface PaginationMeta {
  current_page: number;
  per_page: number;
  total_pages: number;
  total_items: number;
  has_next: boolean;
  has_prev: boolean;
}

// ==========================================
// ENTIDAD: JUGADORES (PLAYERS)
// ==========================================

export interface PlayerStat {
  player_id: string;
  player_name: string;
  team_name: string;
  games_played: number;
  win_rate: number;
  kda: number;
  averages: {
    kills: number;
    deaths: number;
    assists: number;
    dpm: number;
    earned_gpm: number;
    vspm: number;
  };
  early_game_diffs: {
    gold_at_15: number;
    cs_at_15: number;
  };
}

export interface PaginatedPlayersResponse {
  status: string;
  metadata: {
    filters_applied: Record<string, string>;
    pagination: PaginationMeta;
  };
  data: PlayerStat[];
}

export interface ChampionStat {
  champion: string;
  games_played: number;
  win_rate: number;
  kda: number;
  avg_dpm: number;
  avg_gold_diff_15: number;
  ultima_partida: string;
}

export interface PlayerChampionsResponse {
  status: string;
  player_id: string;
  player_name: string; // Nuevo
  team_name: string;
  champion_pool: ChampionStat[];
}

// ==========================================
// ENTIDAD: EQUIPOS (TEAMS) - (Preparación para futuros endpoints)
// ==========================================

export interface TeamSheetRecord {
  maps_played: number;
  wins: number;
  losses: number;
  win_rate: number;
}

// Aquí agregaremos las interfaces de los equipos en el siguiente paso
export interface PaginationMeta {
  current_page: number;
  per_page: number;
  total_pages: number;
  total_items: number;
  has_next: boolean;
  has_prev: boolean;
}

export interface PlayerStat {
  player_id: string;
  player_name: string;
  team_name: string;
  games_played: number;
  win_rate: number;
  kda: number;
  averages: {
    kills: number;
    deaths: number;
    assists: number;
    dpm: number;
    earned_gpm: number;
    vspm: number;
  };
  early_game_diffs: {
    gold_at_15: number;
    cs_at_15: number;
  };
}