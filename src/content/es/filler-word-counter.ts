import type { PageContent } from "../types";

const page: PageContent = {
  title: "Contador de muletillas en inglés: gratis y sin registro",
  description:
    "Pega una transcripción o habla por el micrófono y cuenta cada um, like y you know. Gratis, funciona en tu navegador y no necesita cuenta.",
  h1: "Contador de muletillas",
  lead: "Pega una transcripción, o pulsa Hablar y habla. El contador marca cada um, uh, like y you know (las muletillas del inglés, parecidas a «eh», «este», «o sea» y «¿sabes?») y te dice cuántas usaste por cada 100 palabras. Es gratis y no necesita cuenta.",
  closing:
    "El contador muestra cuántas muletillas usaste. Un simulacro de entrevista muestra qué preguntas las provocan.",
  blocks: [
    { t: "tool", id: "filler-counter" },

    { t: "h2", text: "Cómo usarlo" },
    {
      t: "ol",
      items: [
        `Elige una pregunta de entrevista que esperes, como "tell me about yourself" (háblame de ti), y pulsa Hablar. Responde durante un minuto más o menos y pulsa Detener.`,
        "Lee el texto marcado. Lo resaltado en color sólido son muletillas. Las palabras subrayadas son las que debes revisar tú.",
        "Responde otra vez a la misma pregunta y compara los dos recuentos.",
      ],
    },
    {
      t: "p",
      text: "Si ya tienes una transcripción de la grabación de una reunión o de una sesión de práctica, pégala.",
    },

    { t: "h2", text: "Qué cuenta como muletilla" },
    {
      t: "p",
      text: "Una muletilla es un sonido o una palabra que te guarda el turno mientras decides qué decir a continuación. El contador las separa en dos grupos.",
    },
    {
      t: "ul",
      items: [
        "Se cuentan siempre: um, uh, er, hmm, you know, I mean, basically, literally y actually (sonidos de duda como «eh» o «mmm», y expresiones como «ya sabes», «o sea», «básicamente», «literalmente» y «en realidad»).",
        `Se marcan para que las revises: like, so, right, well, just, kind of y sort of (parecidas a «o sea», «entonces», «¿verdad?», «bueno», «solo» y «más o menos»). Muchas veces son palabras normales. "I like the role" (me gusta el puesto) no tiene ninguna muletilla, y "it was, like, really hard" (fue, o sea, muy difícil) sí.`,
      ],
    },
    {
      t: "p",
      text: "El segundo grupo queda fuera del recuento principal para que las frases normales no inflen la cifra.",
    },

    { t: "h2", text: "Cómo usar menos" },
    {
      t: "p",
      text: "Las muletillas salen cuando la boca va por delante del pensamiento. Empezar cada respuesta más despacio resuelve la mayor parte.",
    },
    {
      t: "ul",
      items: [
        "Haz una pausa donde iría la muletilla. Un segundo de silencio a ti se te hace largo y a quien escucha le suena normal.",
        `Decide tu primera frase antes de abrir la boca. Muchas respuestas empiezan con "so, um" (algo como «entonces, eh») solo porque quien habla arrancó antes de elegir una dirección.`,
        "Encuentra tu hábito principal. La lista de arriba suele mostrar una sola palabra que causa casi todo el daño, y esa palabra es más fácil de dejar que las muletillas en general.",
        "Practica las respuestas que vas a dar. Las muletillas se acumulan en las preguntas que nunca has respondido en voz alta.",
      ],
    },
    {
      t: "p",
      text: "Un [simulacro de entrevista por voz](/voice-mock-interview) cuenta las muletillas de cada respuesta y las indica por minuto, junto con tu ritmo y tus pausas, para que veas qué preguntas las causan.",
    },

    { t: "h2", text: "Preguntas" },
    {
      t: "faq",
      items: [
        { q: "¿El contador es gratis?", a: "Sí. No hay cuenta ni límite." },
        {
          q: "¿Adónde va mi texto?",
          a: "El recuento se hace en tu navegador y esta página no sube lo que escribes o pegas. Si pulsas Hablar, el reconocimiento de voz de tu propio navegador convierte el audio en texto, y en Chrome ese paso usa los servidores de Google.",
        },
        {
          q: "¿Por qué se le escaparon algunos de mis um?",
          a: "El reconocimiento de voz suele omitir um y uh, porque está hecho para producir texto limpio. Las muletillas que son palabras, como like, you know y basically, sí se recogen de forma fiable. Para un recuento exacto de um y uh, pega una transcripción escrita palabra por palabra.",
        },
        {
          q: "¿Cuántas muletillas son demasiadas?",
          a: "No hay una cifra acordada. Unas pocas en una respuesta de dos minutos pasan desapercibidas. Lo que nota quien escucha es una muletilla al principio de cada frase, o la misma repetida. Compara tu recuento con tu propio intento anterior.",
        },
        {
          q: "¿Funciona en otros idiomas?",
          a: "Solo conoce las muletillas del inglés.",
        },
      ],
    },
  ],
};

export default page;
