"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";

export function Navbar() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const inviteLink =
    "https://discord.com/oauth2/authorize?client_id=1426421439791370364&permissions=3230720&integration_type=0&scope=bot+applications.commands";

  return (
    <nav className="fixed top-3 sm:top-6 left-1/2 -translate-x-1/2 z-50 w-auto max-w-[95vw]">
      <div className="bg-black/40 backdrop-blur-xl border border-zinc-800/50 rounded-full px-3 sm:px-6 py-2 sm:py-3 shadow-2xl">
        <div className="flex items-center gap-2 sm:gap-4 md:gap-6">
          {/* Logo as Home */}
          <Link href="/" className="hover:opacity-80 transition-opacity flex-shrink-0">
            <Image
              src="/logo2.png"
              alt="DuduMusic"
              width={32}
              height={32}
              className="rounded-lg w-8 h-8 sm:w-9 sm:h-9"
            />
          </Link>

          {/* Separator */}
          <div className="w-px h-4 sm:h-6 bg-zinc-700/50" />

          {/* Nav Links */}
          <Link
            href="/comandos"
            className={`transition-colors font-medium text-xs sm:text-sm whitespace-nowrap ${
              pathname === "/comandos"
                ? "text-white"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            {t("nav.commands")}
          </Link>
          <Link
            href="/creditos"
            className={`transition-colors font-medium text-xs sm:text-sm whitespace-nowrap ${
              pathname === "/creditos"
                ? "text-white"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            {t("nav.credits")}
          </Link>

          {/* Separator */}
          <div className="w-px h-4 sm:h-6 bg-zinc-700/50" />

          {/* Add Button */}
          <Button
            asChild
            size="sm"
            className="bg-[#ee2f57] hover:bg-[#d12749] text-white transition-all hover:scale-105 rounded-full px-2 sm:px-4 text-xs sm:text-sm"
          >
            <a href={inviteLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 sm:gap-2">
              <span className="whitespace-nowrap">{t("nav.add")}</span>
              <ExternalLink className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            </a>
          </Button>
        </div>
      </div>
    </nav>
  );
}
