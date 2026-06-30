"use client";

import { useState } from "react";
import { Smile } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { pickupLines, excuses } from "@/lib/survey";

export function PickupExcuseGenerator() {
  const [activePickupLine, setActivePickupLine] = useState("Selecione 'Gerar' para começar o charme...");
  const [activeExcuse, setActiveExcuse] = useState("Selecione 'Gerar' para planejar sua fuga estratégica...");

  const generatePickupLine = () => {
    const idx = Math.floor(Math.random() * pickupLines.length);
    setActivePickupLine(pickupLines[idx]);
  };

  const generateExcuse = () => {
    const idx = Math.floor(Math.random() * excuses.length);
    setActiveExcuse(excuses[idx]);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto mt-10 bg-zinc-900/30 border-zinc-850 rounded-3xl p-5 sm:p-6 backdrop-blur-lg ring-0 shadow-2xl">
      <h3 className="text-sm font-black text-rose-500 uppercase tracking-widest mb-4 flex items-center gap-1.5 justify-center sm:justify-start select-none">
        <Smile className="size-4" /> Central de Utilidades de Cigano & Cia
      </h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-zinc-950/40 border border-zinc-900 p-4 rounded-2xl flex flex-col justify-between space-y-3">
          <div>
            <h4 className="text-xs font-extrabold text-zinc-300">🔥 Cantadas Infalíveis</h4>
            <p className="text-[10px] text-zinc-500 mt-0.5">Frases de efeito para usar com o(a) parceiro(a)</p>
            <div className="bg-rose-500/5 border border-rose-500/10 p-3 rounded-xl text-xs text-rose-400 font-bold italic text-center mt-3 min-h-[48px] flex items-center justify-center">
              &ldquo;{activePickupLine}&rdquo;
            </div>
          </div>
          <Button 
            onClick={generatePickupLine}
            className="w-full bg-zinc-900 hover:bg-zinc-800 text-[10px] font-black h-8 rounded-lg cursor-pointer text-zinc-300 border border-zinc-800"
          >
            Gerar Nova Cantada
          </Button>
        </div>

        <div className="bg-zinc-950/40 border border-zinc-900 p-4 rounded-2xl flex flex-col justify-between space-y-3">
          <div>
            <h4 className="text-xs font-extrabold text-zinc-300">🏃‍♂️ Fuga do Aftercare</h4>
            <p className="text-[10px] text-zinc-500 mt-0.5">Como ir embora rápido sem parecer insensível</p>
            <div className="bg-zinc-900 border border-zinc-850/80 p-3 rounded-xl text-xs text-zinc-400 font-bold italic text-center mt-3 min-h-[48px] flex items-center justify-center">
              &ldquo;{activeExcuse}&rdquo;
            </div>
          </div>
          <Button 
            onClick={generateExcuse}
            className="w-full bg-zinc-900 hover:bg-zinc-800 text-[10px] font-black h-8 rounded-lg cursor-pointer text-zinc-300 border border-zinc-800"
          >
            Gerar Desculpa Esfarrapada
          </Button>
        </div>
      </div>
    </Card>
  );
}
