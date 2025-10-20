"use client";

import { Navbar } from "@/components/navbar";
import { CommandCard } from "@/components/command-card";
import { useLanguage } from "@/contexts/language-context";
import { PlayCircle } from "lucide-react";

export default function ComandosPage() {
  const { t } = useLanguage();

  const commands = [
    { name: "/play", descKey: "commands.play" },
    { name: "/stop", descKey: "commands.stop" },
    { name: "/skip", descKey: "commands.skip" },
    { name: "/pause", descKey: "commands.pause" },
    { name: "/resume", descKey: "commands.resume" },
    { name: "/seek", descKey: "commands.seek" },
    { name: "/queue", descKey: "commands.queue" },
    { name: "/clear", descKey: "commands.clear" },
    { name: "/shuffle", descKey: "commands.shuffle" },
    { name: "/jump", descKey: "commands.jump" },
    { name: "/switch", descKey: "commands.switch" },
    { name: "/erase", descKey: "commands.erase" },
    { name: "/previousqueue", descKey: "commands.previousqueue" },
    { name: "/loop", descKey: "commands.loop" },
    { name: "/volume", descKey: "commands.volume" },
    { name: "/rewind", descKey: "commands.rewind" },
    { name: "/nowplaying", descKey: "commands.nowplaying" },
    { name: "/language", descKey: "commands.language" },
    { name: "/help", descKey: "commands.help" }
  ];

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-black text-white pt-20 sm:pt-24 pb-16 sm:pb-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-3 sm:mb-4 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            {t("commands.title")}
          </h1>
          <p className="text-center text-sm sm:text-base text-zinc-400 mb-3 sm:mb-4 max-w-2xl mx-auto px-2 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            {t("commands.description")}
          </p>
          <p className="text-center text-xs sm:text-sm text-[#ee2f57]/80 mb-8 sm:mb-12 max-w-2xl mx-auto px-2 animate-fade-in flex items-center justify-center gap-2" style={{ animationDelay: '0.25s' }}>
            <PlayCircle className="w-4 h-4 sm:w-5 sm:h-5" />
            Clique em qualquer card para ver a demonstração em vídeo
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {commands.map((cmd, index) => (
              <div
                key={index}
                className="animate-fade-in"
                style={{ animationDelay: `${0.3 + (index * 0.05)}s` }}
              >
                <CommandCard
                  command={cmd.name}
                  description={t(cmd.descKey as any)}
                />
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
