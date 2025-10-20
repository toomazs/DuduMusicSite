"use client";

import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useState, useRef, useEffect } from "react";

interface CommandCardProps {
  command: string;
  description: string;
}

export function CommandCard({ command, description }: CommandCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Remove o "/" do nome do comando para o nome do arquivo
  const videoName = command.replace("/", "");

  useEffect(() => {
    if (isOpen && videoRef.current) {
      const video = videoRef.current;

      // Pequeno delay para garantir que o DOM foi renderizado
      setTimeout(() => {
        video.play().catch(err => console.log('Erro ao tocar:', err));
      }, 300);

      return () => {
        // Para o vídeo ao fechar
        video.pause();
        video.currentTime = 0;
      };
    }
  }, [isOpen]);

  return (
    <>
      <Card
        className="border-zinc-800 bg-zinc-950 hover:border-[#ee2f57]/50 transition-all duration-300 hover:shadow-lg cursor-pointer"
        onClick={() => setIsOpen(true)}
      >
        <CardHeader className="pb-2 sm:pb-3">
          <code className="text-[#ee2f57] font-mono font-semibold text-sm sm:text-base">{command}</code>
        </CardHeader>
        <CardContent>
          <CardDescription className="text-zinc-400 text-xs sm:text-sm leading-relaxed">{description}</CardDescription>
        </CardContent>
      </Card>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-5xl bg-zinc-950 border-zinc-800">
          <DialogHeader>
            <DialogTitle className="text-2xl">
              <code className="text-[#ee2f57] font-mono">{command}</code>
            </DialogTitle>
            <DialogDescription className="text-zinc-400">
              {description}
            </DialogDescription>
          </DialogHeader>

          <div className="relative mt-4">
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-zinc-900/50 rounded-lg z-10">
                <div className="text-zinc-400">Carregando vídeo...</div>
              </div>
            )}
            <video
              ref={videoRef}
              className="w-full h-auto rounded-lg border border-zinc-800"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src={`/${videoName}.mp4`} type="video/mp4" />
              Seu navegador não suporta vídeos.
            </video>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
