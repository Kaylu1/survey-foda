"use client";

import { Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RankedPerson } from "@/lib/survey";

interface GoldCertificateProps {
  person: RankedPerson;
  onClose: () => void;
}

export function GoldCertificate({ person, onClose }: GoldCertificateProps) {
  return (
    <div id="certificate-print-portal" className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-3 sm:p-4">
      <div id="print-certificate" className="relative w-full max-w-lg bg-zinc-950 border-4 border-amber-500/50 rounded-3xl p-6 sm:p-8 shadow-[0_0_40px_rgba(245,158,11,0.25)] flex flex-col items-center text-center overflow-hidden animate-scale-in">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-amber-600 via-yellow-400 to-amber-600" />
        <div className="absolute -top-10 -left-10 w-24 h-24 bg-amber-500/10 rounded-full blur-xl animate-pulse-slow" />
        <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-amber-500/10 rounded-full blur-xl animate-pulse-slow" />

        <div className="relative w-16 h-16 bg-gradient-to-b from-amber-400 to-amber-600 rounded-full flex items-center justify-center shadow-lg border border-yellow-300 mb-4 z-10">
          <Crown className="size-8 text-zinc-950 fill-zinc-950/20" />
          <div className="absolute -bottom-2 w-4 h-6 bg-amber-600 rotate-12 -z-10 rounded-sm" />
          <div className="absolute -bottom-2 w-4 h-6 bg-amber-600 -rotate-12 -z-10 rounded-sm" />
        </div>

        <h2 className="text-xl font-black text-amber-400 tracking-widest uppercase select-none font-mono">
          Certificado de Qualidade
        </h2>
        <p className="text-[10px] text-zinc-400 uppercase tracking-widest font-extrabold border-b border-zinc-900 pb-2 w-full max-w-xs mx-auto">
          Auditoria de Transas Cigano & Cia
        </p>

        <p className="mt-6 text-xs text-zinc-400 leading-relaxed max-w-sm">
          Certificamos solenemente que o(a) colaborador(a) de elite
        </p>
        <h3 className="mt-2 text-2xl font-black text-white tracking-tight leading-none">
          {person.name}
        </h3>
        {person.nickname && (
          <p className="text-xs text-zinc-500 italic mt-1">
            &ldquo;{person.nickname}&rdquo;
          </p>
        )}
        <p className="mt-4 text-xs text-zinc-400 leading-relaxed max-w-sm">
          foi submetido(a) a múltiplos testes rigorosos de auditoria física por parceiros, alcançando níveis excepcionais de satisfação no pós-coito.
        </p>

        <div className="w-full bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4 my-6 grid grid-cols-2 gap-3 text-left">
          <div>
            <span className="text-[9px] text-zinc-500 block uppercase font-bold tracking-wider">⭐ Média Geral:</span>
            <span className="text-xl font-black text-amber-400 flex items-baseline gap-0.5 mt-0.5">
              {person.average} <span className="text-xs text-zinc-550 font-bold">/ 10</span>
            </span>
          </div>
          <div>
            <span className="text-[9px] text-zinc-500 block uppercase font-bold tracking-wider">🔥 Rank Oficial:</span>
            <span className="text-xs font-extrabold text-white block mt-1 truncate">
              {person.rankTitle.replace(/🌶️|🔥|✨|🚗|💤/g, "").trim()}
            </span>
          </div>
          <div className="border-t border-zinc-800 pt-2 col-span-2">
            <span className="text-[9px] text-zinc-500 block uppercase font-bold tracking-wider">🔮 Superpoder Dominante:</span>
            <span className="text-xs font-bold text-rose-455 block mt-0.5">
              {person.superpower}
            </span>
          </div>
          {person.averageDuration && (
            <div className="border-t border-zinc-800 pt-2 col-span-2 flex justify-between items-center">
              <span className="text-[9px] text-zinc-500 uppercase font-bold tracking-wider">⏱️ Resistência Média:</span>
              <span className="text-xs font-extrabold text-white">
                {person.averageDuration} minutos
              </span>
            </div>
          )}
        </div>

        <div className="w-full flex justify-between items-end px-4 mt-2 mb-4 text-left">
          <div className="flex flex-col items-center">
            <div className="w-28 border-b border-zinc-800 text-[10px] text-zinc-500 italic text-center pb-0.5 font-sans">
              Adryan Cigano
            </div>
            <span className="text-[8px] text-zinc-650 uppercase font-bold tracking-widest mt-1">Auditor Chefe</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-28 border-b border-zinc-800 text-[10px] text-zinc-550 italic text-center pb-0.5 font-sans">
              O Síndico do Prédio
            </div>
            <span className="text-[8px] text-zinc-655 uppercase font-bold tracking-widest mt-1">Testemunha Auditiva</span>
          </div>
        </div>

        <div className="text-[8px] text-zinc-600 font-mono tracking-wider mb-6">
          CÓD-VALIDAÇÃO-ZUEIRA: {person.id.toUpperCase()}-{Math.floor(person.average * 1000)}-{new Date().getFullYear()}
        </div>

        <div className="flex w-full space-x-2.5 z-10">
          <Button
            onClick={() => window.print()}
            className="flex-1 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-450 text-zinc-950 font-extrabold h-11 rounded-xl text-xs shadow-lg shadow-amber-500/10 cursor-pointer border-none"
          >
            Imprimir / PDF
          </Button>
          <Button
            onClick={onClose}
            variant="outline"
            className="flex-1 border-zinc-800 text-zinc-400 hover:text-zinc-200 h-11 rounded-xl text-xs cursor-pointer bg-zinc-900"
          >
            Fechar Certificado
          </Button>
        </div>
      </div>
    </div>
  );
}
