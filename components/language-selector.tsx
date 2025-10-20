"use client";

import { useEffect, useState } from "react";
import { Languages, X } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import type { Language } from "@/lib/translations";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

const languages = [
  { code: "pt-BR" as Language, name: "Português (BR)", flag: "/br.png" },
  { code: "en" as Language, name: "English", flag: "/us.png" },
  { code: "es" as Language, name: "Español", flag: "/es.png" },
];

export function LanguageSelector() {
  const [isOpen, setIsOpen] = useState(false);
  const [isWhiteMode, setIsWhiteMode] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    // Check for white mode
    const checkWhiteMode = () => {
      setIsWhiteMode(document.documentElement.classList.contains("white-mode"));
    };
    checkWhiteMode();

    // Listen for theme changes
    const observer = new MutationObserver(checkWhiteMode);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    return () => observer.disconnect();
  }, []);

  const handleLanguageChange = (code: Language) => {
    setLanguage(code);
    setIsOpen(false);
  };

  return (
    <>
      {/* Language Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-50 p-3 sm:p-4 rounded-full bg-zinc-800 hover:bg-zinc-700 text-white transition-all duration-300 shadow-lg hover:scale-110 cursor-pointer"
        style={{
          backgroundColor: isWhiteMode ? "#e4e4e7" : "",
          color: isWhiteMode ? "#000000" : "",
        }}
        aria-label="Select language"
      >
        <Languages className="h-5 w-5 sm:h-6 sm:w-6" />
      </button>

      {/* Popup Modal with AnimatePresence */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60]"
              onClick={() => setIsOpen(false)}
            />

            {/* Modal */}
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[70] w-full max-w-[90vw] sm:max-w-sm px-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 sm:p-6 shadow-2xl"
                style={{
                  backgroundColor: isWhiteMode ? "#ffffff" : "",
                  borderColor: isWhiteMode ? "#e5e5e5" : "",
                }}
              >
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                  <h3
                    className="text-white text-lg sm:text-xl font-bold"
                    style={{ color: isWhiteMode ? "#000000" : "" }}
                  >
                    {t("language.title")}
                  </h3>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1 rounded-lg hover:bg-zinc-800 transition-colors cursor-pointer"
                    style={{
                      backgroundColor: isWhiteMode ? "#f5f5f5" : "",
                    }}
                  >
                    <X className="h-4 w-4 sm:h-5 sm:w-5" style={{ color: isWhiteMode ? "#000000" : "#ffffff" }} />
                  </button>
                </div>

                <div className="space-y-2">
                  {languages.map((lang, index) => (
                    <motion.button
                      key={lang.code}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => handleLanguageChange(lang.code)}
                      className={`w-full flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 sm:py-3 rounded-lg transition-all cursor-pointer ${
                        language === lang.code
                          ? "bg-[#ee2f57] text-white"
                          : ""
                      }`}
                      style={{
                        backgroundColor: language !== lang.code ? (isWhiteMode ? "#f5f5f5" : "#27272a") : "",
                        color: language !== lang.code ? (isWhiteMode ? "#3f3f46" : "#d4d4d8") : "",
                      }}
                    >
                      <Image
                        src={lang.flag}
                        alt={lang.name}
                        width={20}
                        height={20}
                        className="rounded sm:w-6 sm:h-6"
                      />
                      <span className="font-medium text-sm sm:text-base">{lang.name}</span>
                      {language === lang.code && (
                        <span className="ml-auto text-xs sm:text-sm font-bold">✓</span>
                      )}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
