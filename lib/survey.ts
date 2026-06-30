import { Person } from "../app/data/people";

export interface RankedPerson {
  id: string;
  name: string;
  nickname?: string;
  image?: string;
  average: number;
  totalVotes: number;
  rankTitle: string;
  superpower?: string;
  averageDuration?: number | null;
  votes?: any[];
}

export const getBadges = (votes: any[] | undefined) => {
  const badges: { icon: string; label: string; desc: string; color: string }[] = [];
  if (!votes || votes.length === 0) return badges;

  const total = votes.length;
  let countCafune = 0;
  let countSirene = 0;
  let countBritadeira = 0;
  let countOrgasmo = 0;
  let countLigeirinho = 0;
  let countMaratona = 0;
  let countMonge = 0;
  let countNinja = 0;
  let countPreliminares = 0;
  let countFregues = 0;
  let countTamanhoLendario = 0;
  let countNpsPerfeito = 0;

  votes.forEach((v: any) => {
    if (v.aftercare === "Fez cafuné, hidratou & conversou") countCafune++;
    if (v.noiseLevel === "Acordou os Vizinhos" || v.noiseLevel === "Chamaram o Síndico / Polícia") countSirene++;
    if (v.rhythm === "Turbo Compressor (Britadeira)") countBritadeira++;
    if (v.climax === "Convulsão / Gozou tremendo") countOrgasmo++;
    if (v.duration === "Express (Vapt-vupt / <10 min)") countLigeirinho++;
    if (v.duration === "Maratona Olímpica (>1h)") countMaratona++;
    if (v.again === "Nunca mais, prefiro virar monge.") countMonge++;
    if (v.noiseLevel === "Ninja Silencioso") countNinja++;
    if (v.foreplay === "Completa e profissional (Beijos, toques...)") countPreliminares++;
    if (v.firstTime === "Não, freguês(a) veterano(a)") countFregues++;
    if (Number(v.sizeRating) === 10) countTamanhoLendario++;
    if (Number(v.nps) === 10) countNpsPerfeito++;
  });

  if (countCafune / total >= 0.5) {
    badges.push({
      icon: "🧸",
      label: "Mestre do Cafuné",
      desc: "Mais de 50% dos parceiros receberam cafuné, água e carinho pós-coito.",
      color: "border-rose-500/30 bg-rose-500/10 text-rose-400",
    });
  }
  if (countSirene >= 1) {
    badges.push({
      icon: "🔊",
      label: "Sirene Humana",
      desc: "Acordou vizinhos ou fez o síndico bater na porta com barulho extremo.",
      color: "border-amber-500/30 bg-amber-500/10 text-amber-400",
    });
  }
  if (countBritadeira >= 1) {
    badges.push({
      icon: "⚡",
      label: "Britadeira Humana",
      desc: "Conhecido pelo ritmo turbo compressor de alta rotação.",
      color: "border-cyan-500/30 bg-cyan-500/10 text-cyan-400",
    });
  }
  if (countOrgasmo >= 1) {
    badges.push({
      icon: "🎯",
      label: "Orgástico Extremo",
      desc: "Deixou os parceiros tendo espasmos e tremendo feito gelatina.",
      color: "border-purple-500/30 bg-purple-500/10 text-purple-400",
    });
  }
  if (countLigeirinho >= 1) {
    badges.push({
      icon: "💨",
      label: "Ligeirinho",
      desc: "Especialista em resoluções rápidas (vapt-vupt / <10 min).",
      color: "border-yellow-500/30 bg-yellow-500/10 text-yellow-400",
    });
  }
  if (countMaratona >= 1) {
    badges.push({
      icon: "🏃‍♂️",
      label: "Maratonista",
      desc: "Fôlego invejável de mais de uma hora de duração constante.",
      color: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    });
  }
  if (countMonge > 0) {
    badges.push({
      icon: "⛪",
      label: "Manda pro Convento",
      desc: "Pelo menos um parceiro preferiu a vida monástica após o encontro.",
      color: "border-zinc-500/30 bg-zinc-500/10 text-zinc-400",
    });
  }
  if (countNinja >= 1) {
    badges.push({
      icon: "🥷",
      label: "Ninja Silencioso",
      desc: "Conseguiu manter o silêncio absoluto em pelo menos um encontro (modo ninja).",
      color: "border-zinc-500/30 bg-zinc-900/40 text-zinc-300",
    });
  }
  if (countPreliminares >= 1) {
    badges.push({
      icon: "💄",
      label: "Preliminares de Ouro",
      desc: "Proporcionou preliminares profissionais e completas sem nenhuma pressa.",
      color: "border-pink-500/30 bg-pink-500/10 text-pink-400",
    });
  }
  if (countFregues >= 1) {
    badges.push({
      icon: "🌟",
      label: "Freguesia de Ouro",
      desc: "Possui parceiros recorrentes que voltaram para mais de um encontro.",
      color: "border-yellow-500/30 bg-yellow-500/10 text-yellow-400",
    });
  }
  if (countTamanhoLendario >= 1) {
    badges.push({
      icon: "📐",
      label: "Proporções Bíblicas",
      desc: "Recebeu a nota máxima de tamanho (peça ou raba) por algum parceiro.",
      color: "border-orange-500/30 bg-orange-500/10 text-orange-400",
    });
  }
  if (countNpsPerfeito >= 1) {
    badges.push({
      icon: "📈",
      label: "Qualidade Recomendada",
      desc: "Obteve a pontuação máxima de indicação (NPS 10), recomendação garantida.",
      color: "border-teal-500/30 bg-teal-500/10 text-teal-400",
    });
  }

  return badges;
};

