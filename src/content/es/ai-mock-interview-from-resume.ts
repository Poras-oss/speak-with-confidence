import type { PageContent } from "../types";

const page: PageContent = {
  title: "Simulacro de entrevista con IA a partir de tu currículum",
  description:
    "Sube tu currículum y pega la oferta. El entrevistador de IA pregunta por el trabajo que incluiste, repregunta y escribe un informe que cita lo que dijiste.",
  h1: "Un simulacro de entrevista hecho a partir de tu currículum",
  lead: "Sube tu currículum y pega la oferta de empleo. El entrevistador pregunta por el trabajo que incluiste, tú respondes en voz alta y él sigue preguntando a partir de lo que dices. El informe posterior te devuelve citadas tus propias palabras.",
  blocks: [
    { t: "h2", text: "Cómo funciona" },
    {
      t: "ol",
      items: [
        "Añade tu currículum en PDF o como archivo de texto. El archivo se lee en tu navegador.",
        "Escribe el puesto al que te presentas y pega la descripción del puesto. Antes de la primera pregunta, el entrevistador prepara un plan breve a partir del currículum y de la oferta en conjunto.",
        "Elige una duración y un entrevistador. Una ronda tiene 3, 5 o 7 preguntas previstas, lo que lleva unos 10, 15 o 25 minutos. Las preguntas de seguimiento se suman a esas.",
        "Responde en voz alta. Cuando termina la ronda recibes un informe de cada respuesta.",
      ],
    },

    { t: "h2", text: "Cómo suena una pregunta sobre tu currículum" },
    {
      t: "p",
      text: `Supón que tu currículum dice: "Reduced API response time by 40% by adding Redis caching" (reduje un 40% el tiempo de respuesta de la API añadiendo caché con Redis). Una lista de preguntas te pediría que describieras un reto técnico. Un entrevistador que ha leído tu currículum pregunta por esa línea.`,
    },
    {
      t: "talk",
      lines: [
        {
          who: "i",
          text: "You wrote that you cut API response time by 40 percent with Redis. What was slow before you started? (Escribiste que redujiste un 40 por ciento el tiempo de respuesta de la API con Redis. ¿Qué era lo que iba lento antes de que empezaras?)",
        },
        {
          who: "y",
          text: "We improved the pipeline a lot. The team added caching and it got faster. (Mejoramos mucho el pipeline. El equipo añadió caché y fue más rápido.)",
        },
        {
          who: "i",
          text: "That's the team's result. I asked about yours. What did you change, and how do you know it worked? (Ese es el resultado del equipo. Yo te pregunté por el tuyo. ¿Qué cambiaste tú y cómo sabes que funcionó?)",
        },
      ],
      caption:
        "Un ejemplo con el entrevistador Exigente (Tough). El Amable (Friendly) pide el mismo detalle con más suavidad.",
    },
    {
      t: "p",
      text: "La segunda pregunta es la que pilla desprevenida a la gente. Solo existe porque la primera respuesta fue vaga, así que no puedes prepararla memorizando un guion.",
    },

    { t: "h2", text: "Por qué practicar con tu propio currículum" },
    {
      t: "p",
      text: `Cada línea de un currículum es una afirmación, y un entrevistador real puede pedirte que respaldes cualquiera de ellas. Casi todo el mundo ha escrito "led", "improved" u "owned" (lideré, mejoré, fui responsable de) sobre algo que le costaría explicar durante dos minutos. Es mejor encontrar esas líneas aquí que en la entrevista.`,
    },
    {
      t: "p",
      text: "La oferta de empleo importa igual. Si el puesto pide una experiencia que tu currículum apenas muestra, espera una pregunta sobre esa carencia. Pegar la descripción del puesto es la forma en que el entrevistador la encuentra.",
    },

    { t: "h2", text: "Qué te da el informe" },
    {
      t: "ul",
      items: [
        "Para cada respuesta: una cita de lo que dijiste, lo que le faltó y una versión más sólida hecha con los datos que diste.",
        "Cifras medidas a partir de la grabación: ritmo al hablar en palabras por minuto, muletillas, pausas largas y cuánto tardaste en empezar cada respuesta.",
        "Dos o tres ejercicios cortos centrados en lo que salió mal, de 60 a 90 segundos cada uno.",
      ],
    },
    {
      t: "p",
      text: "Como cada observación va unida a una cita, puedes contrastar los comentarios con lo que dijiste y discrepar cuando se equivoquen.",
    },

    { t: "h2", text: "Prepara antes tu currículum" },
    {
      t: "p",
      text: "Para cada línea sobre la que esperas que te pregunten, ten tres cosas listas para decir en voz alta:",
    },
    {
      t: "ul",
      items: [
        "Una cifra, y cómo se midió.",
        "La parte que hiciste tú, separada de lo que hizo el equipo.",
        "Lo que harías de otra manera ahora.",
      ],
    },
    {
      t: "p",
      text: "Si la entrevista es hablada, la práctica también debería serlo. La página del [simulacro de entrevista por voz](/voice-mock-interview) explica qué cambia cuando respondes en voz alta.",
    },

    { t: "h2", text: "Preguntas" },
    {
      t: "faq",
      items: [
        {
          q: "¿Qué formatos de currículum funcionan?",
          a: "PDF, texto sin formato y Markdown. En un PDF se leen las seis primeras páginas. Un currículum escaneado que es solo una imagen no tiene texto que leer, así que expórtalo desde tu editor.",
        },
        {
          q: "¿Puedo practicar sin currículum?",
          a: "Sí. Escribe el puesto y el entrevistador preparará las preguntas a partir de eso y de la oferta de empleo, si pegas una. Las preguntas se ajustan más a ti cuando añades un currículum.",
        },
        {
          q: "¿Qué pasa con mi currículum?",
          a: "El archivo se lee en tu navegador y el texto se guarda en el almacenamiento de tu navegador para que no tengas que subirlo otra vez. El texto se envía al modelo de IA para que pueda redactar tus preguntas. Puedes quitarlo desde la pantalla de configuración en cualquier momento.",
        },
        {
          q: "¿Es gratis?",
          a: "Hay un cupo diario gratuito que se renueva cada día y cubre simulacros de entrevista completos. Premium cuesta {price} por 30 días, se paga una sola vez y elimina el límite diario.",
        },
        {
          q: "¿Sirve para puestos no técnicos?",
          a: "Sí. Las preguntas salen de tu currículum y de la oferta de empleo, así que un currículum de ventas, diseño u operaciones recibe preguntas sobre ese trabajo.",
        },
      ],
    },
  ],
};

export default page;
