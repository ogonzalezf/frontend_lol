import { useState, useEffect } from "react";

export function useLoLVersion() {
  const [version, setVersion] = useState<string>("14.21.1"); // Versión de respaldo

  useEffect(() => {
    async function fetchVersion() {
      try {
        const response = await fetch(
          "https://ddragon.leagueoflegends.com/api/versions.json",
        );
        const data = await response.json();
        if (Array.isArray(data) && data.length > 0) {
          setVersion(data[0]); // El primer elemento es siempre la última versión
        }
      } catch (error) {
        console.error("Error obteniendo la versión de Data Dragon:", error);
      }
    }
    fetchVersion();
  }, []);

  return version;
}