export const calculateDistribution = (votes: any[], field: string, options: string[]) => {
  if (!votes || votes.length === 0) {
    return options.map((opt) => ({ name: opt, percent: 0, count: 0 }));
  }
  const counts: { [key: string]: number } = {};
  options.forEach((opt) => (counts[opt] = 0));
  let validVotesCount = 0;
  votes.forEach((v) => {
    const val = v[field];
    if (val !== undefined && val !== null) {
      counts[val] = (counts[val] || 0) + 1;
      validVotesCount++;
    }
  });
  return options.map((opt) => {
    const count = counts[opt] || 0;
    const percent = validVotesCount > 0 ? Math.round((count / validVotesCount) * 100) : 0;
    return { name: opt, percent, count };
  });
};

export const getRadarScores = (rank: RankedPerson) => {
  const defaultScores: { [key: string]: { rhythm: number; noise: number; climax: number; aftercare: number; size: number } } = {
    cigano: { rhythm: 8, noise: 7, climax: 9, aftercare: 7, size: 8 },
    kil: { rhythm: 7, noise: 5, climax: 8, aftercare: 9, size: 7 },
    kaylu: { rhythm: 9, noise: 8, climax: 7, aftercare: 5, size: 8 },
    vitorio: { rhythm: 7, noise: 9, climax: 8, aftercare: 8, size: 7 },
    raba_queen: { rhythm: 8, noise: 6, climax: 9, aftercare: 8, size: 9 },
  };

  const scores = defaultScores[rank.id] || { rhythm: 7, noise: 6, climax: 7, aftercare: 7, size: 7 };
  if (!rank.votes || rank.votes.length === 0) return scores;

  const total = rank.votes.length;
  let sumRhythm = 0;
  let sumNoise = 0;
  let sumClimax = 0;
  let sumAftercare = 0;
  let sumSize = 0;
  let sizeCount = 0;

  rank.votes.forEach((v: any) => {
    if (v.rhythm === "Turbo Compressor (Britadeira)") sumRhythm += 10;
    else if (v.rhythm === "Normal (Com Carinho & Pegada)") sumRhythm += 8;
    else if (v.rhythm === "Velozes & Furiosos (Vapt-vupt)") sumRhythm += 6;
    else sumRhythm += 5;

    if (v.noiseLevel === "Acordou os Vizinhos" || v.noiseLevel === "Chamaram o Síndico / Polícia") sumNoise += 10;
    else if (v.noiseLevel === "Na Medida Certa (Gemidos Perfeitos)") sumNoise += 8;
    else if (v.noiseLevel === "Gemidos Tímidos (Hum, ah...)") sumNoise += 6;
    else sumNoise += 3;

    if (v.climax === "Convulsão / Gozou tremendo") sumClimax += 10;
    else if (v.climax === "Concluído com Sucesso!") sumClimax += 9;
    else if (v.climax === "Parcial (Quase lá...)") sumClimax += 6;
    else sumClimax += 2;

    if (v.aftercare === "Fez cafuné, hidratou & conversou") sumAftercare += 10;
    else if (v.aftercare === "Limpou a bagunça e roncou") sumAftercare += 6;
    else if (v.aftercare === "Pediu Uber imediatamente") sumAftercare += 3;
    else sumAftercare += 1;

    if (v.sizeRating !== undefined && v.sizeRating !== null) {
      sumSize += Number(v.sizeRating);
      sizeCount++;
    }
  });

  return {
    rhythm: Number((sumRhythm / total).toFixed(1)),
    noise: Number((sumNoise / total).toFixed(1)),
    climax: Number((sumClimax / total).toFixed(1)),
    aftercare: Number((sumAftercare / total).toFixed(1)),
    size: sizeCount > 0 ? Number((sumSize / sizeCount).toFixed(1)) : scores.size,
  };
};

