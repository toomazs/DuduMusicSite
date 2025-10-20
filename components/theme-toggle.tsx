"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const [isWhiteMode, setIsWhiteMode] = useState(false);

  useEffect(() => {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "white") {
      setIsWhiteMode(true);
      document.documentElement.classList.add("white-mode");
    }
  }, []);

  const toggleTheme = () => {
    setIsWhiteMode(!isWhiteMode);

    if (!isWhiteMode) {
      document.documentElement.classList.add("white-mode");
      localStorage.setItem("theme", "white");
    } else {
      document.documentElement.classList.remove("white-mode");
      localStorage.setItem("theme", "dark");
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 p-3 sm:p-4 rounded-full bg-zinc-800 hover:bg-zinc-700 text-white transition-all duration-300 shadow-lg hover:scale-110 cursor-pointer"
      style={{
        backgroundColor: isWhiteMode ? "#e4e4e7" : "",
        color: isWhiteMode ? "#000000" : "",
      }}
      aria-label="Toggle theme"
    >
      {isWhiteMode ? (
        <Moon className="h-5 w-5 sm:h-6 sm:w-6" />
      ) : (
        <Sun className="h-5 w-5 sm:h-6 sm:w-6" />
      )}
    </button>
  );
}
