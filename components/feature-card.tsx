import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <Card className="border-zinc-800 bg-zinc-950 hover:border-[#ee2f57] transition-all duration-300 hover:shadow-lg">
      <CardHeader>
        <Icon className="w-10 h-10 mb-3 text-[#ee2f57]" />
        <CardTitle className="text-white text-lg font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription className="text-zinc-400 text-sm leading-relaxed">{description}</CardDescription>
      </CardContent>
    </Card>
  );
}
