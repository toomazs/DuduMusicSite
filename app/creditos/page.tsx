"use client";

import { Navbar } from "@/components/navbar";
import { Github, Linkedin, Youtube } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import Image from "next/image";
import { BehanceIcon } from "@/components/icons/behance-icon";

export default function CreditosPage() {
  const { t } = useLanguage();

  const team = [
    {
      nameKey: "credits.tomaz.name" as const,
      roleKey: "credits.tomaz.role" as const,
      bioKey: "credits.tomaz.bio" as const,
      photo: "/tomaz.png",
      links: [
        { icon: Github, url: "https://github.com/toomazs", label: "GitHub" },
        {
          icon: Linkedin,
          url: "https://www.linkedin.com/in/eduardotoomazs/",
          label: "LinkedIn",
        },
        {
          icon: Youtube,
          url: "https://www.youtube.com/@tomazdudux",
          label: "YouTube",
        },
      ],
    },
    {
      nameKey: "credits.silva.name" as const,
      roleKey: "credits.silva.role" as const,
      bioKey: "credits.silva.bio" as const,
      photo: "/silva.jpg",
      links: [
        {
          icon: BehanceIcon,
          url: "https://www.behance.net/eduardosilva236",
          label: "Behance",
        },
        {
          icon: Linkedin,
          url: "https://www.linkedin.com/in/eduardo-silva-292a1b287/",
          label: "LinkedIn",
        },
        {
          icon: Youtube,
          url: "https://www.youtube.com/@Dudd21",
          label: "YouTube",
        },
      ],
    },
  ];

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-black text-white pt-20 sm:pt-24 pb-16 sm:pb-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <h1
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-3 sm:mb-4 animate-fade-in"
            style={{ animationDelay: "0.1s" }}
          >
            {t("credits.title")}
          </h1>
          <p
            className="text-center text-sm sm:text-base text-zinc-400 mb-10 sm:mb-16 max-w-2xl mx-auto px-2 animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            {t("credits.description")}
          </p>

          <div
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 animate-fade-in"
            style={{ animationDelay: "0.3s" }}
          >
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 sm:p-8 animate-fade-in"
                style={{ animationDelay: `${0.3 + index * 0.1}s` }}
              >
                <div className="flex flex-col items-center text-center">
                  {/* Photo */}
                  <div className="relative mb-4 sm:mb-6">
                    <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-[#ee2f57] to-[#d12749] p-1">
                      <div className="w-full h-full rounded-full overflow-hidden bg-zinc-900">
                        <Image
                          src={member.photo}
                          alt={t(member.nameKey)}
                          width={128}
                          height={128}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Info */}
                  <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
                    {t(member.nameKey)}
                  </h2>
                  <p className="text-[#ee2f57] font-semibold mb-3 sm:mb-4 text-sm sm:text-base">
                    {t(member.roleKey)}
                  </p>
                  <p className="text-zinc-400 leading-relaxed mb-4 sm:mb-6 text-sm sm:text-base">
                    {t(member.bioKey)}
                  </p>

                  {/* Social Links */}
                  <div className="flex flex-wrap gap-2 justify-center">
                    {member.links.map((link, linkIndex) => {
                      const Icon = link.icon;
                      return (
                        <a
                          key={linkIndex}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors cursor-pointer"
                        >
                          <Icon className="w-3 h-3 sm:w-4 sm:h-4" />
                          <span className="text-xs sm:text-sm font-medium">
                            {link.label}
                          </span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
