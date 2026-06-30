import { NextResponse } from "next/server";
import { people } from "../../data/people";
import { sql } from "../../../lib/db";

export const dynamic = "force-dynamic";

// Notas base iniciais para a brincadeira ter dados assim que carregar!
const initialStats: { [key: string]: { sum: number; count: number } } = {};

const durationToMinutes: { [key: string]: number } = {
  "Express (Vapt-vupt / <10 min)": 5,
  "Tempo Regulamentar (10 a 30 min)": 20,
  "Com Prorrogação (30 a 60 min)": 45,
  "Maratona Olímpica (>1h)": 90,
};

export async function GET() {
  try {
    // Tabela hash para consolidar notas reais
    const dynamicStats: { [key: string]: { sum: number; count: number } } = {};
    const personRatings: { [key: string]: any[] } = {};
    people.forEach(p => personRatings[p.id] = []);

    try {
      // Cria a tabela caso não exista (autobootstrap)
      await sql`
        CREATE TABLE IF NOT EXISTS ratings (
          id SERIAL PRIMARY KEY,
          person_id VARCHAR(50) NOT NULL,
          rating INTEGER NOT NULL,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
        );
      `;

      // Migrações dinâmicas de colunas para suportar tags e novas perguntas
      await sql`ALTER TABLE ratings ADD COLUMN IF NOT EXISTS nps INTEGER;`;
      await sql`ALTER TABLE ratings ADD COLUMN IF NOT EXISTS duration VARCHAR(100);`;
      await sql`ALTER TABLE ratings ADD COLUMN IF NOT EXISTS rhythm VARCHAR(100);`;
      await sql`ALTER TABLE ratings ADD COLUMN IF NOT EXISTS noise_level VARCHAR(100);`;
      await sql`ALTER TABLE ratings ADD COLUMN IF NOT EXISTS climax VARCHAR(100);`;
      await sql`ALTER TABLE ratings ADD COLUMN IF NOT EXISTS aftercare VARCHAR(100);`;
      await sql`ALTER TABLE ratings ADD COLUMN IF NOT EXISTS surprised_part TEXT;`;
      await sql`ALTER TABLE ratings ADD COLUMN IF NOT EXISTS pleased_part TEXT;`;
      await sql`ALTER TABLE ratings ADD COLUMN IF NOT EXISTS respondent_name VARCHAR(100);`;
      await sql`ALTER TABLE ratings ADD COLUMN IF NOT EXISTS meeting_location VARCHAR(100);`;
      await sql`ALTER TABLE ratings ADD COLUMN IF NOT EXISTS extra_comments TEXT;`;
      await sql`ALTER TABLE ratings ADD COLUMN IF NOT EXISTS size_rating INTEGER;`;
      await sql`ALTER TABLE ratings ADD COLUMN IF NOT EXISTS foreplay VARCHAR(100);`;
      await sql`ALTER TABLE ratings ADD COLUMN IF NOT EXISTS sweat_level VARCHAR(100);`;

      // Busca todos os votos do banco com todos os atributos
      const ratings = await sql`
        SELECT 
          person_id as "personId", rating, rhythm, noise_level as "noiseLevel", 
          climax, aftercare, duration, surprised_part as "surprisedPart", 
          pleased_part as "pleasedPart", respondent_name as "respondentName", 
          meeting_location as "meetingLocation", extra_comments as "extraComments",
          created_at as "createdAt", size_rating as "sizeRating",
          foreplay, sweat_level as "sweatLevel"
        FROM ratings
      `;
      
      if (Array.isArray(ratings)) {
        ratings.forEach((item: any) => {
          const personId = item.personId;
          if (personId && personRatings[personId]) {
            personRatings[personId].push(item);
          }
        });
      }
    } catch (dbError) {
      console.error("Erro ao ler notas do banco de dados:", dbError);
    }

    // Calcula as estatísticas mescladas (Base + Dinâmicas)
    const rankingData = people.map((person) => {
        const list = personRatings[person.id] || [];
        const totalCount = list.length;
        const totalSum = list.reduce((acc, curr) => acc + Number(curr.rating), 0);
        const average = totalCount > 0 ? Number((totalSum / totalCount).toFixed(2)) : 0;

        // Calcular Superpoder Dominante
        let superpower = "✨ Novato(a) Promissor(a)";

        if (totalCount > 0) {
          // Contadores de atributos
          const counts: { [key: string]: number } = {
            cafune: 0,
            sirene: 0,
            britadeira: 0,
            orgasmo: 0,
            padrao: 0
          };

          list.forEach((r: any) => {
            if (r.aftercare === "Fez cafuné, hidratou & conversou") counts.cafune += 1;
            if (r.noiseLevel === "Acordou os Vizinhos" || r.noiseLevel === "Chamaram o Síndico / Polícia") counts.sirene += 1;
            if (r.rhythm === "Turbo Compressor (Britadeira)") counts.britadeira += 1;
            if (r.climax === "Convulsão / Gozou tremendo") counts.orgasmo += 1;
            if (r.rhythm === "Normal (Com Carinho & Pegada)") counts.padrao += 1;
          });

          // Encontra o atributo dominante
          let maxAttr = "none";
          let maxVal = 0;
          Object.keys(counts).forEach(key => {
            if (counts[key] > maxVal) {
              maxVal = counts[key];
              maxAttr = key;
            }
          });

          if (maxVal > 0) {
            if (maxAttr === "cafune") superpower = "🧸 Mestre do Cafuné";
            else if (maxAttr === "sirene") superpower = "🔊 Sirene Humana";
            else if (maxAttr === "britadeira") superpower = "⚡ Britadeira Humana";
            else if (maxAttr === "orgasmo") superpower = "🎯 Orgástico(a) Extremo(a)";
            else if (maxAttr === "padrao") superpower = "🥰 Amante Equilibrado(a)";
          } else {
            if (average >= 9.0) superpower = "🏆 Performance de Elite";
            else superpower = "🚗 Básico Bem Feito";
          }
        }

        // Calcular Duração Média
        let totalDurationMinutes = 0;
        let durationCount = 0;

        list.forEach((r: any) => {
          if (r.duration && durationToMinutes[r.duration] !== undefined) {
            totalDurationMinutes += durationToMinutes[r.duration];
            durationCount += 1;
          }
        });

        const averageDuration = durationCount > 0 
          ? Math.round(totalDurationMinutes / durationCount) 
          : null;

        // Classificações engraçadas com base na nota média
        let rankTitle = "Esforçado(a)";
        if (average >= 9.5) rankTitle = "🌶️ Mestre Supremo da Cama";
        else if (average >= 9.0) rankTitle = "🔥 Amante de Elite";
        else if (average >= 8.0) rankTitle = "✨ Profissional Habilitado";
        else if (average >= 6.0) rankTitle = "🚗 Faz o Básico da Cama";
        else rankTitle = "💤 Dorme no Meio da Foda";

        return {
          id: person.id,
          name: person.name,
          nickname: person.nickname,
          image: person.image,
          average,
          totalVotes: totalCount,
          rankTitle,
          superpower,
          averageDuration,
          votes: list, // Retorna os votos originais para exibir no modal de detalhes
        };
      });

    // Ordena do maior para o menor por média (e desempata pelo número de votos)
    rankingData.sort((a, b) => {
      if (b.average !== a.average) {
        return b.average - a.average;
      }
      return b.totalVotes - a.totalVotes;
    });

    return NextResponse.json({ success: true, ranking: rankingData });
  } catch (error: any) {
    console.error("Erro no endpoint de ranking:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Erro no ranking" },
      { status: 500 }
    );
  }
}