export const getRatingFeedback = (val: number) => {
  if (val === 10) return "🔥 LENDÁRIO! Fez chover na cama!";
  if (val >= 8) return "😎 Altíssimo nível. Quero de novo amanhã!";
  if (val >= 6) return "😐 Justo. Fez o básico com dedicação.";
  if (val >= 4) return "🥴 Fraco. Faltou sintonia e um pouco de ginga.";
  return "💀 Trágico. Era melhor ter ido assistir um filme...";
};

export const getNpsFeedback = (val: number) => {
  if (val <= 2) return "❌ Deus me livre, não indico nem pro meu pior inimigo...";
  if (val <= 4) return "⚠️ Só se o(a) amigo(a) estiver muito na seca e no desespero.";
  if (val <= 6) return "📝 Indico com uma lista de observações e avisos em anexo.";
  if (val <= 8) return "👍 Um serviço sólido. Vale a recomendação de boca em boca.";
  return "🔥 Recomendaria no grupo da família! Compartilhar é viver.";
};

export const rhythmOptions = [
  { title: "🐢 Marcha Lenta", desc: "No ritmo da tranquilidade", val: "Marcha Lenta (Tranquilo)" },
  { title: "🏃 Equilibrado", desc: "Carinho misturado com pegada", val: "Normal (Com Carinho & Pegada)" },
  { title: "⚡ Turbo Compressor", desc: "Estilo britadeira industrial", val: "Turbo Compressor (Britadeira)" },
  { title: "💨 Ligeirinho", desc: "Velozes e furiosos / Vapt-vupt", val: "Velozes & Furiosos (Vapt-vupt)" },
];

export const noiseOptions = [
  { title: "🥷 Modo Ninja", desc: "Silêncio absoluto / Só respiração", val: "Ninja Silencioso" },
  { title: "🤫 Tímido", desc: "Gemidos baixinhos e discretos", val: "Gemidos Tímidos (Hum, ah...)" },
  { title: "🎵 Na Medida Certa", desc: "Gemidos gostosos, volume perfeito", val: "Na Medida Certa (Gemidos Perfeitos)" },
  { title: "🗣️ Escandaloso", desc: "Vizinhos acharam que era briga", val: "Acordou os Vizinhos" },
  { title: "🚨 Alerta Geral", desc: "Chamaram a polícia ou o síndico", val: "Chamaram o Síndico / Polícia" },
];

export const climaxOptions = [
  { title: "🎉 Sucesso Geral", desc: "Concluído e satisfeito(s)", val: "Concluído com Sucesso!" },
  { title: "⏳ Quase Lá...", desc: "Parcialmente finalizado", val: "Parcial (Quase lá...)" },
  { title: "😴 Bateu o Sono", desc: "Dormiu no meio da foda", val: "Dormiu no meio da foda" },
  { title: "🌀 Explosão", desc: "Gozou tremendo feito gelatina", val: "Convulsão / Gozou tremendo" },
];

export const aftercareOptions = [
  { title: "🧸 Cafuné & Papo", desc: "Carinho, água e conversinha boa", val: "Fez cafuné, hidratou & conversou" },
  { title: "💤 Capotou", desc: "Limpou a bagunça e dormiu roncando", val: "Limpou a bagunça e roncou" },
  { title: "🚗 Tchau e Benção", desc: "Pediu o Uber antes de secar o suor", val: "Pediu Uber imediatamente" },
  { title: "🏃‍♂️ Fuga do Século", desc: "Se vestiu correndo e sumiu", val: "Foi embora correndo" },
];

export const durationOptions = [
  { title: "⚡ Express", desc: "Vapt-vupt / <10 min", val: "Express (Vapt-vupt / <10 min)" },
  { title: "⏱️ Regulamentar", desc: "10 a 30 min", val: "Tempo Regulamentar (10 a 30 min)" },
  { title: "⚽ Prorrogação", desc: "30 a 60 min", val: "Com Prorrogação (30 a 60 min)" },
  { title: "🏆 Maratona", desc: "Mais de 1h", val: "Maratona Olímpica (>1h)" },
];

