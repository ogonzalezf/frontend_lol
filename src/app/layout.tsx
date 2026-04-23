import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import QueryProvider from "@/lib/query-provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LoL Analytics Pro",
  description: "Plataforma profesional de estadísticas de League of Legends",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body
        className={`${inter.className} bg-slate-900 text-slate-50 flex h-screen overflow-hidden`}
      >
        {/* Barra Lateral ultra oscura para dar profundidad */}
        <QueryProvider>
          <Sidebar />

          <div className="flex-1 flex flex-col h-screen overflow-hidden">
            <Topbar />

            <main className="flex-1 overflow-y-auto p-6">{children}</main>
          </div>
        </QueryProvider>
      </body>
    </html>
  );
}
