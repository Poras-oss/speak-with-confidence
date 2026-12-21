import type { PageContent } from "../types";

const page: PageContent = {
  title: "Comprobador de respuestas STAR: gratis y sin registro",
  description:
    "Pega una respuesta de entrevista y mira si tiene situación, tarea, acción y resultado, cuánta es acción y cuánto dura al decirla. Gratis, en tu navegador.",
  h1: "Comprobador de respuestas STAR",
  lead: "Pega una respuesta de entrevista escrita en inglés. El comprobador marca qué frases se leen como situation, task, action y result (situación, tarea, acción y resultado), muestra qué parte de la respuesta es acción y calcula cuánto se tarda en decirla. Es gratis y no necesita cuenta.",
  closing:
    "El comprobador lee la estructura. Un simulacro de entrevista comprueba si la respuesta aguanta una pregunta de seguimiento.",
  blocks: [
    { t: "tool", id: "star-checker" },

    { t: "h2", text: "Cómo se usa" },
    {
      t: "ol",
      items: [
        'Escribe tu respuesta a una pregunta conductual, como "tell me about a time you failed" (háblame de una ocasión en que fracasaste).',
        "Pégala. Cada frase recibe la etiqueta de la parte a la que más se parece.",
        "Corrige lo que señala la lista de comprobación y vuelve a comprobar.",
        "Di la versión final en voz alta y cronométrate.",
      ],
    },

    { t: "h2", text: "Qué comprueba" },
    {
      t: "table",
      head: ["Comprobación", "Qué se da por bueno"],
      rows: [
        [
          "Las cuatro partes",
          "Al menos una frase de situación, una de tarea, una de acción y una de resultado.",
        ],
        ["Proporción de acción", "La mitad o más de las palabras están en frases de acción."],
        [
          "Una cifra en el resultado",
          "El resultado contiene un número: un porcentaje, una cantidad o un tiempo.",
        ],
        ['"I" antes que "we"', 'Dices "I" (yo) al menos tantas veces como "we" (nosotros).'],
        ["Longitud", "Entre 150 y 300 palabras, que son de uno a dos minutos al hablar."],
      ],
    },
    {
      t: "p",
      text: "Los objetivos siguen las pautas habituales para las respuestas STAR, explicadas en la [guía del método STAR](/guides/star-method).",
    },

    { t: "h2", text: "Qué no puede hacer" },
    {
      t: "p",
      text: "El comprobador funciona buscando palabras y expresiones. No entiende tu respuesta y no puede saber si la historia es buena, si el resultado impresiona o si contesta a la pregunta que te hicieron. Una frase puede recibir una etiqueta equivocada, sobre todo si mezcla dos partes. Toma las etiquetas como un aviso para releer, y fíate de tu propia lectura cuando no estés de acuerdo.",
    },
    {
      t: "p",
      text: "Para comentarios sobre el contenido, un [simulacro de entrevista por voz](/voice-mock-interview) hace la pregunta, repregunta sobre tu respuesta y escribe un informe que cita lo que dijiste.",
    },

    { t: "h2", text: "Preguntas" },
    {
      t: "faq",
      items: [
        { q: "¿Es gratis?", a: "Sí. No hay cuenta ni límite." },
        {
          q: "¿Adónde va mi respuesta?",
          a: "A ninguna parte. La comprobación se hace en tu navegador y esta página no sube lo que pegas.",
        },
        {
          q: "¿Funciona en otros idiomas?",
          a: "No. Solo reconoce palabras y expresiones en inglés.",
        },
        {
          q: "¿Con qué preguntas debería probarlo?",
          a: "Con cualquier pregunta sobre un hecho pasado. Hay una lista de 30 en la guía de [preguntas de entrevista conductual](/guides/behavioral-interview-questions).",
        },
      ],
    },
  ],
};

export default page;
