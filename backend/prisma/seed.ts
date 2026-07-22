import { PrismaClient, Objective, Level, Weekday } from "@prisma/client";

const prisma = new PrismaClient();

const MUSCLE_GROUPS = [
  "Peito",
  "Costas",
  "Ombros",
  "Bíceps",
  "Tríceps",
  "Quadríceps",
  "Posterior de coxa",
  "Glúteos",
  "Panturrilha",
  "Abdômen",
  "Antebraço",
] as const;

function slugify(name: string) {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

async function seedMuscleGroups() {
  const groups: Record<string, string> = {};
  for (const name of MUSCLE_GROUPS) {
    const group = await prisma.muscleGroup.upsert({
      where: { name },
      update: {},
      create: { name, slug: slugify(name) },
    });
    groups[name] = group.id;
  }
  return groups;
}

// Exercícios base — cobre os principais grupos musculares para permitir
// montar os treinos prontos abaixo. Fica fácil de estender o catálogo
// adicionando novas entradas nesta lista.
function buildExercises(g: Record<string, string>) {
  return [
    {
      name: "Supino reto com barra",
      description: "Exercício composto para desenvolvimento do peitoral.",
      howTo:
        "Deite no banco, pegada um pouco mais aberta que os ombros, desça a barra até o peito controladamente e empurre até estender os braços.",
      primaryMuscleGroupId: g["Peito"],
      secondary: [g["Tríceps"], g["Ombros"]],
    },
    {
      name: "Supino inclinado com halteres",
      description: "Foca na porção superior do peitoral.",
      howTo: "Banco inclinado 30-45°, desça os halteres ao lado do peito e empurre para cima sem travar o cotovelo.",
      primaryMuscleGroupId: g["Peito"],
      secondary: [g["Ombros"], g["Tríceps"]],
    },
    {
      name: "Crucifixo reto",
      description: "Isolador de peitoral, ótimo para amplitude de movimento.",
      howTo: "Halteres estendidos acima do peito, desça em arco com leve flexão de cotovelo e retorne contraindo o peitoral.",
      primaryMuscleGroupId: g["Peito"],
      secondary: [],
    },
    {
      name: "Puxada frontal (pulley)",
      description: "Exercício composto para largura das costas.",
      howTo: "Puxe a barra até a altura do queixo/peito, cotovelos apontando para baixo, controle a volta.",
      primaryMuscleGroupId: g["Costas"],
      secondary: [g["Bíceps"]],
    },
    {
      name: "Remada curvada com barra",
      description: "Trabalha espessura das costas.",
      howTo: "Tronco inclinado à frente, puxe a barra em direção ao abdômen mantendo a coluna neutra.",
      primaryMuscleGroupId: g["Costas"],
      secondary: [g["Bíceps"], g["Ombros"]],
    },
    {
      name: "Remada baixa (cabo)",
      description: "Puxada horizontal para espessura das costas.",
      howTo: "Sentado, puxe o cabo em direção ao abdômen mantendo as costas retas e escápulas ativas.",
      primaryMuscleGroupId: g["Costas"],
      secondary: [g["Bíceps"]],
    },
    {
      name: "Desenvolvimento com halteres",
      description: "Exercício composto para ombros.",
      howTo: "Sentado ou em pé, empurre os halteres acima da cabeça até quase estender os cotovelos.",
      primaryMuscleGroupId: g["Ombros"],
      secondary: [g["Tríceps"]],
    },
    {
      name: "Elevação lateral",
      description: "Isolador para a porção medial do deltoide.",
      howTo: "Halteres ao lado do corpo, eleve lateralmente até a altura dos ombros, sem balançar o tronco.",
      primaryMuscleGroupId: g["Ombros"],
      secondary: [],
    },
    {
      name: "Rosca direta com barra",
      description: "Exercício básico para bíceps.",
      howTo: "Cotovelos fixos ao lado do corpo, flexione levando a barra até a altura do peito.",
      primaryMuscleGroupId: g["Bíceps"],
      secondary: [g["Antebraço"]],
    },
    {
      name: "Rosca alternada com halteres",
      description: "Trabalha bíceps unilateralmente.",
      howTo: "Flexione um braço por vez, girando o punho (supinando) ao final do movimento.",
      primaryMuscleGroupId: g["Bíceps"],
      secondary: [g["Antebraço"]],
    },
    {
      name: "Tríceps testa",
      description: "Isolador de tríceps com barra ou halteres.",
      howTo: "Deitado, cotovelos fixos apontando para cima, flexione descendo o peso em direção à testa e estenda.",
      primaryMuscleGroupId: g["Tríceps"],
      secondary: [],
    },
    {
      name: "Tríceps corda (pulley)",
      description: "Isolador de tríceps no cabo.",
      howTo: "Cotovelos fixos ao lado do corpo, estenda os braços afastando as pontas da corda ao final do movimento.",
      primaryMuscleGroupId: g["Tríceps"],
      secondary: [],
    },
    {
      name: "Agachamento livre",
      description: "Exercício composto fundamental para pernas.",
      howTo: "Pés na largura dos ombros, desça flexionando quadril e joelhos mantendo a coluna neutra, até coxas paralelas ao chão.",
      primaryMuscleGroupId: g["Quadríceps"],
      secondary: [g["Glúteos"], g["Posterior de coxa"]],
    },
    {
      name: "Leg press 45°",
      description: "Exercício composto para quadríceps e glúteos com apoio.",
      howTo: "Pés na plataforma na largura dos ombros, desça controlado até 90° de joelho e empurre sem travar.",
      primaryMuscleGroupId: g["Quadríceps"],
      secondary: [g["Glúteos"]],
    },
    {
      name: "Cadeira extensora",
      description: "Isolador de quadríceps.",
      howTo: "Sentado, estenda os joelhos contraindo o quadríceps no topo do movimento.",
      primaryMuscleGroupId: g["Quadríceps"],
      secondary: [],
    },
    {
      name: "Mesa flexora",
      description: "Isolador de posterior de coxa.",
      howTo: "Deitado de bruços, flexione os joelhos trazendo o calcanhar em direção ao glúteo.",
      primaryMuscleGroupId: g["Posterior de coxa"],
      secondary: [],
    },
    {
      name: "Levantamento terra romeno",
      description: "Composto para posterior de coxa e glúteos.",
      howTo: "Barra próxima ao corpo, desça flexionando o quadril com leve flexão de joelho, mantendo a coluna neutra.",
      primaryMuscleGroupId: g["Posterior de coxa"],
      secondary: [g["Glúteos"], g["Costas"]],
    },
    {
      name: "Elevação pélvica (hip thrust)",
      description: "Exercício composto focado em glúteos.",
      howTo: "Costas apoiadas no banco, empurre o quadril para cima contraindo os glúteos no topo.",
      primaryMuscleGroupId: g["Glúteos"],
      secondary: [g["Posterior de coxa"]],
    },
    {
      name: "Panturrilha em pé",
      description: "Isolador de panturrilha.",
      howTo: "Em pé na plataforma, eleve os calcanhares o máximo possível e desça controlado até alongar.",
      primaryMuscleGroupId: g["Panturrilha"],
      secondary: [],
    },
    {
      name: "Abdominal supra",
      description: "Exercício básico de abdômen.",
      howTo: "Deitado, joelhos flexionados, eleve o tronco contraindo o abdômen sem puxar o pescoço.",
      primaryMuscleGroupId: g["Abdômen"],
      secondary: [],
    },
    {
      name: "Prancha isométrica",
      description: "Exercício isométrico para o core.",
      howTo: "Apoio em antebraços e pontas dos pés, mantenha o corpo alinhado sem deixar o quadril cair.",
      primaryMuscleGroupId: g["Abdômen"],
      secondary: [],
    },
    {
      name: "Rosca de punho",
      description: "Isolador de antebraço.",
      howTo: "Antebraços apoiados, flexione os punhos segurando a barra ou halteres, movimento curto e controlado.",
      primaryMuscleGroupId: g["Antebraço"],
      secondary: [],
    },

    // ------------------------------------------------------------------
    // Catálogo estendido — nomes e agrupamentos musculares levantados a
    // partir de bases de exercícios de academia de domínio público
    // (ex: free-exercise-db), com nome/descrição/execução redigidos em
    // português por nós. Cobre variações comuns de cada grupo muscular
    // para dar mais opções ao montar fichas de treino.
    // ------------------------------------------------------------------

    // --- Peito ---------------------------------------------------------
    {
      name: "Supino declinado com barra",
      description: "Foca na porção inferior do peitoral.",
      howTo: "Banco declinado, desça a barra até a parte inferior do peito e empurre até estender os braços.",
      primaryMuscleGroupId: g["Peito"],
      secondary: [g["Tríceps"]],
    },
    {
      name: "Supino reto com halteres",
      description: "Variação do supino com maior amplitude de movimento.",
      howTo: "Deitado no banco reto, halteres alinhados ao peito, empurre para cima até quase travar o cotovelo.",
      primaryMuscleGroupId: g["Peito"],
      secondary: [g["Tríceps"], g["Ombros"]],
    },
    {
      name: "Crossover no cabo",
      description: "Isolador de peitoral usando polias cruzadas.",
      howTo: "Cabos altos, incline levemente o tronco à frente e traga as mãos ao centro do corpo em movimento de arco.",
      primaryMuscleGroupId: g["Peito"],
      secondary: [],
    },
    {
      name: "Flexão de braço",
      description: "Exercício com peso corporal para peito, ombros e tríceps.",
      howTo: "Mãos na largura dos ombros, desça o corpo em linha reta até quase tocar o chão e empurre de volta.",
      primaryMuscleGroupId: g["Peito"],
      secondary: [g["Tríceps"], g["Ombros"], g["Abdômen"]],
    },
    {
      name: "Voador (peck deck)",
      description: "Isolador de peitoral na máquina.",
      howTo: "Sentado, braços apoiados nas almofadas, aproxime os braços à frente do peito contraindo o peitoral.",
      primaryMuscleGroupId: g["Peito"],
      secondary: [],
    },
    {
      name: "Supino na máquina",
      description: "Supino guiado, indicado para iniciantes ganharem confiança no movimento.",
      howTo: "Sentado, empurre as alavancas à frente até quase estender os cotovelos, controlando a volta.",
      primaryMuscleGroupId: g["Peito"],
      secondary: [g["Tríceps"], g["Ombros"]],
    },
    {
      name: "Crucifixo inclinado com halteres",
      description: "Isolador para a porção superior do peitoral.",
      howTo: "Banco inclinado, halteres estendidos acima do peito, desça em arco e retorne contraindo o peitoral.",
      primaryMuscleGroupId: g["Peito"],
      secondary: [],
    },
    {
      name: "Paralelas (mergulho para peito)",
      description: "Exercício composto com peso corporal, ênfase no peitoral inferior.",
      howTo: "Apoiado nas barras paralelas, incline o tronco à frente e desça até sentir alongamento no peito, depois empurre para cima.",
      primaryMuscleGroupId: g["Peito"],
      secondary: [g["Tríceps"], g["Ombros"]],
    },

    // --- Costas ----------------------------------------------------------
    {
      name: "Barra fixa (pull-up)",
      description: "Exercício composto com peso corporal para largura das costas.",
      howTo: "Pegada pronada afastada, puxe o corpo até o queixo passar a barra e desça controlado.",
      primaryMuscleGroupId: g["Costas"],
      secondary: [g["Bíceps"], g["Antebraço"]],
    },
    {
      name: "Puxada com triângulo",
      description: "Puxada frontal com pegada neutra, ênfase na parte inferior do latíssimo.",
      howTo: "Segure o triângulo, puxe em direção ao peito mantendo os cotovelos próximos ao corpo.",
      primaryMuscleGroupId: g["Costas"],
      secondary: [g["Bíceps"]],
    },
    {
      name: "Remada unilateral com halter",
      description: "Remada com um braço de cada vez, apoiado no banco.",
      howTo: "Joelho e mão de apoio no banco, puxe o halter em direção ao quadril mantendo a coluna neutra.",
      primaryMuscleGroupId: g["Costas"],
      secondary: [g["Bíceps"]],
    },
    {
      name: "Remada cavalinho (T-bar)",
      description: "Remada composta para espessura das costas.",
      howTo: "Tronco inclinado à frente, puxe a barra em direção ao abdômen mantendo os cotovelos próximos ao tronco.",
      primaryMuscleGroupId: g["Costas"],
      secondary: [g["Bíceps"]],
    },
    {
      name: "Levantamento terra",
      description: "Exercício composto fundamental que trabalha toda a cadeia posterior.",
      howTo: "Barra próxima às canelas, quadril para trás, suba estendendo quadril e joelhos simultaneamente mantendo a coluna neutra.",
      primaryMuscleGroupId: g["Costas"],
      secondary: [g["Posterior de coxa"], g["Glúteos"], g["Antebraço"]],
    },
    {
      name: "Hiperextensão lombar",
      description: "Fortalece a lombar e os glúteos.",
      howTo: "Quadril apoiado no banco romano, desça o tronco controlado e suba até alinhar com as pernas, sem hiperestender.",
      primaryMuscleGroupId: g["Costas"],
      secondary: [g["Glúteos"], g["Posterior de coxa"]],
    },
    {
      name: "Encolhimento de ombros com barra",
      description: "Isolador de trapézio.",
      howTo: "Barra à frente do corpo, eleve os ombros em direção às orelhas e desça controlado, sem rodar os ombros.",
      primaryMuscleGroupId: g["Costas"],
      secondary: [],
    },
    {
      name: "Puxada aberta (pegada pronada)",
      description: "Puxada frontal com pegada aberta, ênfase na largura das costas.",
      howTo: "Pegada mais aberta que os ombros, puxe a barra até a parte superior do peito e controle a volta.",
      primaryMuscleGroupId: g["Costas"],
      secondary: [g["Bíceps"]],
    },

    // --- Ombros ----------------------------------------------------------
    {
      name: "Desenvolvimento militar com barra",
      description: "Exercício composto clássico para ombros.",
      howTo: "Em pé ou sentado, empurre a barra do peito até acima da cabeça sem hiperestender a lombar.",
      primaryMuscleGroupId: g["Ombros"],
      secondary: [g["Tríceps"]],
    },
    {
      name: "Elevação frontal",
      description: "Isolador para a porção anterior do deltoide.",
      howTo: "Halteres à frente das coxas, eleve os braços à frente até a altura dos ombros, sem balançar o corpo.",
      primaryMuscleGroupId: g["Ombros"],
      secondary: [],
    },
    {
      name: "Crucifixo invertido",
      description: "Isolador para a porção posterior do deltoide.",
      howTo: "Tronco inclinado à frente, eleve os halteres lateralmente contraindo a parte posterior do ombro.",
      primaryMuscleGroupId: g["Ombros"],
      secondary: [g["Costas"]],
    },
    {
      name: "Remada alta",
      description: "Exercício composto para ombros e trapézio.",
      howTo: "Barra à frente do corpo, puxe verticalmente até a altura do peito levando os cotovelos para cima.",
      primaryMuscleGroupId: g["Ombros"],
      secondary: [g["Costas"]],
    },
    {
      name: "Desenvolvimento Arnold",
      description: "Variação do desenvolvimento com rotação do punho, recruta todo o deltoide.",
      howTo: "Inicie com halteres à frente do rosto, palmas voltadas para você, gire e empurre para cima estendendo os braços.",
      primaryMuscleGroupId: g["Ombros"],
      secondary: [g["Tríceps"]],
    },
    {
      name: "Elevação lateral no cabo",
      description: "Variação da elevação lateral com tensão constante.",
      howTo: "Cabo baixo ao lado do corpo, eleve o braço lateralmente até a altura do ombro, controle a descida.",
      primaryMuscleGroupId: g["Ombros"],
      secondary: [],
    },
    {
      name: "Face pull",
      description: "Fortalece deltoide posterior e rotadores externos, importante para saúde do ombro.",
      howTo: "Corda na polia alta, puxe em direção ao rosto separando as mãos e levando os cotovelos para trás.",
      primaryMuscleGroupId: g["Ombros"],
      secondary: [g["Costas"]],
    },

    // --- Bíceps ------------------------------------------------------
    {
      name: "Rosca Scott",
      description: "Isolador de bíceps no banco Scott, elimina o balanço do corpo.",
      howTo: "Braços apoiados no banco inclinado, flexione até quase a altura do ombro e desça controlado.",
      primaryMuscleGroupId: g["Bíceps"],
      secondary: [],
    },
    {
      name: "Rosca martelo",
      description: "Variação da rosca com pegada neutra, recruta também o antebraço.",
      howTo: "Halteres com pegada neutra (palmas voltadas uma para outra), flexione mantendo o punho fixo.",
      primaryMuscleGroupId: g["Bíceps"],
      secondary: [g["Antebraço"]],
    },
    {
      name: "Rosca concentrada",
      description: "Isolador de bíceps com foco no pico do músculo.",
      howTo: "Sentado, cotovelo apoiado na coxa, flexione o braço contraindo o bíceps no topo do movimento.",
      primaryMuscleGroupId: g["Bíceps"],
      secondary: [],
    },
    {
      name: "Rosca no cabo",
      description: "Variação da rosca direta com tensão constante da polia.",
      howTo: "Barra presa ao cabo baixo, cotovelos fixos, flexione até a altura do peito.",
      primaryMuscleGroupId: g["Bíceps"],
      secondary: [],
    },
    {
      name: "Rosca inversa",
      description: "Variação da rosca com pegada pronada, ênfase em antebraço e bíceps.",
      howTo: "Pegada pronada (palmas para baixo) na barra, flexione mantendo os cotovelos fixos ao corpo.",
      primaryMuscleGroupId: g["Bíceps"],
      secondary: [g["Antebraço"]],
    },

    // --- Tríceps -----------------------------------------------------
    {
      name: "Tríceps francês",
      description: "Isolador de tríceps com halteres ou barra acima da cabeça.",
      howTo: "Em pé ou sentado, peso atrás da cabeça, estenda os braços mantendo os cotovelos próximos à cabeça.",
      primaryMuscleGroupId: g["Tríceps"],
      secondary: [],
    },
    {
      name: "Mergulho no banco",
      description: "Exercício de tríceps com peso corporal, usando dois bancos ou um banco e o chão.",
      howTo: "Mãos apoiadas no banco atrás do corpo, desça flexionando os cotovelos e empurre de volta.",
      primaryMuscleGroupId: g["Tríceps"],
      secondary: [g["Ombros"]],
    },
    {
      name: "Supino fechado",
      description: "Variação do supino com pegada fechada, ênfase no tríceps.",
      howTo: "Pegada na largura dos ombros ou menor, desça a barra ao peito mantendo os cotovelos próximos ao corpo.",
      primaryMuscleGroupId: g["Tríceps"],
      secondary: [g["Peito"], g["Ombros"]],
    },
    {
      name: "Tríceps coice",
      description: "Isolador de tríceps com halter, tronco inclinado à frente.",
      howTo: "Cotovelo fixo próximo ao corpo, estenda o antebraço para trás contraindo o tríceps.",
      primaryMuscleGroupId: g["Tríceps"],
      secondary: [],
    },
    {
      name: "Paralelas (mergulho para tríceps)",
      description: "Exercício composto de peso corporal, tronco mais na vertical para focar tríceps.",
      howTo: "Apoiado nas barras paralelas, mantenha o tronco ereto e desça flexionando os cotovelos, sem inclinar muito à frente.",
      primaryMuscleGroupId: g["Tríceps"],
      secondary: [g["Ombros"]],
    },

    // --- Quadríceps ----------------------------------------------------
    {
      name: "Agachamento hack",
      description: "Agachamento guiado na máquina hack, ênfase em quadríceps.",
      howTo: "Costas e ombros apoiados na máquina, desça flexionando os joelhos até 90° e empurre de volta.",
      primaryMuscleGroupId: g["Quadríceps"],
      secondary: [g["Glúteos"]],
    },
    {
      name: "Agachamento búlgaro",
      description: "Agachamento unilateral com pé de trás elevado.",
      howTo: "Pé de trás apoiado num banco, desça o corpo flexionando o joelho da frente até 90°.",
      primaryMuscleGroupId: g["Quadríceps"],
      secondary: [g["Glúteos"], g["Posterior de coxa"]],
    },
    {
      name: "Avanço (afundo)",
      description: "Exercício unilateral para pernas com halteres ou barra.",
      howTo: "Dê um passo à frente e desça o joelho de trás em direção ao chão, mantendo o tronco ereto.",
      primaryMuscleGroupId: g["Quadríceps"],
      secondary: [g["Glúteos"], g["Posterior de coxa"]],
    },
    {
      name: "Agachamento frontal",
      description: "Variação do agachamento com a barra apoiada à frente dos ombros.",
      howTo: "Barra apoiada nos deltoides anteriores, cotovelos altos, desça mantendo o tronco o mais vertical possível.",
      primaryMuscleGroupId: g["Quadríceps"],
      secondary: [g["Glúteos"], g["Abdômen"]],
    },
    {
      name: "Agachamento no smith",
      description: "Agachamento guiado na máquina smith, boa opção para iniciantes.",
      howTo: "Pés um pouco à frente do corpo, desça controlado até 90° de joelho e empurre de volta.",
      primaryMuscleGroupId: g["Quadríceps"],
      secondary: [g["Glúteos"]],
    },
    {
      name: "Passada com halteres",
      description: "Variação do avanço, caminhando com halteres nas mãos.",
      howTo: "Dê passos alternados à frente, descendo o joelho de trás a cada passada, mantendo o tronco ereto.",
      primaryMuscleGroupId: g["Quadríceps"],
      secondary: [g["Glúteos"], g["Posterior de coxa"]],
    },

    // --- Posterior de coxa ---------------------------------------------
    {
      name: "Stiff com halteres",
      description: "Variação do levantamento terra romeno com halteres.",
      howTo: "Joelhos levemente flexionados, desça os halteres à frente das pernas mantendo a coluna neutra.",
      primaryMuscleGroupId: g["Posterior de coxa"],
      secondary: [g["Glúteos"], g["Costas"]],
    },
    {
      name: "Flexora em pé",
      description: "Isolador de posterior de coxa, unilateral, em pé na máquina.",
      howTo: "Em pé, flexione o joelho trazendo o calcanhar em direção ao glúteo, controle a volta.",
      primaryMuscleGroupId: g["Posterior de coxa"],
      secondary: [],
    },
    {
      name: "Bom dia",
      description: "Exercício composto para posterior de coxa e lombar.",
      howTo: "Barra apoiada nas costas, incline o tronco à frente flexionando o quadril, mantendo os joelhos levemente flexionados.",
      primaryMuscleGroupId: g["Posterior de coxa"],
      secondary: [g["Glúteos"], g["Costas"]],
    },
    {
      name: "Cadeira flexora sentado",
      description: "Isolador de posterior de coxa, sentado na máquina.",
      howTo: "Sentado, flexione os joelhos puxando a almofada para baixo, controle a volta.",
      primaryMuscleGroupId: g["Posterior de coxa"],
      secondary: [],
    },

    // --- Glúteos ---------------------------------------------------------
    {
      name: "Abdução de quadril na máquina",
      description: "Isolador de glúteo médio.",
      howTo: "Sentado na máquina, empurre as pernas para fora contra a resistência, controle a volta.",
      primaryMuscleGroupId: g["Glúteos"],
      secondary: [],
    },
    {
      name: "Coice no cabo",
      description: "Isolador de glúteo unilateral com cabo no tornozelo.",
      howTo: "Em pé, tornozelo preso ao cabo, estenda a perna para trás contraindo o glúteo.",
      primaryMuscleGroupId: g["Glúteos"],
      secondary: [g["Posterior de coxa"]],
    },
    {
      name: "Agachamento sumô",
      description: "Variação do agachamento com pernas mais afastadas, ênfase em glúteos e adutores.",
      howTo: "Pés bem afastados e apontados para fora, desça mantendo o tronco ereto e joelhos alinhados aos pés.",
      primaryMuscleGroupId: g["Glúteos"],
      secondary: [g["Quadríceps"]],
    },
    {
      name: "Ponte de glúteo",
      description: "Exercício com peso corporal, base para o hip thrust.",
      howTo: "Deitado, joelhos flexionados, eleve o quadril contraindo os glúteos no topo e desça controlado.",
      primaryMuscleGroupId: g["Glúteos"],
      secondary: [g["Posterior de coxa"]],
    },
    {
      name: "Cadeira adutora",
      description: "Isolador da parte interna da coxa.",
      howTo: "Sentado na máquina, aproxime as pernas contra a resistência e retorne controlado.",
      primaryMuscleGroupId: g["Glúteos"],
      secondary: [],
    },

    // --- Panturrilha -----------------------------------------------------
    {
      name: "Panturrilha sentado",
      description: "Isolador de panturrilha com ênfase no sóleo.",
      howTo: "Sentado, joelhos sob a almofada, eleve os calcanhares o máximo possível e desça controlado.",
      primaryMuscleGroupId: g["Panturrilha"],
      secondary: [],
    },
    {
      name: "Panturrilha no leg press",
      description: "Isolador de panturrilha usando a plataforma do leg press.",
      howTo: "Apoie a ponta dos pés na plataforma, empurre estendendo o tornozelo e retorne controlado.",
      primaryMuscleGroupId: g["Panturrilha"],
      secondary: [],
    },
    {
      name: "Panturrilha unilateral com halter",
      description: "Variação unilateral da panturrilha em pé.",
      howTo: "Em pé sobre um degrau, um pé de cada vez, eleve o calcanhar o máximo possível e desça alongando.",
      primaryMuscleGroupId: g["Panturrilha"],
      secondary: [],
    },

    // --- Abdômen -----------------------------------------------------
    {
      name: "Elevação de pernas",
      description: "Exercício para a porção inferior do abdômen.",
      howTo: "Deitado, pernas estendidas, eleve-as até a vertical contraindo o abdômen e desça controlado sem tocar o chão.",
      primaryMuscleGroupId: g["Abdômen"],
      secondary: [],
    },
    {
      name: "Abdominal bicicleta",
      description: "Exercício dinâmico para abdômen e oblíquos.",
      howTo: "Deitado, alterne levando o cotovelo em direção ao joelho oposto, em movimento de pedalada.",
      primaryMuscleGroupId: g["Abdômen"],
      secondary: [],
    },
    {
      name: "Elevação de pernas na barra",
      description: "Exercício avançado para abdômen, pendurado na barra fixa.",
      howTo: "Pendurado na barra, eleve as pernas (ou joelhos) até a horizontal contraindo o abdômen.",
      primaryMuscleGroupId: g["Abdômen"],
      secondary: [g["Antebraço"]],
    },
    {
      name: "Prancha lateral",
      description: "Isométrico para os oblíquos.",
      howTo: "Apoio no antebraço e lateral do pé, mantenha o corpo alinhado sem deixar o quadril cair.",
      primaryMuscleGroupId: g["Abdômen"],
      secondary: [],
    },
    {
      name: "Abdominal na polia",
      description: "Variação do abdominal com resistência do cabo, ajoelhado.",
      howTo: "Ajoelhado de frente para a polia alta, flexione o tronco levando os cotovelos em direção aos joelhos.",
      primaryMuscleGroupId: g["Abdômen"],
      secondary: [],
    },
    {
      name: "Rotação russa",
      description: "Exercício dinâmico para oblíquos, com ou sem peso.",
      howTo: "Sentado, tronco levemente inclinado para trás, gire o tronco de um lado para o outro tocando o chão ao lado do quadril.",
      primaryMuscleGroupId: g["Abdômen"],
      secondary: [],
    },

    // --- Antebraço ---------------------------------------------------
    {
      name: "Rosca de punho invertida",
      description: "Isolador para a parte posterior do antebraço.",
      howTo: "Antebraços apoiados, pegada pronada, estenda os punhos para cima e desça controlado.",
      primaryMuscleGroupId: g["Antebraço"],
      secondary: [],
    },
    {
      name: "Caminhada do fazendeiro",
      description: "Exercício funcional de força de preensão e antebraço.",
      howTo: "Segure um halter ou kettlebell pesado em cada mão e caminhe mantendo a postura ereta pelo tempo/distância definidos.",
      primaryMuscleGroupId: g["Antebraço"],
      secondary: [g["Costas"], g["Abdômen"]],
    },
    {
      name: "Suspensão na barra (dead hang)",
      description: "Exercício isométrico de resistência de preensão.",
      howTo: "Pendure-se na barra fixa com os braços estendidos, mantendo a posição pelo tempo definido.",
      primaryMuscleGroupId: g["Antebraço"],
      secondary: [g["Costas"]],
    },
  ];
}

// Não temos uma base de vídeos verificados por exercício, então geramos um
// link de busca do YouTube a partir do nome do exercício — sempre válido e
// relevante, sem depender de um ID de vídeo específico que possa mudar ou
// sair do ar.
function youtubeSearchUrl(exerciseName: string) {
  const query = `${exerciseName} exercício execução academia`;
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

async function seedExercises(g: Record<string, string>) {
  const exercisesData = buildExercises(g);
  const map: Record<string, string> = {};

  for (const ex of exercisesData) {
    const videoUrl = youtubeSearchUrl(ex.name);
    const existing = await prisma.exercise.findFirst({ where: { name: ex.name } });

    const exercise = existing
      ? existing.videoUrl
        ? existing
        : await prisma.exercise.update({ where: { id: existing.id }, data: { videoUrl } })
      : await prisma.exercise.create({
          data: {
            name: ex.name,
            description: ex.description,
            howTo: ex.howTo,
            videoUrl,
            primaryMuscleGroupId: ex.primaryMuscleGroupId,
            secondaryMuscles: {
              create: ex.secondary.filter(Boolean).map((muscleGroupId) => ({ muscleGroupId })),
            },
          },
        });
    map[ex.name] = exercise.id;
  }

  return map;
}

interface DaySeed {
  weekday: Weekday;
  label: string;
  exercises: { name: string; sets: number; repsMin: number; repsMax: number; restSeconds: number; loadKg?: number }[];
}

interface SheetSeed {
  name: string;
  objective: Objective;
  level: Level;
  days: DaySeed[];
}

function buildSystemSheets(): SheetSeed[] {
  return [
    {
      name: "Iniciante Full Body",
      objective: Objective.HIPERTROFIA,
      level: Level.INICIANTE,
      days: [
        {
          weekday: Weekday.SEGUNDA,
          label: "Corpo inteiro A",
          exercises: [
            { name: "Agachamento livre", sets: 3, repsMin: 10, repsMax: 12, restSeconds: 90 },
            { name: "Supino reto com barra", sets: 3, repsMin: 10, repsMax: 12, restSeconds: 90 },
            { name: "Puxada frontal (pulley)", sets: 3, repsMin: 10, repsMax: 12, restSeconds: 90 },
            { name: "Abdominal supra", sets: 3, repsMin: 15, repsMax: 20, restSeconds: 45 },
          ],
        },
        {
          weekday: Weekday.QUARTA,
          label: "Corpo inteiro B",
          exercises: [
            { name: "Leg press 45°", sets: 3, repsMin: 10, repsMax: 12, restSeconds: 90 },
            { name: "Remada baixa (cabo)", sets: 3, repsMin: 10, repsMax: 12, restSeconds: 90 },
            { name: "Desenvolvimento com halteres", sets: 3, repsMin: 10, repsMax: 12, restSeconds: 90 },
            { name: "Prancha isométrica", sets: 3, repsMin: 30, repsMax: 45, restSeconds: 45 },
          ],
        },
        {
          weekday: Weekday.SEXTA,
          label: "Corpo inteiro C",
          exercises: [
            { name: "Levantamento terra romeno", sets: 3, repsMin: 10, repsMax: 12, restSeconds: 90 },
            { name: "Supino inclinado com halteres", sets: 3, repsMin: 10, repsMax: 12, restSeconds: 90 },
            { name: "Rosca direta com barra", sets: 3, repsMin: 10, repsMax: 12, restSeconds: 60 },
            { name: "Tríceps corda (pulley)", sets: 3, repsMin: 10, repsMax: 12, restSeconds: 60 },
          ],
        },
      ],
    },
    {
      name: "Hipertrofia ABC",
      objective: Objective.HIPERTROFIA,
      level: Level.INTERMEDIARIO,
      days: [
        {
          weekday: Weekday.SEGUNDA,
          label: "Peito + Tríceps",
          exercises: [
            { name: "Supino reto com barra", sets: 4, repsMin: 8, repsMax: 12, restSeconds: 90, loadKg: 40 },
            { name: "Supino inclinado com halteres", sets: 3, repsMin: 10, repsMax: 12, restSeconds: 75 },
            { name: "Crucifixo reto", sets: 3, repsMin: 12, repsMax: 15, restSeconds: 60 },
            { name: "Tríceps testa", sets: 3, repsMin: 10, repsMax: 12, restSeconds: 60 },
            { name: "Tríceps corda (pulley)", sets: 3, repsMin: 12, repsMax: 15, restSeconds: 60 },
          ],
        },
        {
          weekday: Weekday.TERCA,
          label: "Costas + Bíceps",
          exercises: [
            { name: "Puxada frontal (pulley)", sets: 4, repsMin: 8, repsMax: 12, restSeconds: 90 },
            { name: "Remada curvada com barra", sets: 4, repsMin: 8, repsMax: 12, restSeconds: 90 },
            { name: "Remada baixa (cabo)", sets: 3, repsMin: 10, repsMax: 12, restSeconds: 75 },
            { name: "Rosca direta com barra", sets: 3, repsMin: 10, repsMax: 12, restSeconds: 60 },
            { name: "Rosca alternada com halteres", sets: 3, repsMin: 10, repsMax: 12, restSeconds: 60 },
          ],
        },
        {
          weekday: Weekday.QUARTA,
          label: "Pernas",
          exercises: [
            { name: "Agachamento livre", sets: 4, repsMin: 8, repsMax: 12, restSeconds: 120, loadKg: 60 },
            { name: "Leg press 45°", sets: 4, repsMin: 10, repsMax: 12, restSeconds: 90 },
            { name: "Cadeira extensora", sets: 3, repsMin: 12, repsMax: 15, restSeconds: 60 },
            { name: "Mesa flexora", sets: 3, repsMin: 12, repsMax: 15, restSeconds: 60 },
            { name: "Panturrilha em pé", sets: 4, repsMin: 15, repsMax: 20, restSeconds: 45 },
          ],
        },
      ],
    },
    {
      name: "Push Pull Legs",
      objective: Objective.HIPERTROFIA,
      level: Level.AVANCADO,
      days: [
        {
          weekday: Weekday.SEGUNDA,
          label: "Push (Peito, Ombro, Tríceps)",
          exercises: [
            { name: "Supino reto com barra", sets: 4, repsMin: 6, repsMax: 10, restSeconds: 120 },
            { name: "Desenvolvimento com halteres", sets: 4, repsMin: 8, repsMax: 10, restSeconds: 90 },
            { name: "Supino inclinado com halteres", sets: 3, repsMin: 8, repsMax: 12, restSeconds: 90 },
            { name: "Elevação lateral", sets: 3, repsMin: 12, repsMax: 15, restSeconds: 60 },
            { name: "Tríceps testa", sets: 3, repsMin: 10, repsMax: 12, restSeconds: 60 },
          ],
        },
        {
          weekday: Weekday.TERCA,
          label: "Pull (Costas, Bíceps)",
          exercises: [
            { name: "Remada curvada com barra", sets: 4, repsMin: 6, repsMax: 10, restSeconds: 120 },
            { name: "Puxada frontal (pulley)", sets: 4, repsMin: 8, repsMax: 12, restSeconds: 90 },
            { name: "Remada baixa (cabo)", sets: 3, repsMin: 10, repsMax: 12, restSeconds: 75 },
            { name: "Rosca direta com barra", sets: 3, repsMin: 8, repsMax: 12, restSeconds: 60 },
            { name: "Rosca alternada com halteres", sets: 3, repsMin: 10, repsMax: 12, restSeconds: 60 },
          ],
        },
        {
          weekday: Weekday.QUARTA,
          label: "Legs (Pernas)",
          exercises: [
            { name: "Agachamento livre", sets: 4, repsMin: 6, repsMax: 10, restSeconds: 150 },
            { name: "Levantamento terra romeno", sets: 4, repsMin: 8, repsMax: 10, restSeconds: 120 },
            { name: "Cadeira extensora", sets: 3, repsMin: 12, repsMax: 15, restSeconds: 60 },
            { name: "Mesa flexora", sets: 3, repsMin: 12, repsMax: 15, restSeconds: 60 },
            { name: "Panturrilha em pé", sets: 4, repsMin: 15, repsMax: 20, restSeconds: 45 },
          ],
        },
      ],
    },
    {
      name: "Upper Lower",
      objective: Objective.FORCA,
      level: Level.INTERMEDIARIO,
      days: [
        {
          weekday: Weekday.SEGUNDA,
          label: "Upper (Superiores)",
          exercises: [
            { name: "Supino reto com barra", sets: 4, repsMin: 5, repsMax: 8, restSeconds: 150 },
            { name: "Remada curvada com barra", sets: 4, repsMin: 5, repsMax: 8, restSeconds: 150 },
            { name: "Desenvolvimento com halteres", sets: 3, repsMin: 8, repsMax: 10, restSeconds: 90 },
            { name: "Rosca direta com barra", sets: 3, repsMin: 8, repsMax: 10, restSeconds: 60 },
            { name: "Tríceps corda (pulley)", sets: 3, repsMin: 10, repsMax: 12, restSeconds: 60 },
          ],
        },
        {
          weekday: Weekday.TERCA,
          label: "Lower (Inferiores)",
          exercises: [
            { name: "Agachamento livre", sets: 4, repsMin: 5, repsMax: 8, restSeconds: 180 },
            { name: "Levantamento terra romeno", sets: 4, repsMin: 6, repsMax: 8, restSeconds: 150 },
            { name: "Leg press 45°", sets: 3, repsMin: 8, repsMax: 10, restSeconds: 90 },
            { name: "Elevação pélvica (hip thrust)", sets: 3, repsMin: 8, repsMax: 10, restSeconds: 90 },
            { name: "Panturrilha em pé", sets: 4, repsMin: 12, repsMax: 15, restSeconds: 45 },
          ],
        },
        {
          weekday: Weekday.QUINTA,
          label: "Upper (Superiores) 2",
          exercises: [
            { name: "Supino inclinado com halteres", sets: 4, repsMin: 6, repsMax: 10, restSeconds: 120 },
            { name: "Puxada frontal (pulley)", sets: 4, repsMin: 6, repsMax: 10, restSeconds: 120 },
            { name: "Elevação lateral", sets: 3, repsMin: 12, repsMax: 15, restSeconds: 60 },
            { name: "Rosca alternada com halteres", sets: 3, repsMin: 10, repsMax: 12, restSeconds: 60 },
            { name: "Tríceps testa", sets: 3, repsMin: 10, repsMax: 12, restSeconds: 60 },
          ],
        },
        {
          weekday: Weekday.SEXTA,
          label: "Lower (Inferiores) 2",
          exercises: [
            { name: "Leg press 45°", sets: 4, repsMin: 8, repsMax: 10, restSeconds: 120 },
            { name: "Mesa flexora", sets: 4, repsMin: 10, repsMax: 12, restSeconds: 75 },
            { name: "Cadeira extensora", sets: 3, repsMin: 10, repsMax: 12, restSeconds: 75 },
            { name: "Elevação pélvica (hip thrust)", sets: 3, repsMin: 10, repsMax: 12, restSeconds: 75 },
            { name: "Abdominal supra", sets: 3, repsMin: 15, repsMax: 20, restSeconds: 45 },
          ],
        },
      ],
    },
    {
      name: "Treino para emagrecimento",
      objective: Objective.EMAGRECIMENTO,
      level: Level.INICIANTE,
      days: [
        {
          weekday: Weekday.SEGUNDA,
          label: "Full body + cardio",
          exercises: [
            { name: "Agachamento livre", sets: 3, repsMin: 15, repsMax: 20, restSeconds: 45 },
            { name: "Supino reto com barra", sets: 3, repsMin: 15, repsMax: 20, restSeconds: 45 },
            { name: "Remada baixa (cabo)", sets: 3, repsMin: 15, repsMax: 20, restSeconds: 45 },
            { name: "Abdominal supra", sets: 3, repsMin: 20, repsMax: 25, restSeconds: 30 },
          ],
        },
        {
          weekday: Weekday.QUARTA,
          label: "Full body + cardio",
          exercises: [
            { name: "Leg press 45°", sets: 3, repsMin: 15, repsMax: 20, restSeconds: 45 },
            { name: "Desenvolvimento com halteres", sets: 3, repsMin: 15, repsMax: 20, restSeconds: 45 },
            { name: "Puxada frontal (pulley)", sets: 3, repsMin: 15, repsMax: 20, restSeconds: 45 },
            { name: "Prancha isométrica", sets: 3, repsMin: 30, repsMax: 40, restSeconds: 30 },
          ],
        },
        {
          weekday: Weekday.SEXTA,
          label: "Full body + cardio",
          exercises: [
            { name: "Levantamento terra romeno", sets: 3, repsMin: 15, repsMax: 20, restSeconds: 45 },
            { name: "Elevação pélvica (hip thrust)", sets: 3, repsMin: 15, repsMax: 20, restSeconds: 45 },
            { name: "Elevação lateral", sets: 3, repsMin: 15, repsMax: 20, restSeconds: 45 },
            { name: "Panturrilha em pé", sets: 3, repsMin: 20, repsMax: 25, restSeconds: 30 },
          ],
        },
      ],
    },
  ];
}

async function seedSystemSheets(exerciseMap: Record<string, string>) {
  const sheets = buildSystemSheets();

  for (const sheet of sheets) {
    const existing = await prisma.workoutSheet.findFirst({ where: { name: sheet.name, isSystem: true } });
    if (existing) continue;

    await prisma.workoutSheet.create({
      data: {
        name: sheet.name,
        objective: sheet.objective,
        level: sheet.level,
        isSystem: true,
        userId: null,
        days: {
          create: sheet.days.map((day, dayIndex) => ({
            weekday: day.weekday,
            label: day.label,
            order: dayIndex,
            exercises: {
              create: day.exercises.map((ex, exIndex) => ({
                exerciseId: exerciseMap[ex.name],
                order: exIndex,
                sets: ex.sets,
                repsMin: ex.repsMin,
                repsMax: ex.repsMax,
                restSeconds: ex.restSeconds,
                loadKg: ex.loadKg ?? null,
              })),
            },
          })),
        },
      },
    });
  }
}

async function main() {
  console.log("🌱 Iniciando seed...");
  const groups = await seedMuscleGroups();
  console.log(`✔ ${Object.keys(groups).length} grupos musculares`);

  const exerciseMap = await seedExercises(groups);
  console.log(`✔ ${Object.keys(exerciseMap).length} exercícios`);

  await seedSystemSheets(exerciseMap);
  console.log("✔ Treinos prontos do sistema");

  console.log("🌱 Seed concluído.");
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
