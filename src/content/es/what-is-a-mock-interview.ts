import type { PageContent } from "../types";

const page: PageContent = {
  title: "Qué es un simulacro de entrevista (mock interview)",
  description:
    "Un simulacro de entrevista o mock interview es una entrevista de práctica antes de la real: qué significa, tipos, qué dicen los estudios y cómo hacer uno.",
  h1: "¿Qué es un simulacro de entrevista (mock interview)?",
  lead: "Un simulacro de entrevista, en inglés mock interview, es una entrevista de práctica que se hace antes de la real. Alguien hace de entrevistador, plantea preguntas realistas y después te da su valoración. Sirve para encontrar las respuestas flojas y calmar los nervios mientras nada depende del resultado.",
  closing:
    "Un simulacro de entrevista con IA es el tipo más rápido de probar. Dura unos diez minutos y no hay que reservar.",
  blocks: [
    { t: "h2", text: "Qué significa mock interview" },
    {
      t: "p",
      text: `"Mock" significa aquí imitación. Las preguntas, los tiempos y la presión copian una entrevista real lo más fielmente posible, y la diferencia es que después te dicen qué salió mal. Un entrevistador real rara vez explica un rechazo, así que la práctica es el único lugar donde puedes conseguir esa información.`,
    },

    { t: "h2", text: "Tipos de simulacro de entrevista" },
    {
      t: "table",
      head: ["Tipo", "Quién te entrevista", "Qué conviene saber"],
      rows: [
        [
          "Entre compañeros",
          "Un amigo o compañero de clase hace las preguntas",
          "Gratis y fácil de organizar. La valoración es amable, pero a menudo vaga",
        ],
        [
          "Oficina de orientación profesional o mentor",
          "Lo dirige un orientador, alguien con más experiencia o un antiguo alumno",
          "Valoración con experiencia. Las plazas son limitadas",
        ],
        [
          "Coach de pago",
          "Un entrevistador profesional, a menudo de tu sector",
          "Valoración detallada. Cada sesión cuesta dinero",
        ],
        [
          "Panel",
          "Dos o más personas te entrevistan a la vez",
          "Lo más parecido a una ronda final. Difícil de organizar",
        ],
        [
          "Técnico",
          "Preguntas de programación, diseño de sistemas o casos",
          "Pone a prueba el trabajo en sí. Necesita un entrevistador que conozca el área",
        ],
        [
          "RR. HH. o de comportamiento",
          "Motivación, comportamiento, salario y encaje",
          "El más fácil de practicar a solas, porque las preguntas son previsibles",
        ],
        [
          "IA",
          "Un programa hace las preguntas y escribe la valoración",
          "Disponible a cualquier hora y repetible. No puede juzgar el lenguaje corporal",
        ],
      ],
    },

    { t: "h2", text: "¿Funciona? Lo que encontraron los estudios" },
    {
      t: "p",
      text: "El efecto más claro es sobre los nervios. En un estudio con estudiantes de profesiones sanitarias que hicieron cada uno un simulacro de entrevista virtual, la confianza y la sensación de estar preparados subieron de forma significativa y la ansiedad bajó de forma significativa. El estudio era pequeño, con 19 estudiantes y sin grupo de comparación.[^1]",
    },
    {
      t: "p",
      text: "Los nervios importan porque restan puntos. Un metaanálisis de 2018 encontró que los candidatos que declaraban más ansiedad ante la entrevista recibían valoraciones más bajas, con una correlación de alrededor de −0.19.[^2] Es una relación modesta, y no demuestra que la ansiedad sea la causa.",
    },
    {
      t: "p",
      text: "Sobre el rendimiento en sí, las mejores pruebas vienen de la investigación sobre el coaching. En un estudio de entrevistas estructuradas, los candidatos que recibieron una preparación más completa obtuvieron valoraciones más altas, y parte de la mejora se debía a que sabían más sobre lo que buscaba la entrevista.[^3]",
    },
    {
      t: "p",
      text: "No todos los resultados son positivos. Una evaluación de la Northwestern University encontró que los estudiantes ganaban confianza con los simulacros de entrevista, pero halló pocas pruebas de que los materiales de preparación mejoraran el rendimiento una vez que se tenían en cuenta los conocimientos previos.[^4] Un resumen justo es que los simulacros de entrevista te dejan de forma fiable más tranquilo y mejor informado, y que probablemente hacen que rindas mejor.",
    },

    { t: "h2", text: "Cómo hacer un simulacro de entrevista" },
    {
      t: "ol",
      items: [
        "Elige el puesto. Practica con una descripción de puesto real, porque una sesión general da una valoración general.",
        "Elige las preguntas. Toma de cinco a siete de la lista de [preguntas de entrevista de trabajo para practicar](/guides/mock-interview-questions) y añade dos de la descripción del puesto.",
        "Elige al entrevistador y pídele que repregunte sobre cualquier cosa vaga. La pregunta de seguimiento es lo que distingue un simulacro de entrevista de ensayar a solas.",
        "Fija las condiciones. Usa el mismo formato que la entrevista real: videollamada, teléfono o en persona. Respeta el tiempo.",
        "Grábalo, con permiso. No vas a recordar lo que dijiste.",
        "Pide una valoración del contenido y de la forma de hablar por separado. El contenido es lo que dijiste. La forma de hablar es el ritmo, las muletillas y las pausas.",
        "Repite tu respuesta más floja ese mismo día.",
      ],
    },
    {
      t: "p",
      text: "Muchas entrevistas reales siguen un guion. Las entrevistas estructuradas, en las que todos los candidatos reciben las mismas preguntas, quedaron como el mejor predictor del rendimiento laboral en un metaanálisis de 2022.[^5] Cuanto más se parezca tu práctica a ese formato, más te servirá después.",
    },

    { t: "h2", text: "Qué decir cuando empieza un simulacro de entrevista" },
    {
      t: "p",
      text: `Saluda al entrevistador como lo harías ese día y espera la primera pregunta. A menudo es ["tell me about yourself" (háblame de ti)](/guides/tell-me-about-yourself), así que ten lista esa respuesta. Si te quedas en blanco con una pregunta, di "let me think for a moment" (déjame pensarlo un momento) y tómate la pausa.`,
    },

    { t: "h2", text: "Simulacro de entrevista con IA" },
    {
      t: "p",
      text: "Un entrevistador de IA encaja en las primeras rondas de práctica, cuando necesitas repeticiones más que el juicio de un experto. El nuestro dice las preguntas en voz alta, las prepara a partir de tu currículum y de la oferta de empleo, repregunta sobre tus respuestas y escribe un informe que cita lo que dijiste. Mira cómo transcurre un [simulacro de entrevista por voz](/voice-mock-interview) o cómo usa [tu currículum](/ai-mock-interview-from-resume). Para una última comprobación antes de una entrevista importante, sigue valiendo la pena buscar a una persona que conozca tu sector.",
    },

    { t: "h2", text: "Preguntas" },
    {
      t: "faq",
      items: [
        {
          q: "¿Qué significa mock interview?",
          a: "Un mock interview, o simulacro de entrevista, es una entrevista de práctica. Alguien hace de entrevistador y te plantea el tipo de preguntas que hará el real, y después te dice cómo lo hiciste. Nada depende del resultado.",
        },
        {
          q: "¿Para qué sirve un simulacro de entrevista?",
          a: "Para encontrar tus respuestas flojas mientras todavía no tiene consecuencias darlas, para acostumbrarte a hablar bajo una presión leve y para oír una valoración que nunca recibirías de un entrevistador real.",
        },
        {
          q: "¿Son útiles los simulacros de entrevista?",
          a: "Los estudios encuentran que reducen la ansiedad y aumentan la confianza. Las pruebas de que mejoran la puntuación en la entrevista son más escasas, aunque los estudios sobre coaching apuntan en la misma dirección.",
        },
        {
          q: "¿Cuánto cuesta un simulacro de entrevista?",
          a: "Practicar con un amigo es gratis, y las oficinas de orientación profesional de las universidades no suelen cobrar a sus propios estudiantes. Los coaches profesionales cobran por sesión. Nuestros simulacros de entrevista con IA tienen un cupo diario gratuito, y con {price} por 30 días se elimina el límite.",
        },
        {
          q: "¿Qué debo hacer en un simulacro de entrevista?",
          a: "Trátalo como si fuera real. Vístete como lo harías ese día, responde en voz alta con frases completas, no vuelvas a empezar una respuesta que va mal y toma notas de la valoración al terminar.",
        },
        {
          q: "¿Cuántos simulacros de entrevista debo hacer?",
          a: "No hay una cifra respaldada por estudios. Haz al menos uno, y después un segundo cuando hayas trabajado la valoración del primero.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Journal of Nursing Education (2023), a través de PubMed",
      title:
        "Evaluating the effectiveness of a virtual mock interview for health professions students",
      url: "https://pubmed.ncbi.nlm.nih.gov/37561904/",
      note: "Revisado por pares. 19 estudiantes, cuestionarios antes y después, sin grupo de control.",
    },
    {
      by: "Powell y Bonaccio, CERIC",
      title: "Understanding interview anxiety: causes, coping and consequences",
      url: "https://cannexus.ceric.ca/download/378/en/2735/deborah-powell-silvia-bonaccio-understanding-interview-anxiety-causes-coping-and-consequences.pdf",
      note: "Presentación de las investigadoras. La correlación procede del metaanálisis de 2018 de Powell, Stanley y Brown.",
    },
    {
      by: "Tross y Maurer (2008), Journal of Occupational and Organizational Psychology 81",
      title:
        "The effect of coaching interviewees on subsequent interview performance in structured experience-based interviews",
      url: "https://doi.org/10.1348/096317907X248653",
      note: "Revisado por pares.",
    },
    {
      by: "Northwestern University Student Affairs Assessment (2014)",
      title: "Mock interview learning assessment 2013-2014",
      url: "https://www.northwestern.edu/studentaffairs/assessment/images/mock-interview-learning-assessment2013-2014.pdf",
      note: "Informe interno de la universidad, no revisado por pares.",
    },
    {
      by: "Sackett, Zhang, Berry y Lievens (2022), Journal of Applied Psychology 107(11)",
      title: "Revisiting meta-analytic estimates of validity in personnel selection",
      url: "https://doi.org/10.1037/apl0000994",
      note: "Metaanálisis revisado por pares.",
    },
  ],
};

export default page;
