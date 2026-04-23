"use client";

import Image from "next/image";
import { useState } from "react";
import { useLoLVersion } from "@/hooks/useLoLVersion";

interface ChampionIconProps {
  championName: string;
  size?: number;
}

export function ChampionIcon({ championName, size = 48 }: ChampionIconProps) {
  const [error, setError] = useState(false);
  const version = useLoLVersion();

  const fixName = (name: string) => {
    const specialCases: Record<string, string> = {
      "Wukong": "MonkeyKing",
      "LeBlanc": "Leblanc",
      "Kha'Zix": "Khazix",
      "Cho'Gath": "Chogath",
      "Vel'Koz": "Velkoz",
      "Bel'Veth": "Belveth",
      "Nunu & Willump": "Nunu",
        "Renata Glasc": "Renata",
      "Kai'Sa": "Kaisa",
    };

    if (specialCases[name]) return specialCases[name];

    // Quita espacios, puntos y comillas (ej: Dr. Mundo -> DrMundo, Kai'Sa -> Kaisa)
    return name.replace(/[\s'.]/g, "");
  };

  const imageUrl = `https://ddragon.leagueoflegends.com/cdn/${version}/img/champion/${fixName(championName)}.png`;

  return (
    <div
      className="relative overflow-hidden rounded-lg border border-slate-700 shadow-md bg-slate-900 flex-shrink-0"
      style={{ width: size, height: size }}
    >
      <Image
        src={error ? "/champion-default.svg" : imageUrl}
        alt={championName}
        fill
        className="object-cover hover:scale-110 transition-transform duration-300"
        sizes={`${size}px`}
        onError={() => setError(true)}
      />
    </div>
  );
}
