"use client";

import { people } from "@/app/data/people";
import { getRadarScores, RankedPerson } from "@/lib/survey";

interface RadarChartProps {
  person: RankedPerson;
}

export function RadarChart({ person }: RadarChartProps) {
  const scores = getRadarScores(person);
  const angles = [
    -Math.PI / 2,
    -Math.PI / 2 + (2 * Math.PI / 5),
    -Math.PI / 2 + (4 * Math.PI / 5),
    -Math.PI / 2 + (6 * Math.PI / 5),
    -Math.PI / 2 + (8 * Math.PI / 5),
  ];

  const getPoint = (score: number, angle: number) => {
    const r = (score / 10) * 60;
    const x = 100 + r * Math.cos(angle);
    const y = 100 + r * Math.sin(angle);
    return `${x},${y}`;
  };

  const ptRitmo = getPoint(scores.rhythm, angles[0]);
  const ptBarulho = getPoint(scores.noise, angles[1]);
  const ptClimax = getPoint(scores.climax, angles[2]);
  const ptAftercare = getPoint(scores.aftercare, angles[3]);
  const ptTamanho = getPoint(scores.size, angles[4]);
  const polygonPoints = `${ptRitmo} ${ptBarulho} ${ptClimax} ${ptAftercare} ${ptTamanho}`;

  return (
    <div className="bg-zinc-950/40 border border-zinc-900 rounded-2xl p-4 flex flex-col md:flex-row items-center gap-4">
      <div className="relative w-44 h-44 flex-shrink-0">
        <svg viewBox="0 0 200 200" className="w-full h-full select-none">
          <circle cx="100" cy="100" r="60" className="fill-none stroke-zinc-800/80 stroke-[0.75]" />
          <circle cx="100" cy="100" r="45" className="fill-none stroke-zinc-900 stroke-[0.75] stroke-dasharray-[2,2]" />
          <circle cx="100" cy="100" r="30" className="fill-none stroke-zinc-900 stroke-[0.75] stroke-dasharray-[2,2]" />
          <circle cx="100" cy="100" r="15" className="fill-none stroke-zinc-900/60 stroke-[0.75]" />

          {angles.map((angle, idx) => {
            const x = 100 + 60 * Math.cos(angle);
            const y = 100 + 60 * Math.sin(angle);
            return (
              <line key={idx} x1="100" y1="100" x2={x} y2={y} className="stroke-zinc-800/60 stroke-[0.75]" />
            );
          })}

          <polygon points={polygonPoints} className="fill-rose-500/20 stroke-rose-500 stroke-[1.5]" />

          {[ptRitmo, ptBarulho, ptClimax, ptAftercare, ptTamanho].map((pt, idx) => {
            const coords = pt.split(",");
            return (
              <circle key={idx} cx={coords[0]} cy={coords[1]} r="2.5" className="fill-rose-455 stroke-zinc-950 stroke-[0.75]" />
            );
          })}

          <text x="100" y="25" textAnchor="middle" className="fill-zinc-400 text-[8px] font-black uppercase tracking-wider font-mono">⚡ RIT</text>
          <text x="172" y="88" textAnchor="start" className="fill-zinc-400 text-[8px] font-black uppercase tracking-wider font-mono">🔊 BAR</text>
          <text x="145" y="177" textAnchor="middle" className="fill-zinc-400 text-[8px] font-black uppercase tracking-wider font-mono">🎯 CLI</text>
          <text x="55" y="177" textAnchor="middle" className="fill-zinc-400 text-[8px] font-black uppercase tracking-wider font-mono">🧸 AFT</text>
          <text x="28" y="88" textAnchor="end" className="fill-zinc-400 text-[8px] font-black uppercase tracking-wider font-mono">📐 TAM</text>
        </svg>
      </div>

      <div className="flex-1 w-full grid grid-cols-2 gap-x-4 gap-y-2 text-left">
        <div className="col-span-2 text-[10px] font-black text-rose-500 uppercase tracking-widest mb-1 select-none">
          🔮 Atributos de Combate
        </div>
        
        <div className="flex items-center justify-between text-xs border-b border-zinc-900 pb-1">
          <span className="text-zinc-400">⚡ Ritmo:</span>
          <span className="font-mono font-bold text-zinc-100">{scores.rhythm}/10</span>
        </div>
        
        <div className="flex items-center justify-between text-xs border-b border-zinc-900 pb-1">
          <span className="text-zinc-400">🔊 Barulho:</span>
          <span className="font-mono font-bold text-zinc-100">{scores.noise}/10</span>
        </div>
        
        <div className="flex items-center justify-between text-xs border-b border-zinc-900 pb-1">
          <span className="text-zinc-400">🎯 Clímax:</span>
          <span className="font-mono font-bold text-zinc-100">{scores.climax}/10</span>
        </div>
        
        <div className="flex items-center justify-between text-xs border-b border-zinc-900 pb-1">
          <span className="text-zinc-400">🧸 Aftercare:</span>
          <span className="font-mono font-bold text-zinc-100">{scores.aftercare}/10</span>
        </div>

        <div className="flex items-center justify-between text-xs border-b border-zinc-900 pb-1 col-span-2">
          <span className="text-zinc-400">
            {(() => {
              const personInfo = people.find((p) => p.id === person.id);
              return personInfo?.hasPecca ? "📐 Peça (Tamanho):" : "🍑 Raba (Tamanho):";
            })()}
          </span>
          <span className="font-mono font-bold text-zinc-100">{scores.size}/10</span>
        </div>
      </div>
    </div>
  );
}
