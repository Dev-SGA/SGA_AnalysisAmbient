import type { Localized } from "@/lib/i18n";

// SGA Tactical Academy — Player Tactical Development Journey.
// 30 weeks | 6 progressive stages | 1 concept per week.
// English is the source text (SGA_general_concepts.pdf). Portuguese and Spanish are drafts for SGA to review.
// Videos for each week are attached in data/media.json with the key "concept/wNN" (e.g. concept/w01).

export type Concept = { week: number; title: Localized; text: Localized };
export type Stage = { number: number; title: Localized; subtitle: Localized; outcome: Localized; concepts: Concept[] };

export const conceptMediaKey = (week: number) => `concept/w${String(week).padStart(2, "0")}`;

export const STAGES: Stage[] = [
  {
    number: 1,
    title: { en: "Game Awareness", pt: "Consciência de Jogo", es: "Conciencia de Juego" },
    subtitle: {
      en: "Recognize space and individual responsibilities",
      pt: "Reconhecer o espaço e as responsabilidades individuais",
      es: "Reconocer el espacio y las responsabilidades individuales",
    },
    outcome: {
      en: "The player begins to understand the game beyond their individual interaction with the ball.",
      pt: "O atleta começa a entender o jogo além da sua interação individual com a bola.",
      es: "El atleta empieza a entender el juego más allá de su interacción individual con el balón.",
    },
    concepts: [
      {
        week: 1,
        title: { en: "Anticipatory Body Orientation", pt: "Orientação Corporal Antecipada", es: "Orientación Corporal Anticipada" },
        text: {
          en: "Position the body before receiving, defending or moving to increase available options and reduce reaction time.",
          pt: "Posicionar o corpo antes de receber, defender ou se deslocar para aumentar as opções disponíveis e reduzir o tempo de reação.",
          es: "Posicionar el cuerpo antes de recibir, defender o desplazarse para aumentar las opciones disponibles y reducir el tiempo de reacción.",
        },
      },
      {
        week: 2,
        title: { en: "4 Spaces in Soccer", pt: "Os 4 Espaços no Futebol", es: "Los 4 Espacios en el Fútbol" },
        text: {
          en: "Understand Ball Control Space, Manipulation Space, Support Space and Exploitation Space, including the purpose of each.",
          pt: "Entender o Espaço de Controle da Bola, o Espaço de Manipulação, o Espaço de Apoio e o Espaço de Exploração, incluindo o propósito de cada um.",
          es: "Entender el Espacio de Control del Balón, el Espacio de Manipulación, el Espacio de Apoyo y el Espacio de Explotación, incluido el propósito de cada uno.",
        },
      },
      {
        week: 3,
        title: { en: "Width and Depth Management", pt: "Gestão de Amplitude e Profundidade", es: "Gestión de Amplitud y Profundidad" },
        text: {
          en: "Recognize when to position wider, deeper or closer to teammates to improve collective positioning.",
          pt: "Reconhecer quando se posicionar mais aberto, mais profundo ou mais próximo dos companheiros para melhorar o posicionamento coletivo.",
          es: "Reconocer cuándo ubicarse más abierto, más profundo o más cerca de los compañeros para mejorar el posicionamiento colectivo.",
        },
      },
      {
        week: 4,
        title: { en: "Off-the-Ball Movement to Create Space", pt: "Movimentação sem Bola para Criar Espaço", es: "Movimiento sin Balón para Crear Espacio" },
        text: {
          en: "Understand how movement without possession creates opportunities for oneself and teammates.",
          pt: "Entender como a movimentação sem a posse cria oportunidades para si e para os companheiros.",
          es: "Entender cómo el movimiento sin posesión crea oportunidades para uno mismo y para los compañeros.",
        },
      },
      {
        week: 5,
        title: { en: "Penetration vs. Infiltration", pt: "Penetração vs. Infiltração", es: "Penetración vs. Infiltración" },
        text: {
          en: "Distinguish between attacking space with the ball and moving into advantageous spaces without the ball.",
          pt: "Diferenciar atacar o espaço com a bola de se mover para espaços vantajosos sem a bola.",
          es: "Diferenciar entre atacar el espacio con el balón y moverse hacia espacios ventajosos sin el balón.",
        },
      },
    ],
  },
  {
    number: 2,
    title: { en: "Spatial Intelligence", pt: "Inteligência Espacial", es: "Inteligencia Espacial" },
    subtitle: {
      en: "Understand positioning and spatial relationships",
      pt: "Entender o posicionamento e as relações espaciais",
      es: "Entender el posicionamiento y las relaciones espaciales",
    },
    outcome: {
      en: "The player starts anticipating where space will become available instead of only reacting to existing space.",
      pt: "O atleta começa a antecipar onde o espaço vai surgir, em vez de apenas reagir ao espaço existente.",
      es: "El atleta empieza a anticipar dónde aparecerá el espacio, en lugar de solo reaccionar al espacio existente.",
    },
    concepts: [
      {
        week: 6,
        title: { en: "Staggered Positioning", pt: "Posicionamento Escalonado", es: "Posicionamiento Escalonado" },
        text: {
          en: "Occupy different horizontal and vertical lines from teammates to create effective passing angles.",
          pt: "Ocupar linhas horizontais e verticais diferentes das dos companheiros para criar ângulos de passe eficazes.",
          es: "Ocupar líneas horizontales y verticales distintas a las de los compañeros para crear ángulos de pase eficaces.",
        },
      },
      {
        week: 7,
        title: { en: "Blindside Exploitation", pt: "Exploração das Costas do Adversário", es: "Explotación del Punto Ciego" },
        text: {
          en: "Position and move outside an opponent’s field of vision to gain time and space.",
          pt: "Posicionar-se e mover-se fora do campo de visão do adversário para ganhar tempo e espaço.",
          es: "Ubicarse y moverse fuera del campo de visión del rival para ganar tiempo y espacio.",
        },
      },
      {
        week: 8,
        title: { en: "Equidistance Advantage", pt: "Vantagem da Equidistância", es: "Ventaja de la Equidistancia" },
        text: {
          en: "Position between defensive references to generate uncertainty about marking responsibilities and gain time to act.",
          pt: "Posicionar-se entre referências defensivas para gerar dúvida sobre as responsabilidades de marcação e ganhar tempo para agir.",
          es: "Ubicarse entre referencias defensivas para generar dudas sobre las responsabilidades de marca y ganar tiempo para actuar.",
        },
      },
      {
        week: 9,
        title: { en: "Identifying Open Spaces for Long-Passing", pt: "Identificar Espaços Livres para o Passe Longo", es: "Identificar Espacios Libres para el Pase Largo" },
        text: {
          en: "Recognize opportunities beyond the immediate area of play and identify distant spaces or available teammates.",
          pt: "Reconhecer oportunidades além da área imediata da jogada e identificar espaços distantes ou companheiros disponíveis.",
          es: "Reconocer oportunidades más allá de la zona inmediata de juego e identificar espacios lejanos o compañeros disponibles.",
        },
      },
      {
        week: 10,
        title: { en: "Static vs. Dynamic Space Recognition", pt: "Reconhecimento de Espaço Estático vs. Dinâmico", es: "Reconocimiento de Espacio Estático vs. Dinámico" },
        text: {
          en: "Differentiate between spaces that are currently available and spaces that will emerge through movement.",
          pt: "Diferenciar os espaços disponíveis no momento dos espaços que vão surgir com a movimentação.",
          es: "Diferenciar los espacios disponibles en el momento de los espacios que surgirán con el movimiento.",
        },
      },
    ],
  },
  {
    number: 3,
    title: { en: "Offensive Intelligence", pt: "Inteligência Ofensiva", es: "Inteligencia Ofensiva" },
    subtitle: {
      en: "Create and exploit attacking advantages",
      pt: "Criar e explorar vantagens ofensivas",
      es: "Crear y explotar ventajas ofensivas",
    },
    outcome: {
      en: "The player understands that effective offensive play involves creating advantages, not simply executing passes or dribbles.",
      pt: "O atleta entende que um jogo ofensivo eficaz envolve criar vantagens, e não apenas executar passes ou dribles.",
      es: "El atleta entiende que un juego ofensivo eficaz consiste en crear ventajas, no solo en ejecutar pases o regates.",
    },
    concepts: [
      {
        week: 11,
        title: { en: "5 Advantages in Soccer", pt: "As 5 Vantagens no Futebol", es: "Las 5 Ventajas en el Fútbol" },
        text: {
          en: "Understand numerical, positional, qualitative, kinetic and socioaffective advantages and how they influence decisions.",
          pt: "Entender as vantagens numérica, posicional, qualitativa, cinética e socioafetiva e como elas influenciam as decisões.",
          es: "Entender las ventajas numérica, posicional, cualitativa, cinética y socioafectiva y cómo influyen en las decisiones.",
        },
      },
      {
        week: 12,
        title: { en: "Exploiting Space vs. Maintaining Possession", pt: "Explorar o Espaço vs. Manter a Posse", es: "Explotar el Espacio vs. Mantener la Posesión" },
        text: {
          en: "Recognize when to progress toward the opponent’s goal and when to prioritize possession and control.",
          pt: "Reconhecer quando progredir em direção ao gol adversário e quando priorizar a posse e o controle.",
          es: "Reconocer cuándo progresar hacia el arco rival y cuándo priorizar la posesión y el control.",
        },
      },
      {
        week: 13,
        title: { en: "Constructive Reset", pt: "Reinício Construtivo", es: "Reinicio Constructivo" },
        text: {
          en: "Use backward and lateral passes strategically to reorganize possession and generate better attacking conditions.",
          pt: "Usar passes para trás e laterais de forma estratégica para reorganizar a posse e gerar melhores condições de ataque.",
          es: "Usar pases hacia atrás y laterales de forma estratégica para reorganizar la posesión y generar mejores condiciones de ataque.",
        },
      },
      {
        week: 14,
        title: { en: "Attract and Release", pt: "Atrair e Soltar", es: "Atraer y Soltar" },
        text: {
          en: "Intentionally attract defensive pressure before releasing the ball to an available teammate or space.",
          pt: "Atrair intencionalmente a pressão defensiva antes de soltar a bola para um companheiro ou espaço disponível.",
          es: "Atraer intencionalmente la presión defensiva antes de soltar el balón a un compañero o espacio disponible.",
        },
      },
      {
        week: 15,
        title: { en: "Third-Man Dynamics", pt: "Dinâmica do Terceiro Homem", es: "Dinámica del Tercer Hombre" },
        text: {
          en: "Use an intermediate teammate to access players and spaces that cannot be reached directly.",
          pt: "Usar um companheiro intermediário para acessar jogadores e espaços que não podem ser alcançados diretamente.",
          es: "Usar a un compañero intermedio para acceder a jugadores y espacios que no se pueden alcanzar directamente.",
        },
      },
    ],
  },
  {
    number: 4,
    title: { en: "Defensive Intelligence", pt: "Inteligência Defensiva", es: "Inteligencia Defensiva" },
    subtitle: {
      en: "Recognize, anticipate and neutralize threats",
      pt: "Reconhecer, antecipar e neutralizar ameaças",
      es: "Reconocer, anticipar y neutralizar amenazas",
    },
    outcome: {
      en: "The player understands how to neutralize multiple threats through positioning rather than relying exclusively on physical defensive actions.",
      pt: "O atleta entende como neutralizar várias ameaças por meio do posicionamento, em vez de depender apenas de ações defensivas físicas.",
      es: "El atleta entiende cómo neutralizar varias amenazas mediante el posicionamiento, en lugar de depender solo de acciones defensivas físicas.",
    },
    concepts: [
      {
        week: 16,
        title: { en: "Pressure, Cover and Balance", pt: "Pressão, Cobertura e Equilíbrio", es: "Presión, Cobertura y Equilibrio" },
        text: {
          en: "Recognize the three complementary defensive responsibilities and identify which responsibility applies in each situation.",
          pt: "Reconhecer as três responsabilidades defensivas complementares e identificar qual delas se aplica em cada situação.",
          es: "Reconocer las tres responsabilidades defensivas complementarias e identificar cuál se aplica en cada situación.",
        },
      },
      {
        week: 17,
        title: { en: "Defensive Threat Prioritization", pt: "Priorização de Ameaças Defensivas", es: "Priorización de Amenazas Defensivas" },
        text: {
          en: "Identify the most dangerous opponent, space or passing option rather than automatically following the ball.",
          pt: "Identificar o adversário, o espaço ou a opção de passe mais perigosa, em vez de seguir a bola automaticamente.",
          es: "Identificar al rival, el espacio o la opción de pase más peligrosa, en lugar de seguir el balón automáticamente.",
        },
      },
      {
        week: 18,
        title: { en: "Defensive Shifting to Cover Threats", pt: "Deslocamento Defensivo para Cobrir Ameaças", es: "Basculación Defensiva para Cubrir Amenazas" },
        text: {
          en: "Adjust positioning collectively according to ball movement and opposition threats while maintaining compactness.",
          pt: "Ajustar o posicionamento coletivamente de acordo com o movimento da bola e as ameaças adversárias, mantendo a compactação.",
          es: "Ajustar el posicionamiento de forma colectiva según el movimiento del balón y las amenazas rivales, manteniendo la compactación.",
        },
      },
      {
        week: 19,
        title: { en: "Positioning to Prevent Through Balls", pt: "Posicionamento para Evitar Passes em Profundidade", es: "Posicionamiento para Evitar Pases en Profundidad" },
        text: {
          en: "Use positioning, distances and body orientation to prevent opponents from accessing dangerous spaces behind defensive lines.",
          pt: "Usar o posicionamento, as distâncias e a orientação corporal para impedir que os adversários acessem espaços perigosos atrás das linhas defensivas.",
          es: "Usar el posicionamiento, las distancias y la orientación corporal para impedir que los rivales accedan a espacios peligrosos detrás de las líneas defensivas.",
        },
      },
      {
        week: 20,
        title: { en: "Cover Shadow", pt: "Sombra de Cobertura", es: "Sombra de Cobertura" },
        text: {
          en: "Pressure an opponent while simultaneously blocking another passing option through intelligent pressing angles.",
          pt: "Pressionar um adversário enquanto bloqueia, ao mesmo tempo, outra opção de passe por meio de ângulos de pressão inteligentes.",
          es: "Presionar a un rival mientras se bloquea, al mismo tiempo, otra opción de pase mediante ángulos de presión inteligentes.",
        },
      },
    ],
  },
  {
    number: 5,
    title: { en: "Transition Intelligence", pt: "Inteligência de Transição", es: "Inteligencia de Transición" },
    subtitle: {
      en: "Anticipate changes in possession and game dynamics",
      pt: "Antecipar mudanças de posse e na dinâmica do jogo",
      es: "Anticipar cambios de posesión y en la dinámica del juego",
    },
    outcome: {
      en: "The player becomes more efficient at switching between offensive and defensive responsibilities during moments of instability.",
      pt: "O atleta se torna mais eficiente em alternar entre responsabilidades ofensivas e defensivas nos momentos de instabilidade.",
      es: "El atleta se vuelve más eficiente al alternar entre responsabilidades ofensivas y defensivas en los momentos de inestabilidad.",
    },
    concepts: [
      {
        week: 21,
        title: { en: "Defensive Delay vs. Defensive Engagement", pt: "Retardar vs. Engajar Defensivamente", es: "Retrasar vs. Comprometerse Defensivamente" },
        text: {
          en: "Recognize when to challenge immediately and when to delay an opponent to allow teammates to restore defensive organization.",
          pt: "Reconhecer quando disputar imediatamente e quando retardar o adversário para que os companheiros restabeleçam a organização defensiva.",
          es: "Reconocer cuándo disputar de inmediato y cuándo retrasar al rival para que los compañeros restablezcan la organización defensiva.",
        },
      },
      {
        week: 22,
        title: { en: "Pressing Triggers", pt: "Gatilhos de Pressão", es: "Disparadores de Presión" },
        text: {
          en: "Identify favorable conditions to initiate pressure, including poor touches, isolated opponents and limited passing options.",
          pt: "Identificar condições favoráveis para iniciar a pressão, como domínios ruins, adversários isolados e poucas opções de passe.",
          es: "Identificar condiciones favorables para iniciar la presión, como malos controles, rivales aislados y pocas opciones de pase.",
        },
      },
      {
        week: 23,
        title: { en: "Interceptions vs. Recoveries", pt: "Interceptações vs. Recuperações", es: "Intercepciones vs. Recuperaciones" },
        text: {
          en: "Distinguish between disrupting an opponent’s action and establishing controlled possession after a defensive intervention.",
          pt: "Diferenciar interromper a ação do adversário de estabelecer uma posse controlada após uma intervenção defensiva.",
          es: "Diferenciar entre interrumpir la acción del rival y establecer una posesión controlada después de una intervención defensiva.",
        },
      },
      {
        week: 24,
        title: { en: "First Action After Recovery", pt: "Primeira Ação Após a Recuperação", es: "Primera Acción Tras la Recuperación" },
        text: {
          en: "Recognize whether to exploit the opponent’s disorganization immediately or secure possession before progressing.",
          pt: "Reconhecer se deve explorar imediatamente a desorganização do adversário ou garantir a posse antes de progredir.",
          es: "Reconocer si conviene explotar de inmediato la desorganización del rival o asegurar la posesión antes de progresar.",
        },
      },
      {
        week: 25,
        title: { en: "Counter-Press vs. Defensive Recovery", pt: "Contrapressão vs. Recomposição Defensiva", es: "Contrapresión vs. Repliegue Defensivo" },
        text: {
          en: "Understand when to attempt an immediate recovery after losing possession and when to retreat and protect dangerous spaces.",
          pt: "Entender quando tentar recuperar a bola imediatamente após a perda e quando recuar e proteger os espaços perigosos.",
          es: "Entender cuándo intentar recuperar el balón de inmediato tras la pérdida y cuándo replegarse y proteger los espacios peligrosos.",
        },
      },
    ],
  },
  {
    number: 6,
    title: { en: "Advanced Tactical Mastery", pt: "Domínio Tático Avançado", es: "Dominio Táctico Avanzado" },
    subtitle: {
      en: "Manipulate opponents and control the game",
      pt: "Manipular adversários e controlar o jogo",
      es: "Manipular a los rivales y controlar el juego",
    },
    outcome: {
      en: "The player becomes capable of anticipating and manipulating game situations rather than simply reacting to them.",
      pt: "O atleta se torna capaz de antecipar e manipular as situações de jogo, em vez de apenas reagir a elas.",
      es: "El atleta se vuelve capaz de anticipar y manipular las situaciones de juego, en lugar de solo reaccionar a ellas.",
    },
    concepts: [
      {
        week: 26,
        title: { en: "Fixing and Releasing Opponents", pt: "Fixar e Liberar Adversários", es: "Fijar y Liberar Rivales" },
        text: {
          en: "Manipulate an opponent’s attention and positioning to restrict their defensive intervention and create advantages for teammates.",
          pt: "Manipular a atenção e o posicionamento do adversário para limitar sua intervenção defensiva e criar vantagens para os companheiros.",
          es: "Manipular la atención y el posicionamiento del rival para limitar su intervención defensiva y crear ventajas para los compañeros.",
        },
      },
      {
        week: 27,
        title: { en: "Line Breaking vs. Line Elimination", pt: "Quebrar a Linha vs. Eliminar a Linha", es: "Romper la Línea vs. Eliminar la Línea" },
        text: {
          en: "Distinguish between progressing beyond a defensive line and effectively eliminating opponents from the subsequent action.",
          pt: "Diferenciar progredir além de uma linha defensiva de efetivamente eliminar os adversários da ação seguinte.",
          es: "Diferenciar entre progresar más allá de una línea defensiva y eliminar realmente a los rivales de la acción siguiente.",
        },
      },
      {
        week: 28,
        title: { en: "Overload to Isolate", pt: "Sobrecarga para Isolar", es: "Sobrecarga para Aislar" },
        text: {
          en: "Concentrate players and possession in one area to manipulate defensive positioning and create advantages elsewhere.",
          pt: "Concentrar jogadores e a posse em uma zona para manipular o posicionamento defensivo e criar vantagens em outra.",
          es: "Concentrar jugadores y posesión en una zona para manipular el posicionamiento defensivo y crear ventajas en otra.",
        },
      },
      {
        week: 29,
        title: { en: "Rest Defense - Anticipating Possession Loss", pt: "Defesa de Equilíbrio - Antecipar a Perda da Posse", es: "Defensa de Equilibrio - Anticipar la Pérdida de Posesión" },
        text: {
          en: "Maintain strategic positioning during offensive possession to prevent counterattacks before possession is lost.",
          pt: "Manter um posicionamento estratégico durante a posse ofensiva para evitar contra-ataques antes que a posse seja perdida.",
          es: "Mantener un posicionamiento estratégico durante la posesión ofensiva para evitar contraataques antes de perder la posesión.",
        },
      },
      {
        week: 30,
        title: { en: "Tempo and Risk Management", pt: "Gestão de Ritmo e Risco", es: "Gestión del Ritmo y del Riesgo" },
        text: {
          en: "Control the rhythm of the game by recognizing when to accelerate, slow down, reorganize or take calculated risks.",
          pt: "Controlar o ritmo do jogo reconhecendo quando acelerar, desacelerar, reorganizar ou assumir riscos calculados.",
          es: "Controlar el ritmo del juego reconociendo cuándo acelerar, frenar, reorganizar o asumir riesgos calculados.",
        },
      },
    ],
  },
];
