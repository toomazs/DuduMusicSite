"use client";

import { useEffect, useState } from "react";

export function DiscordPlayerSkeleton() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 0.5));
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none overflow-hidden">
      <div className="w-full max-w-2xl px-4">
        {/* Discord Message Container */}
        <div className="bg-zinc-900/50 rounded-lg p-4 border border-zinc-800/50">
          {/* Bot Header */}
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-[#ee2f57]/20 animate-pulse" />
            <div className="flex-1">
              <div className="h-4 w-32 bg-zinc-700/50 rounded animate-pulse mb-2" />
              <div className="h-3 w-24 bg-zinc-700/30 rounded animate-pulse" />
            </div>
          </div>

          {/* Now Playing Card */}
          <div className="bg-zinc-800/30 rounded p-3 mb-3">
            <div className="flex gap-3">
              {/* Thumbnail */}
              <div className="w-20 h-20 bg-zinc-700/50 rounded animate-pulse flex-shrink-0" />

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="h-4 w-3/4 bg-zinc-700/50 rounded mb-2 animate-pulse" />
                <div className="h-3 w-1/2 bg-zinc-700/30 rounded mb-3 animate-pulse" />

                {/* Progress Bar */}
                <div className="w-full bg-zinc-700/30 rounded-full h-1 overflow-hidden">
                  <div
                    className="h-full bg-[#ee2f57]/50 transition-all duration-100"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                {/* Time */}
                <div className="flex justify-between mt-1">
                  <div className="h-2 w-12 bg-zinc-700/30 rounded animate-pulse" />
                  <div className="h-2 w-12 bg-zinc-700/30 rounded animate-pulse" />
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex justify-center gap-4">
            <div className="w-8 h-8 rounded-full bg-zinc-700/30 animate-pulse" />
            <div className="w-8 h-8 rounded-full bg-zinc-700/30 animate-pulse" />
            <div className="w-10 h-10 rounded-full bg-[#ee2f57]/20 animate-pulse" />
            <div className="w-8 h-8 rounded-full bg-zinc-700/30 animate-pulse" />
            <div className="w-8 h-8 rounded-full bg-zinc-700/30 animate-pulse" />
          </div>

          {/* Queue Preview */}
          <div className="mt-4 space-y-2">
            <div className="flex items-center gap-2 p-2 bg-zinc-800/20 rounded">
              <div className="w-2 h-2 bg-zinc-700/30 rounded-full animate-pulse" />
              <div className="h-3 w-1/2 bg-zinc-700/30 rounded animate-pulse" />
            </div>
            <div className="flex items-center gap-2 p-2 bg-zinc-800/20 rounded">
              <div className="w-2 h-2 bg-zinc-700/30 rounded-full animate-pulse" />
              <div className="h-3 w-2/3 bg-zinc-700/30 rounded animate-pulse" />
            </div>
            <div className="flex items-center gap-2 p-2 bg-zinc-800/20 rounded">
              <div className="w-2 h-2 bg-zinc-700/30 rounded-full animate-pulse" />
              <div className="h-3 w-1/3 bg-zinc-700/30 rounded animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
