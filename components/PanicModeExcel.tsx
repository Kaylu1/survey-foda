"use client";

interface PanicModeExcelProps {
  onClose: () => void;
}

export function PanicModeExcel({ onClose }: PanicModeExcelProps) {
  const rows = [
    ["1", "ID_PROCESSO", "STATUS", "RESPONSAVEL", "VALOR_NOMINAL", "VARIACAO_PERC"],
    ["2", "PRC-2026-098", "APROVADO", "Adryan Cigano", "R$ 45.980,00", "+1,2%"],
    ["3", "PRC-2026-099", "PENDENTE", "Killian Pai", "R$ 120.400,00", "-0,5%"],
    ["4", "PRC-2026-100", "REVISADO", "Caio Kaylu", "R$ 87.500,00", "+3,4%"],
    ["5", "PRC-2026-101", "REJEITADO", "Vitorio Morcego", "R$ 12.300,00", "-15,0%"],
    ["6", "TOTAL_GERAL", "EM_AUDITORIA", "Cigano & Cia", "R$ 266.180,00", "+2,1%"],
    ["7", "", "", "", "", ""],
    ["8", "INDICADORES CLAVE", "META_ANUAL", "PROJECAO_Q3", "STATUS_ENTREGA", ""],
    ["9", "NPS Corporativo", "8.5", "8.9", "DENTRO_DA_META", ""],
    ["10", "Eficiência Pós-Serviço", "95%", "92%", "ATENCAO_CRITICA", ""],
  ];

  return (
    <div className="w-screen h-screen bg-white text-zinc-850 font-sans flex flex-col select-none overflow-hidden z-50">
      <div className="bg-emerald-800 text-white px-4 py-2 text-xs font-bold flex items-center justify-between border-b border-emerald-900">
        <div className="flex items-center space-x-4">
          <span className="font-extrabold cursor-pointer" onClick={onClose}>
            Excel - Relatorio_Trimestral_Auditoria.xlsx
          </span>
          <span className="text-emerald-200 font-normal">Página Inicial</span>
          <span className="text-emerald-300 font-normal">Inserir</span>
          <span className="text-emerald-300 font-normal">Layout da Página</span>
          <span className="text-emerald-300 font-normal">Fórmulas</span>
          <span className="text-emerald-300 font-normal">Dados</span>
        </div>
        <div className="text-[10px] text-emerald-200">
          Último salvamento: 5 min atrás
        </div>
      </div>

      <div className="flex-1 overflow-auto bg-zinc-55">
        <table className="w-full text-[11px] border-collapse text-left">
          <thead>
            <tr className="bg-zinc-100 border-b border-zinc-300 text-zinc-500 font-normal text-[10px]">
              <th className="border border-zinc-200 p-1 w-8 text-center bg-zinc-200 font-bold"></th>
              <th className="border border-zinc-200 p-1 bg-zinc-200 font-bold">A</th>
              <th className="border border-zinc-200 p-1 bg-zinc-200 font-bold">B</th>
              <th className="border border-zinc-200 p-1 bg-zinc-200 font-bold">C</th>
              <th className="border border-zinc-200 p-1 bg-zinc-200 font-bold">D</th>
              <th className="border border-zinc-200 p-1 bg-zinc-200 font-bold">E</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rIdx) => (
              <tr key={rIdx} className="hover:bg-zinc-200 border-b border-zinc-200 font-mono">
                <td className="border border-zinc-200 p-1 text-center bg-zinc-100 text-zinc-500 font-bold w-8">{row[0]}</td>
                <td className="border border-zinc-200 p-1 font-bold text-zinc-900">{row[1]}</td>
                <td className="border border-zinc-200 p-1 text-zinc-700">{row[2]}</td>
                <td className="border border-zinc-200 p-1 text-zinc-700">{row[3]}</td>
                <td className="border border-zinc-200 p-1 text-zinc-800 font-bold">{row[4]}</td>
                <td className={`border border-zinc-200 p-1 font-bold ${row[5].startsWith("+") ? "text-emerald-600" : row[5].startsWith("-") ? "text-rose-600" : "text-zinc-500"}`}>{row[5]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-zinc-100 border-t border-zinc-300 px-4 py-1.5 text-[10px] flex items-center justify-between text-zinc-500">
        <div className="flex items-center space-x-3">
          <span className="bg-white border border-zinc-300 px-2 py-0.5 rounded shadow-sm text-emerald-800 font-bold cursor-pointer" onClick={onClose}>
            Plan1
          </span>
          <span className="cursor-pointer">Plan2</span>
          <span className="cursor-pointer">Plan3</span>
        </div>
        <div>
          Pronto • Acessibilidade: Boa • 100% Zoom
        </div>
      </div>
    </div>
  );
}
