"use client"; // Obligatorio en React 19 / Next 16 para interactividad

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

export default function QueryProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // Aseguramos que el QueryClient se instancie una sola vez por sesión de usuario
  // utilizando el estado de React 19
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            // Configuraciones óptimas para dashboards analíticos
            staleTime: 1000 * 60 * 5, // 5 minutos antes de considerar la data "vieja"
            refetchOnWindowFocus: false, // Evita llamadas innecesarias al cambiar de pestaña
            retry: 1, // Solo reintentar una vez si el servidor de Flask falla
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