export const foreplayOptions = [
  { title: "💄 Profissional", desc: "Beijos, massagem, toques e sem pressa", val: "Completa e profissional (Beijos, toques...)" },
  { title: "⚡ Express", desc: "Só pra lubrificar e aquecer os motores", val: "Ligeira (Só pra aquecer)" },
  { title: "Inexistente", desc: "Sem preliminares, direto ao ponto", val: "Inexistente (Sem enrolação)" },
];

export const sweatOptions = [
  { title: "❄️ Climatizado", desc: "Frio e seco, ar no talo (18°C)", val: "Seco & Climatizado (Ar no 18°C)" },
  { title: "🧖 Sauna Molhada", desc: "Calor e deslizamento estilo sabonete", val: "Sauna Molhada (Escorregadio)" },
  { title: "🌊 Parque Aquático", desc: "Suor de crossfit, alagamento total", val: "Parque Aquático (Suor Extremo)" },
];

export const pickupLines = [
  "Você não é o Cigano, mas me deixou de queixo caído no primeiro minuto.",
  "Gata, você não é o Cigano, mas leu meu futuro e viu a gente juntos na cama.",
  "Me chama de Cigano do Amor e vem fazer sua previsão do tempo debaixo dos meus lençóis.",
  "Gata, você não é o Cigano, mas me hipnotizou com essa pegada e me levou direto pro topo do ranking.",
  "Você não é o Cigano, mas sinto que nosso encontro merece 10 estrelas com direito a confete corporativo.",
  "Gata, você não é o Killian, mas sinto que seria o pai de todos os meus filhos.",
  "Com um ritmo equilibrado desse, você só pode ter aprendido com o mestre Killian.",
  "Gata, me chama de Killian e vem ser a mãe/pai da minha dinastia de filhos.",
  "Gata, você não é o Killian, mas o seu aftercare é tão reconfortante que parecia colo de pai.",
  "Me chama de Killian e vem ver o que é um serviço de elite com cafuné, água e hidratação total.",
  "Você não é o Caio, mas o seu ritmo acelerou meu compressor interno.",
  "Gata, nosso encontro foi tão rápido e intenso que parecia o compressor do Caio no turbo.",
  "Quer ser meu Caio? Prometo que hoje a gente bate o recorde do compressor no regulamentar.",
  "Gata, você não é o Caio, mas ativou meu modo compressor turbo de alta rotação.",
  "Me chama de compressor do Caio e vem sentir a potência da verdadeira britadeira humana.",
  "Você não é o Vitorio, mas eu adoraria passar a noite acordado igual a um morceguinho com você.",
  "Vem cá, Morceguinho, hoje a gente dorme de ponta-cabeça e só acorda depois do aftercare.",
  "Gata, você não é o Vitorio, mas sugou toda a minha energia e me deixou de pernas para o ar.",
  "Você não é o Vitorio, mas fez tanto barulho hoje que os vizinhos acharam que tinha morcego no forro.",
  "Me chama de Vitorio e vem passar a noite em claro pendurado(a) no meu pescoço."
];

export const excuses = [
  "Putz, esqueci meu gato cozinhando no forno! Preciso ir voando!",
  "Cara, meu Uber acabou de buzinar aqui embaixo, se eu demorar 1 minuto ele cancela a corrida.",
  "Nossa, lembrei que tenho que acordar às 4:30 da manhã pra ajudar minha avó a limpar o celular.",
  "Esqueci que hoje é meu dia de limpar a gaiola do ornitorrinco da minha irmã.",
  "Preciso ir correndo, acabei de lembrar que deixei a torneira da pia da cozinha ligada no máximo!",
  "Tenho uma reunião internacional com investidores de cripto na Estônia às 5h da manhã.",
  "Meu celular tá descarregando e só tenho o carregador oficial na minha tomada secreta em casa.",
  "Nossa, acabei de lembrar que tenho que estudar pra prova de Cálculo 1 amanhã às 7h!",
  "Putz! Lembrei que preciso alimentar a capivara do meu condomínio, se eu não for ela morde o síndico!",
  "Minha mãe me ligou dizendo que o arroz tá queimando e a panela de pressão tá apitando, preciso ir urgente!",
  "Caramba, esqueci que hoje é a final do campeonato mundial de bocha do meu avô e eu sou o técnico!",
  "Ih, o alarme da minha casa disparou no celular, deve ser meu cachorro tentando ligar a TV de novo, tenho que correr."
];
