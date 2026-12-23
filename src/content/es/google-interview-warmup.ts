import type { PageContent } from "../types";

const page: PageContent = {
  title: "Alternativa a Google Interview Warmup tras su cierre",
  description:
    "Google retiró Interview Warmup en abril de 2026. Aquí tienes qué hacía, en qué era mejor y una forma gratuita de seguir practicando respuestas en voz alta.",
  h1: "Alternativa a Google Interview Warmup",
  lead: "Google retiró Interview Warmup en abril de 2026. Si lo usabas para ensayar respuestas de entrevista en voz alta, esta página explica qué hacía, qué hacía mejor que nosotros y cómo seguir practicando gratis.",
  closing: "La primera ronda no requiere registro. Dura unos diez minutos.",
  blocks: [
    { t: "h2", text: "Qué pasó con Interview Warmup" },
    {
      t: "p",
      text: "Interview Warmup se lanzó en 2022 como parte de Grow with Google. Era gratuito, funcionaba en el navegador y no pedía iniciar sesión. Google lo cerró en abril de 2026 sin apenas anunciarlo, y desde entonces su dirección redirige a un artículo con consejos para entrevistas.",
    },
    {
      t: "p",
      text: "Elegías un área, te mostraba una pregunta y respondías hablando o escribiendo. Transcribía la respuesta y señalaba patrones: los términos relacionados con el puesto que usabas, las palabras que más repetías y los temas que tocabas. No te puntuaba y no hacía una segunda pregunta sobre tu respuesta.",
    },

    { t: "h2", text: "Interview Warmup y {brand}, lado a lado" },
    {
      t: "table",
      head: ["", "Interview Warmup", "{brand}"],
      rows: [
        ["Estado", "Retirado en abril de 2026", "Disponible"],
        [
          "Precio",
          "Gratis, sin límites",
          "Cupo diario gratuito. Con {price} por 30 días se elimina el límite",
        ],
        ["Cuenta", "No hacía falta", "No hace falta para empezar"],
        ["Cómo respondes", "Hablando o escribiendo", "Hablando"],
        [
          "De dónde salen las preguntas",
          "Un conjunto fijo para cada área",
          "Tu currículum, la oferta de empleo y el puesto que escribes",
        ],
        ["Preguntas de seguimiento", "No", "Sí, basadas en lo que dijiste"],
        [
          "Comentarios",
          "Patrones en tu transcripción: términos relacionados con el puesto, palabras repetidas, temas tratados",
          "Una cita de cada respuesta, lo que faltó y una versión más sólida",
        ],
        [
          "Forma de hablar",
          "No se medía",
          "Ritmo, muletillas, pausas y tiempo hasta empezar",
        ],
        [
          "Entrevistador",
          "Preguntas mostradas en pantalla",
          "Una voz, en tres estilos, de amable a exigente",
        ],
      ],
    },
    {
      t: "p",
      text: "La columna de Interview Warmup describe la herramienta tal como era antes de cerrar. Comprobado el 16 de diciembre de 2026.",
    },

    { t: "h2", text: "En qué era mejor Interview Warmup" },
    {
      t: "ul",
      items: [
        "No tenía límite de uso ni nada que pagar, nunca.",
        "Podías escribir. Eso le venía bien a quien practicaba en una sala compartida o en el trabajo.",
        "Era tranquilo. Sin preguntas de seguimiento ni puntuación, era un primer paso fácil para quien nunca había practicado en voz alta.",
        "Sus conjuntos de preguntas coincidían con las áreas de los Google Career Certificates, lo que ayudaba a quienes terminaban uno de esos cursos.",
      ],
    },

    { t: "h2", text: "Lo que tienes aquí y allí no había" },
    {
      t: "p",
      text: "La diferencia principal es la pregunta de seguimiento. Interview Warmup pasaba a otra cosa después de cada respuesta. Un entrevistador real no lo hace, y este tampoco: si das una respuesta vaga, la siguiente pregunta pide el detalle que omitiste.",
    },
    {
      t: "p",
      text: "Además, las preguntas salen de tu propio material. Añade tu currículum y la oferta de empleo, y el entrevistador pregunta por el trabajo que incluiste. La página del [simulacro de entrevista basado en el currículum](/ai-mock-interview-from-resume) muestra un ejemplo.",
    },
    {
      t: "p",
      text: "El informe va más allá de los patrones de palabras. Cita cada respuesta, indica lo que faltó y mide cómo hablaste. Mira [qué se mide](/voice-mock-interview) en una ronda hablada.",
    },

    { t: "h2", text: "Cómo pasar desde Interview Warmup" },
    {
      t: "ol",
      items: [
        "Abre la aplicación y elige un simulacro de entrevista. No necesitas una cuenta para empezar.",
        "Escribe el puesto. Si usabas las preguntas generales de Warmup, empieza con el entrevistador Amable (Friendly) y la ronda de tres preguntas, que es lo más parecido a lo que conoces.",
        "Permite el uso del micrófono y responde en voz alta.",
        "Lee el informe y después repite tu respuesta más floja.",
      ],
    },

    { t: "h2", text: "Cuándo te conviene más otra cosa" },
    {
      t: "p",
      text: "Si quieres escribir tus respuestas, usa un asistente de chat general y pídele que te entreviste. Si quieres a una persona al otro lado, los sitios de práctica entre pares te emparejan con otro candidato. Esta herramienta es para quien quiere hablar, que le insistan sobre sus respuestas y ver el resultado por escrito.",
    },

    { t: "h2", text: "Preguntas" },
    {
      t: "faq",
      items: [
        {
          q: "¿Va a volver Google Interview Warmup?",
          a: "Google no lo ha dicho. Desde el cierre, la antigua dirección de la herramienta lleva a un artículo general con consejos para entrevistas.",
        },
        {
          q: "¿Interview Warmup era gratis?",
          a: "Sí. Era gratuito, funcionaba en el navegador y no pedía iniciar sesión.",
        },
        {
          q: "¿Qué recomendó Google en su lugar?",
          a: "Según las noticias sobre el cierre, Google remitió a la gente a Gemini. Gemini puede hacerte preguntas de entrevista si se lo pides, pero tienes que montar la práctica tú mismo cada vez.",
        },
        {
          q: "¿{brand} es gratis como lo era Interview Warmup?",
          a: "Tiene un cupo diario gratuito que cubre simulacros de entrevista completos y se renueva cada día. Interview Warmup no tenía ningún límite, así que solo por precio era la mejor opción.",
        },
        {
          q: "¿Puedo escribir mis respuestas?",
          a: "No. Aquí las respuestas se dicen en voz alta. Si lo que te gustaba de Interview Warmup era escribir, un asistente de chat general es el sustituto más parecido.",
        },
      ],
    },
  ],
};

export default page;
