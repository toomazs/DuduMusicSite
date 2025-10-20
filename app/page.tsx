"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar";
import { ExternalLink, Github } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";

export default function Home() {
  const { t } = useLanguage();
  const inviteLink =
    "https://discord.com/oauth2/authorize?client_id=1426421439791370364&permissions=3230720&integration_type=0&scope=bot+applications.commands";

  return (
    <>
      <Navbar />

      <main className="relative min-h-screen bg-black text-white overflow-hidden">
        {/* Main Content */}
        <div className="relative z-10 flex items-center justify-center min-h-screen px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-8 py-24 sm:py-32">
            <div
              className="flex flex-col items-center gap-4 mb-4 sm:mb-8 animate-fade-in"
              style={{ animationDelay: "0.1s" }}
            >
              <Image
                src="/logo3.png"
                alt="DuduMusic"
                width={120}
                height={120}
                className="rounded-2xl sm:rounded-3xl animate-float sm:w-[180px] sm:h-[180px]"
                priority
              />
              {/* Sound Waves */}
              <div className="flex items-center justify-center gap-1 h-8 sm:h-10">
                <div className="w-1 sm:w-1.5 bg-[#ee2f57] rounded-full animate-sound-wave"></div>
                <div className="w-1 sm:w-1.5 bg-[#ee2f57] rounded-full animate-sound-wave"></div>
                <div className="w-1 sm:w-1.5 bg-[#ee2f57] rounded-full animate-sound-wave"></div>
                <div className="w-1 sm:w-1.5 bg-[#ee2f57] rounded-full animate-sound-wave"></div>
                <div className="w-1 sm:w-1.5 bg-[#ee2f57] rounded-full animate-sound-wave"></div>
              </div>
            </div>

            <h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight animate-fade-in px-2"
              style={{ animationDelay: "0.2s" }}
            >
              {t("home.title")}
            </h1>

            <p
              className="text-base sm:text-lg md:text-xl lg:text-2xl text-zinc-400 max-w-2xl mx-auto leading-relaxed animate-fade-in px-4"
              style={{ animationDelay: "0.3s" }}
            >
              {t("home.description")}
            </p>

            <div
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center pt-4 sm:pt-6 animate-fade-in px-4"
              style={{ animationDelay: "0.4s" }}
            >
              <Button
                asChild
                size="lg"
                className="bg-[#ee2f57] hover:bg-[#d12749] text-white font-semibold px-6 py-5 sm:px-8 sm:py-6 text-base sm:text-lg"
              >
                <a href={inviteLink} target="_blank" rel="noopener noreferrer">
                  {t("home.addButton")}
                  <ExternalLink className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                </a>
              </Button>
            </div>

            <div
              className="pt-6 sm:pt-8 space-y-2 sm:space-y-3 animate-fade-in px-4"
              style={{ animationDelay: "0.5s" }}
            >
              <a
                href="https://github.com/toomazs/DuduMusicBot"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs sm:text-sm text-zinc-500 hover:text-zinc-300 transition-colors"
              >
                <Github className="h-3 w-3 sm:h-4 sm:w-4" />
                {t("home.viewGithub")}
              </a>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
