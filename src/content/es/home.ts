import type { PageContent } from "../types";

// English: supplies the title and description of "/", which renders the landing
// page component. Other languages render this content as their home page.
const page: PageContent = {
  title: "Preparar entrevista de trabajo en inglés con IA, gratis",
  description:
    "Preparar entrevista de trabajo en inglés, en voz alta y con IA: pregunta según tu currículum y la oferta, repregunta y te muestra qué decir mejor.",
  h1: "Preparar entrevista de trabajo en inglés, en voz alta y con un entrevistador de IA",
  lead: "Responde hablando a un entrevistador de IA que hace preguntas de seguimiento de verdad. Prepara las preguntas a partir de tu currículum y de la oferta de empleo, y el informe posterior cita lo que dijiste y te muestra qué decir mejor.",
  blocks: [
    { t: "h2", text: "Cómo funciona" },
    {
      t: "ol",
      items: [
        "Escribe el puesto que buscas. Añade tu currículum y pega la oferta de empleo si los tienes.",
        "Elige un entrevistador: Amable (Friendly), Neutral o Exigente (Tough). Elige 3, 5 o 7 preguntas.",
        "Responde en voz alta. El entrevistador escucha y sigue preguntando a partir de lo que dices.",
        "Lee el informe. Está listo en cuanto termina la ronda.",
      ],
    },
    {
      t: "p",
      text: "Mira cómo transcurre un [simulacro de entrevista por voz](/voice-mock-interview) o cómo usa el entrevistador [tu currículum](/ai-mock-interview-from-resume).",
    },

    { t: "h2", text: "Qué muestra el informe" },
    {
      t: "ul",
      items: [
        "Para cada respuesta: una cita de lo que dijiste, lo que faltó y una versión más sólida hecha con tus propios datos.",
        "Tu ritmo al hablar en palabras por minuto, tus muletillas, tus pausas largas y cuánto tardaste en empezar cada respuesta.",
        "Dos o tres ejercicios cortos centrados en lo que salió mal.",
      ],
    },

    { t: "h2", text: "Qué puedes practicar" },
    {
      t: "table",
      head: ["Situación", "Qué obtienes"],
      rows: [
        [
          "Una entrevista de trabajo",
          "Una ronda completa con preguntas de seguimiento y un informe respuesta por respuesta.",
        ],
        [
          "Conversación cotidiana",
          "Una charla relajada, con notas sobre gramática, vocabulario y ritmo.",
        ],
        [
          "Presentar una idea",
          "Un oyente escéptico que plantea objeciones sobre la marcha.",
        ],
        [
          "Improvisar sin aviso",
          "Un tema al azar y sesenta segundos. La forma más fácil de empezar.",
        ],
        [
          "Explicar tu trabajo",
          "Revisiones de código, diseño de sistemas y depuración, explicados en voz alta.",
        ],
        [
          "Contar una historia",
          "Una consigna y noventa segundos para mantener la atención de alguien.",
        ],
      ],
    },

    { t: "h2", text: "Precios" },
    {
      t: "table",
      head: ["Plan", "Precio", "Qué incluye"],
      rows: [
        [
          "Gratis",
          "{free}",
          "Todos los modos de práctica y el informe completo, con un cupo diario que se renueva cada día.",
        ],
        [
          "Premium",
          "{price} por 30 días",
          "Sin límite diario. Pagas una vez y no se renueva solo.",
        ],
      ],
    },

    { t: "h2", text: "Guías y herramientas gratuitas" },
    {
      t: "ul",
      items: [
        '[Cómo responder a "tell me about yourself" (háblame de ti)](/guides/tell-me-about-yourself)',
        "[Preguntas y respuestas de la entrevista de RR. HH.](/guides/hr-interview-questions)",
        "[Preguntas de entrevista de trabajo para practicar](/guides/mock-interview-questions)",
        "[Qué es un simulacro de entrevista](/guides/what-is-a-mock-interview)",
        "[Muletillas en inglés: significado y lista](/guides/filler-words)",
        "[Cómo dejar de decir um (el «eh» del inglés)](/guides/how-to-stop-saying-um)",
        "[Contador de muletillas gratuito](/tools/filler-word-counter)",
        "[Alternativa a Google Interview Warmup](/alternatives/google-interview-warmup)",
      ],
    },

    { t: "h2", text: "Preguntas" },
    {
      t: "faq",
      items: [
        {
          q: "¿Qué necesito para empezar?",
          a: "Un micrófono y un navegador de escritorio actualizado. Chrome o Edge son los que mejor funcionan. Los auriculares ayudan, porque evitan que la voz del entrevistador se capte como si fuera la tuya.",
        },
        {
          q: "Me pongo muy nervioso. ¿Va a ser muy duro?",
          a: "Solo si lo pides. El entrevistador Amable es paciente y te deja tiempo para pensar. También puedes dejar las entrevistas para más adelante y empezar con un tema de un minuto o una conversación relajada.",
        },
        {
          q: "¿De dónde salen las preguntas?",
          a: "Del puesto que escribes, de la descripción del puesto que pegas y del currículum que subes. Con eso, el entrevistador prepara un plan breve y después sigue preguntando a partir de lo que digas en realidad.",
        },
        {
          q: "¿Quién escucha mis grabaciones?",
          a: "Tu voz se envía para transcribirla, y el texto se envía al modelo de IA para que redacte las respuestas y el informe. Las grabaciones que puedes volver a escuchar se quedan en la memoria de tu navegador y desaparecen cuando cierras la pestaña.",
        },
      ],
    },
  ],
};

export default page;
