import type {
  PaginatedPlayersResponse,
  PlayerChampionsResponse,
} from "@/types";
const API_URL = process.env.NEXT_PUBLIC_API_URL;
const API_KEY = process.env.NEXT_PUBLIC_API_KEY;


// 2. Función base para manejar el fetch y los headers de seguridad
async function fetchAPI<T>(
  endpoint: string,
  params: Record<string, string | number> = {},
): Promise<T> {
  const url = new URL(`${API_URL}${endpoint}`);

  // Agregar parámetros dinámicos a la URL (Filtros, Paginación)
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      url.searchParams.append(key, String(value));
    }
  });

  const response = await fetch(url.toString(), {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "X-API-KEY": API_KEY || "", // Inyección del decorador de seguridad de Flask
    },
  });

  if (!response.ok) {
    throw new Error(`Error en la API: ${response.statusText}`);
  }

  return response.json();
}

// 3. Exportación de servicios específicos
export async function getPlayers(
  page: number = 1,
  year?: string,
  position?: string,
  search?: string, // <-- Nuevo parámetro
): Promise<PaginatedPlayersResponse> {
  return fetchAPI<PaginatedPlayersResponse>("/players/stats", {
    page,
    per_page: 15,
    ...(year && { year }),
    ...(position && { position }),
    ...(search && { search }), // <-- Lo enviamos a Flask
  });
}

export async function getFilterYears(): Promise<{ data: number[] }> {
  return fetchAPI<{ data: number[] }>("/meta/years");
}

export async function getFilterPositions(): Promise<{ data: string[] }> {
  return fetchAPI<{ data: string[] }>("/meta/positions");
}

export async function getPlayerChampions(
  playerId: string,
): Promise<PlayerChampionsResponse> {
  return fetchAPI<PlayerChampionsResponse>(
    `/players/${encodeURIComponent(playerId)}/champions`,
  );
}
