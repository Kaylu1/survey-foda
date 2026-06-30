"use client";

import Image from "next/image";
import { Star, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { people } from "@/app/data/people";
import { calculateDistribution, getBadges, RankedPerson } from "@/lib/survey";
import { RadarChart } from "./RadarChart";

interface PersonDetailsProps {
  person: RankedPerson;
  onClose: () => void;
  onShowCertificate: () => void;
}

export function PersonDetails({ person, onClose, onShowCertificate }: PersonDetailsProps) {
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-3 sm:p-4">
      <div className="bg-zinc-950 border border-zinc-800 rounded-3xl w-full max-w-xl max-h-[90vh] overflow-y-auto flex flex-col p-5 sm:p-6 relative shadow-2xl animate-fade-in">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-zinc-400 hover:text-zinc-200 transition-colors p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 cursor-pointer"
        >
          <X className="size-4" />
        </button>

        <div className="flex items-center space-x-4 border-b border-zinc-805 pb-5 mb-5 mt-2">
          <div className="relative w-16 h-16 rounded-full overflow-hidden border border-rose-500/30 bg-zinc-900 shadow-md">
            <div className="absolute inset-0 flex items-center justify-center text-zinc-500 text-2xl font-black bg-zinc-900">
              {person.name.charAt(0)}
            </div>
            {person.image && (
              <Image
                src={person.image}
                alt={person.name}
                fill
                sizes="64px"
                className="object-cover z-10"
                onError={(e) => {
                  const target = e.target as HTMLElement;
                  target.style.display = "none";
                }}
              />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline space-x-2">
              <h3 className="text-xl font-black text-zinc-100 truncate">
                {person.name}
              </h3>
              {person.nickname && (
                <span className="text-xs text-zinc-400 italic truncate">
                  &ldquo;{person.nickname}&rdquo;
                </span>
              )}
            </div>
            <p className="text-xs text-rose-455 font-extrabold uppercase tracking-widest mt-0.5">
              {person.rankTitle}
            </p>
            <div className="text-[11px] text-zinc-550 mt-1 flex flex-wrap gap-x-2 gap-y-0.5 items-center">
              <span>{person.superpower}</span>
              {person.averageDuration && (
                <>
                  <span>•</span>
                  <span>
                    ⏱️ Média: {person.averageDuration} min
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="text-right pl-2">
            <div className="text-2xl font-black text-rose-500 flex items-center justify-end space-x-0.5">
              <Star className="size-5 fill-rose-500 text-rose-500" />
              <span>{person.average}</span>
            </div>
            <span className="text-[10px] text-zinc-500 font-bold block mt-0.5">
              {person.totalVotes} {person.totalVotes === 1 ? "voto" : "votos"}
            </span>
          </div>
        </div>

        <div className="space-y-6">
          <RadarChart person={person} />

          <div>
            <h4 className="text-xs font-black text-zinc-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
              🏆 Conquistas da Carreira
            </h4>
            {getBadges(person.votes).length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {getBadges(person.votes).map((badge, idx) => (
                  <div
                    key={idx}
                    title={badge.desc}
                    className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border text-[11px] font-bold ${badge.color} transition-all hover:scale-102`}
                  >
                    <span className="text-sm">{badge.icon}</span>
                    <span>{badge.label}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-zinc-500 italic">
                Nenhuma conquista registrada ainda. Faça um encontro e deixe sua avaliação!
              </p>
            )}
          </div>

          <div>
            <h4 className="text-xs font-black text-zinc-400 uppercase tracking-widest mb-3.5 flex items-center gap-1.5">
              📊 Gráficos de Atributos
            </h4>
            <div className="space-y-4 bg-zinc-950/40 border border-zinc-900 p-4 rounded-2xl">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold text-zinc-300">
                  <span>⚡ Ritmo & Pegada Dominante</span>
                  <span className="text-rose-455 font-bold">
                    {(() => {
                      const dist = calculateDistribution(
                        person.votes || [],
                        "rhythm",
                        [
                          "Normal (Com Carinho & Pegada)",
                          "Turbo Compressor (Britadeira)",
                          "Marcha Lenta (Tranquilo)",
                          "Velozes & Furiosos (Vapt-vupt)",
                        ],
                      );
                      const max = dist.reduce(
                        (m, c) => (c.percent > m.percent ? c : m),
                        { name: "Normal", percent: 0 },
                      );
                      return max.percent > 0 ? max.name.split(" ")[0] : "Equilibrado";
                    })()}
                  </span>
                </div>
                <div className="space-y-1.5">
                  {calculateDistribution(
                    person.votes || [],
                    "rhythm",
                    [
                      "Normal (Com Carinho & Pegada)",
                      "Turbo Compressor (Britadeira)",
                      "Marcha Lenta (Tranquilo)",
                      "Velozes & Furiosos (Vapt-vupt)",
                    ],
                  )
                    .filter((item) => item.count > 0)
                    .map((item, idx) => (
                      <div key={idx} className="space-y-0.5">
                        <div className="flex justify-between text-[10px] text-zinc-500">
                          <span>{item.name}</span>
                          <span>
                            {item.percent}% ({item.count})
                          </span>
                        </div>
                        <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-sexy rounded-full"
                            style={{ width: `${item.percent}%` }}
                          />
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              <div className="space-y-1.5 pt-3 border-t border-zinc-900">
                <div className="flex justify-between text-xs font-bold text-zinc-300">
                  <span>🔊 Nível de Barulho Dominante</span>
                  <span className="text-rose-455 font-bold">
                    {(() => {
                      const dist = calculateDistribution(
                        person.votes || [],
                        "noiseLevel",
                        [
                          "Gemidos Tímidos (Hum, ah...)",
                          "Acordou os Vizinhos",
                          "Chamaram o Síndico / Polícia",
                          "Ninja Silencioso",
                          "Na Medida Certa (Gemidos Perfeitos)",
                        ],
                      );
                      const max = dist.reduce(
                        (m, c) => (c.percent > m.percent ? c : m),
                        { name: "Silencioso", percent: 0 },
                      );
                      return max.percent > 0 ? max.name.split(" ")[0] : "Tímido";
                    })()}
                  </span>
                </div>
                <div className="space-y-1.5">
                  {calculateDistribution(
                    person.votes || [],
                    "noiseLevel",
                    [
                      "Gemidos Tímidos (Hum, ah...)",
                      "Acordou os Vizinhos",
                      "Chamaram o Síndico / Polícia",
                      "Ninja Silencioso",
                      "Na Medida Certa (Gemidos Perfeitos)",
                    ],
                  )
                    .filter((item) => item.count > 0)
                    .map((item, idx) => (
                      <div key={idx} className="space-y-0.5">
                        <div className="flex justify-between text-[10px] text-zinc-500">
                          <span>{item.name}</span>
                          <span>
                            {item.percent}% ({item.count})
                          </span>
                        </div>
                        <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-rose-500 rounded-full"
                            style={{ width: `${item.percent}%` }}
                          />
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              <div className="space-y-1.5 pt-3 border-t border-zinc-900">
                <div className="flex justify-between text-xs font-bold text-zinc-300">
                  <span>🧸 Pós-Coito (Aftercare) Dominante</span>
                  <span className="text-rose-455 font-bold">
                    {(() => {
                      const dist = calculateDistribution(
                        person.votes || [],
                        "aftercare",
                        [
                          "Fez cafuné, hidratou & conversou",
                          "Limpou a bagunça e roncou",
                          "Pediu Uber imediatamente",
                          "Foi embora correndo",
                        ],
                      );
                      const max = dist.reduce(
                        (m, c) => (c.percent > m.percent ? c : m),
                        { name: "Carinhoso", percent: 0 },
                      );
                      return max.percent > 0 ? max.name.split(" ")[0] : "Carinhoso";
                    })()}
                  </span>
                </div>
                <div className="space-y-1.5">
                  {calculateDistribution(
                    person.votes || [],
                    "aftercare",
                    [
                      "Fez cafuné, hidratou & conversou",
                      "Limpou a bagunça e roncou",
                      "Pediu Uber imediatamente",
                      "Foi embora correndo",
                    ],
                  )
                    .filter((item) => item.count > 0)
                    .map((item, idx) => (
                      <div key={idx} className="space-y-0.5">
                        <div className="flex justify-between text-[10px] text-zinc-500">
                          <span>{item.name}</span>
                          <span>
                            {item.percent}% ({item.count})
                          </span>
                        </div>
                        <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-fuchsia-500 rounded-full"
                            style={{ width: `${item.percent}%` }}
                          />
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              {(() => {
                const personInfo = people.find((p) => p.id === person.id);
                const label = personInfo?.hasPecca ? "📐 Média do Tamanho da Peça" : "🍑 Média do Tamanho da Raba";
                const validVotes = person.votes?.filter((v) => v.sizeRating !== undefined && v.sizeRating !== null) || [];
                if (validVotes.length === 0) return null;

                const sum = validVotes.reduce((acc, curr) => acc + Number(curr.sizeRating), 0);
                const avg = Number((sum / validVotes.length).toFixed(1));

                let sizeLabel = "Sem dados";
                if (personInfo?.hasPecca) {
                  if (avg === 10) sizeLabel = "Mutante / Lendário!";
                  else if (avg >= 8) sizeLabel = "Respeitável / De presença!";
                  else if (avg >= 5) sizeLabel = "Humilde, mas honesto.";
                  else if (avg >= 3) sizeLabel = "Faltou fermento.";
                  else sizeLabel = "Sumiu no mato...";
                } else {
                  if (avg === 10) sizeLabel = "Obra de arte!";
                  else if (avg >= 8) sizeLabel = "Gigante (Eclipse)!";
                  else if (avg >= 5) sizeLabel = "Bonita e simpática.";
                  else if (avg >= 3) sizeLabel = "Discreta, porém honesta.";
                  else sizeLabel = "Tábua de passar...";
                }

                return (
                  <div className="space-y-1.5 pt-3 border-t border-zinc-900">
                    <div className="flex justify-between text-xs font-bold text-zinc-300">
                      <span>{label}</span>
                      <span className="text-rose-455 font-bold">
                        {avg}/10 • {sizeLabel}
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-sexy rounded-full"
                        style={{ width: `${avg * 10}%` }}
                      />
                    </div>
                  </div>
                );
              })()}

              <div className="space-y-1.5 pt-3 border-t border-zinc-900">
                <div className="flex justify-between text-xs font-bold text-zinc-300">
                  <span>💄 Preliminares (Aquecimento) Dominante</span>
                  <span className="text-rose-455 font-bold">
                    {(() => {
                      const dist = calculateDistribution(
                        person.votes || [],
                        "foreplay",
                        [
                          "Completa e profissional (Beijos, toques...)",
                          "Ligeira (Só pra aquecer)",
                          "Inexistente (Sem enrolação)",
                        ],
                      );
                      const max = dist.reduce(
                        (m, c) => (c.percent > m.percent ? c : m),
                        { name: "Profissional", percent: 0 },
                      );
                      return max.percent > 0 ? max.name.split(" ")[0] : "Profissional";
                    })()}
                  </span>
                </div>
                <div className="space-y-1.5">
                  {calculateDistribution(
                    person.votes || [],
                    "foreplay",
                    [
                      "Completa e profissional (Beijos, toques...)",
                      "Ligeira (Só pra aquecer)",
                      "Inexistente (Sem enrolação)",
                    ],
                  )
                    .filter((item) => item.count > 0)
                    .map((item, idx) => (
                      <div key={idx} className="space-y-0.5">
                        <div className="flex justify-between text-[10px] text-zinc-550">
                          <span>{item.name}</span>
                          <span>
                            {item.percent}% ({item.count})
                          </span>
                        </div>
                        <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-pink-500 to-rose-500 rounded-full"
                            style={{ width: `${item.percent}%` }}
                          />
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              <div className="space-y-1.5 pt-3 border-t border-zinc-900">
                <div className="flex justify-between text-xs font-bold text-zinc-300">
                  <span>💦 Nível de Suor Dominante</span>
                  <span className="text-rose-455 font-bold">
                    {(() => {
                      const dist = calculateDistribution(
                        person.votes || [],
                        "sweatLevel",
                        [
                          "Seco & Climatizado (Ar no 18°C)",
                          "Sauna Molhada (Escorregadio)",
                          "Parque Aquático (Suor Extremo)",
                        ],
                      );
                      const max = dist.reduce(
                        (m, c) => (c.percent > m.percent ? c : m),
                        { name: "Climatizado", percent: 0 },
                      );
                      return max.percent > 0 ? max.name.split(" ")[0] : "Climatizado";
                    })()}
                  </span>
                </div>
                <div className="space-y-1.5">
                  {calculateDistribution(
                    person.votes || [],
                    "sweatLevel",
                    [
                      "Seco & Climatizado (Ar no 18°C)",
                      "Sauna Molhada (Escorregadio)",
                      "Parque Aquático (Suor Extremo)",
                    ],
                  )
                    .filter((item) => item.count > 0)
                    .map((item, idx) => (
                      <div key={idx} className="space-y-0.5">
                        <div className="flex justify-between text-[10px] text-zinc-555">
                          <span>{item.name}</span>
                          <span>
                            {item.percent}% ({item.count})
                          </span>
                        </div>
                        <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
                            style={{ width: `${item.percent}%` }}
                          />
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-black text-zinc-400 uppercase tracking-widest mb-3.5 flex items-center gap-1.5">
              💬 Mural de Opiniões Anônimas
            </h4>
            <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
              {person.votes &&
              person.votes.filter(
                (v) => v.surprisedPart || v.pleasedPart || v.extraComments,
              ).length > 0 ? (
                person.votes
                  .filter((v) => v.surprisedPart || v.pleasedPart || v.extraComments)
                  .map((v: any, idx: number) => (
                    <div
                      key={idx}
                      className="bg-zinc-900/60 border border-zinc-800 p-3.5 rounded-2xl space-y-2.5 shadow-sm text-xs relative"
                    >
                      <div className="flex justify-between items-center text-[10px] text-zinc-500 font-bold border-b border-zinc-800 pb-1.5">
                        <span className="flex items-center gap-1">
                          <Star className="size-3 fill-rose-500 text-rose-500" /> Nota dada: {v.rating}/10
                        </span>
                        <span>
                          {v.createdAt ? new Date(v.createdAt).toLocaleDateString("pt-BR") : "Semeado"}
                        </span>
                      </div>

                      {v.surprisedPart && (
                        <div>
                          <p className="font-extrabold text-[10px] text-rose-455 mb-0.5">🤯 O que surpreendeu:</p>
                          <p className="text-zinc-300 leading-relaxed italic">&ldquo;{v.surprisedPart}&rdquo;</p>
                        </div>
                      )}

                      {v.pleasedPart && (
                        <div>
                          <p className="font-extrabold text-[10px] text-rose-455 mb-0.5">💖 O que agradou:</p>
                          <p className="text-zinc-300 leading-relaxed italic">&ldquo;{v.pleasedPart}&rdquo;</p>
                        </div>
                      )}

                      {v.extraComments && (
                        <div className="bg-rose-500/5 p-2 rounded-xl border border-rose-500/10">
                          <p className="font-extrabold text-[9px] text-rose-455 mb-0.5 uppercase tracking-wider">💬 Conselho / Mensagem Final:</p>
                          <p className="text-zinc-300 leading-relaxed italic">&ldquo;{v.extraComments}&rdquo;</p>
                        </div>
                      )}

                      <div className="flex flex-wrap gap-x-3 gap-y-1 pt-1.5 border-t border-zinc-800 text-[9px] text-zinc-550 font-bold uppercase tracking-wide">
                        <span>👤 Por: {v.respondentName || "Anônimo(a)"}</span>
                        {v.meetingLocation && <span>📍 Local: {v.meetingLocation}</span>}
                        {v.duration && <span>⏱️ Duração: {v.duration.split(" ")[0]}</span>}
                        {v.sizeRating !== undefined && v.sizeRating !== null && (
                          <span>
                            {(() => {
                              const personInfo = people.find((p) => p.id === person.id);
                              return personInfo?.hasPecca ? "📐 Peça: " : "🍑 Raba: ";
                            })()}
                            {v.sizeRating}/10
                          </span>
                        )}
                      </div>
                    </div>
                  ))
              ) : (
                <div className="text-center py-8 bg-zinc-950/20 border border-zinc-900 rounded-2xl">
                  <p className="text-xs text-zinc-500 italic">Sem comentários registrados para esta pessoa.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-zinc-800 flex flex-col sm:flex-row gap-2.5 justify-center">
          <Button
            onClick={onShowCertificate}
            className="bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-450 text-zinc-950 font-black px-6 py-2 rounded-xl text-xs h-10 shadow-md shadow-amber-500/15 cursor-pointer flex items-center justify-center gap-1.5 border-none"
          >
            📜 Gerar Certificado de Ouro
          </Button>
          <Button
            onClick={onClose}
            variant="outline"
            className="border-zinc-800 hover:bg-zinc-800 text-zinc-300 font-bold px-6 py-2 rounded-xl text-xs h-10 cursor-pointer bg-zinc-900/60"
          >
            Voltar ao Ranking
          </Button>
        </div>
      </div>
    </div>
  );
}
