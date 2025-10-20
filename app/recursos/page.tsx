import { Navbar } from "@/components/navbar";
import { FeatureCard } from "@/components/feature-card";
import {
  Music,
  ListMusic,
  Repeat,
  Globe,
  Headphones,
  Volume2,
} from "lucide-react";

export default function RecursosPage() {
  const features = [
    {
      icon: Music,
      title: "Playback Completo",
      description: "Controle total de reprodução com play, pause, skip e muito mais"
    },
    {
      icon: ListMusic,
      title: "Gerenciamento de Fila",
      description: "Organize suas músicas com queue, shuffle, jump e switch"
    },
    {
      icon: Repeat,
      title: "Modos de Loop",
      description: "Repita uma música ou a fila inteira"
    },
    {
      icon: Globe,
      title: "Multi-idioma",
      description: "Português, Inglês e Espanhol"
    },
    {
      icon: Headphones,
      title: "Múltiplas Fontes",
      description: "YouTube, Spotify, Deezer e SoundCloud"
    },
    {
      icon: Volume2,
      title: "Controle de Volume",
      description: "Ajuste de 0% a 150%"
    }
  ];

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-black text-white pt-24 pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Recursos
          </h1>
          <p className="text-center text-zinc-400 mb-12 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Descubra todas as funcionalidades do DuduMusic
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="animate-fade-in"
                style={{ animationDelay: `${0.3 + (index * 0.1)}s` }}
              >
                <FeatureCard
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                />
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
