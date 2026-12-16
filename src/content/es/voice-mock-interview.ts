import type { PageContent } from "../types";

const page: PageContent = {
  title: "Simulacro de entrevista por voz: practica en voz alta",
  description:
    "Un simulacro de entrevista que respondes hablando. El entrevistador habla, escucha y repregunta. El informe muestra tu ritmo, muletillas y pausas.",
  h1: "Simulacro de entrevista por voz: di tus respuestas en voz alta",
  lead: "Un simulacro de entrevista por voz es una entrevista de práctica que respondes hablando en lugar de escribir. Aquí el entrevistador habla, escucha tu respuesta y hace una pregunta de seguimiento basada en lo que dijiste. El informe muestra tu ritmo, tus muletillas y tus pausas junto a la transcripción.",
  blocks: [
    { t: "h2", text: "Qué pasa en una ronda" },
    {
      t: "ol",
      items: [
        "Escribes el puesto y añades tu currículum y la oferta de empleo si los tienes.",
        "El entrevistador hace la primera pregunta en voz alta.",
        "Respondes por el micrófono. No hay que pulsar nada entre turnos: detecta cuándo dejas de hablar.",
        "Sigue preguntando sobre tu respuesta o pasa a la siguiente pregunta prevista. Una ronda tiene 3, 5 o 7 preguntas previstas.",
        "El informe está listo cuando termina la ronda.",
      ],
    },

    { t: "h2", text: "Lo que hablar muestra y escribir esconde" },
    {
      t: "p",
      text: "Una respuesta escrita se puede corregir hasta que quede bien. Una respuesta hablada sale una sola vez, a la velocidad a la que hablas cuando estás nervioso.",
    },
    {
      t: "p",
      text: 'El ritmo es lo primero que esconde la escritura. Es habitual acelerar bajo presión sin darse cuenta, y una transcripción con tiempos lo muestra. Las muletillas son lo segundo, porque nadie escribe "um" (el sonido de duda del inglés, como «eh»). El [contador de muletillas](/tools/filler-word-counter) las cuenta en cualquier transcripción. Al hablar también se ve cómo empiezas: cuánto tardas en arrancar y si tu primera frase responde a la pregunta o le da vueltas.',
    },
    {
      t: "p",
      text: "Además, una respuesta que ya has dicho una vez en voz alta es más fácil de decir una segunda vez. Leer respuestas modelo no te da eso.",
    },

    { t: "h2", text: "Qué se mide" },
    {
      t: "p",
      text: "Estos datos salen de los tiempos de la grabación, así que son los mismos cada vez:",
    },
    {
      t: "table",
      head: ["Medida", "Qué es"],
      rows: [
        [
          "Ritmo",
          "Palabras por minuto mientras hablas, en cada respuesta y en conjunto.",
        ],
        [
          "Muletillas",
          "Un recuento por respuesta, y muletillas por minuto en toda la ronda.",
        ],
        ["Titubeos", "Pausas de 1.5 segundos o más en mitad de una respuesta."],
        [
          "Demora al empezar",
          "Cuánto tardaste en empezar después de que terminara la pregunta.",
        ],
        [
          "Claridad",
          "Qué seguridad tuvo el reconocimiento de voz sobre tus palabras. Una puntuación baja en una respuesta suele indicar que hablaste entre dientes o que había ruido de fondo.",
        ],
      ],
    },
    {
      t: "p",
      text: "Los comentarios escritos se apoyan en estas medidas. Para cada respuesta citan lo que dijiste, indican lo que faltó y dan una versión más sólida con tus propios datos.",
    },

    { t: "h2", text: "Tres entrevistadores" },
    {
      t: "p",
      text: "La misma respuesta vaga recibe una reacción distinta de cada uno.",
    },
    {
      t: "ul",
      items: [
        "Amable (Friendly). Cálido y paciente. Bueno para una primera ronda o para calmar los nervios.",
        "Neutral. Profesional y equilibrado. El más parecido a una entrevista real típica.",
        "Exigente (Tough). Escéptico y rápido. Interrumpe cuando divagas y cuestiona lo que afirmas.",
      ],
    },

    { t: "h2", text: "Cómo sacar más de cada ronda" },
    {
      t: "ul",
      items: [
        "Ponte de pie, o siéntate como lo harás en la entrevista real.",
        "Repite enseguida una respuesta floja en lugar de empezar una ronda nueva. En el segundo intento es donde se nota la mejora.",
        'Cuando notes que vas a decir "um", para y no digas nada. Una pausa de un segundo le suena bien a quien escucha.',
        "Usa tu currículum real. El [simulacro de entrevista basado en el currículum](/ai-mock-interview-from-resume) pregunta por el trabajo que incluiste.",
      ],
    },

    { t: "h2", text: "Preguntas" },
    {
      t: "faq",
      items: [
        {
          q: "¿Qué necesito?",
          a: "Un micrófono y un navegador de escritorio actualizado. Chrome o Edge son los que mejor funcionan. Los auriculares ayudan, porque evitan que la voz del entrevistador se capte como si fuera la tuya.",
        },
        {
          q: "¿El entrevistador me va a interrumpir?",
          a: "El entrevistador Exigente te corta cuando una respuesta divaga. El Amable y el Neutral esperan a que termines.",
        },
        { q: "¿Qué idiomas entiende?", a: "Inglés, hindi, japonés, coreano, portugués, español, alemán y francés. El entrevistador solo dice las preguntas en voz alta en inglés. En los demás idiomas, las preguntas aparecen como texto y tú respondes en voz alta." },
        {
          q: "¿Quién escucha mis grabaciones?",
          a: "Tu voz se envía para transcribirla, y el texto se envía al modelo de IA para que redacte las respuestas y el informe. Las grabaciones que puedes volver a escuchar se quedan en la memoria de tu navegador y desaparecen cuando cierras la pestaña.",
        },
        {
          q: "Me pongo muy nervioso al hablar. ¿Por dónde empiezo?",
          a: "Elige el entrevistador Amable y la ronda corta de tres preguntas. Si aun así es demasiado, la aplicación tiene un ejercicio de sesenta segundos sobre un tema, sin ningún entrevistador.",
        },
      ],
    },
  ],
};

export default page;
