import type { PageContent } from "../types";

const page: PageContent = {
  title: "Alternativa a Final Round AI para practicar entrevistas",
  description:
    "Qué hace Final Round AI, cuánto cuesta y en qué difiere {brand}: práctica antes de la entrevista, sin copiloto en vivo. Y cuándo conviene Final Round AI.",
  h1: "Alternativa a Final Round AI para practicar entrevistas",
  lead: "Final Round AI es conocido sobre todo por su Interview Copilot, que escucha una entrevista en vivo y muestra en pantalla respuestas sugeridas. {brand} hace una sola cosa: práctica hablada antes de la entrevista, con preguntas de seguimiento y un informe. Si lo que quieres es practicar, esta página compara los dos y dice en qué casos Final Round AI es la mejor opción.",
  closing: "La primera ronda de práctica es gratis y no pide tarjeta. Dura unos diez minutos.",
  blocks: [
    { t: "h2", text: "Qué es Final Round AI" },
    {
      t: "p",
      text: "Final Round AI vende un paquete de tres herramientas. Su propia página de precios incluye Interview Copilot para asistencia durante entrevistas en vivo, AI Mock Interview para sesiones de práctica y Career Coach.[^1] El Copilot es el producto por el que se le conoce: escucha al entrevistador durante una llamada real y muestra respuestas sugeridas mientras hablas. La ficha del producto en G2 dice que funciona en segundo plano durante las entrevistas, también mientras compartes pantalla.[^2]",
    },
    {
      t: "p",
      text: "Quienes lo reseñan suelen separar las dos mitades. El modo de simulacro de entrevista se describe en general como útil para una preparación estructurada. Las críticas van al Copilot en vivo, sobre todo por si usarlo es honesto y por si se puede detectar.[^3]",
    },

    { t: "h2", text: "Final Round AI y {brand}, lado a lado" },
    {
      t: "table",
      head: ["", "Final Round AI", "{brand}"],
      rows: [
        [
          "Uso principal",
          "Ayuda durante una entrevista en vivo, además de práctica",
          "Práctica antes de la entrevista",
        ],
        ["Asistencia en entrevistas en vivo", "Sí, Interview Copilot", "No"],
        ["Simulacros de entrevista", "Sí", "Sí, hablados, con preguntas de seguimiento"],
        ["Preguntas a partir de tu currículum y de la oferta de empleo", "No se compara aquí", "Sí"],
        [
          "Comentarios",
          "No se compara aquí",
          "Una cita de cada respuesta, lo que faltó, una versión más sólida, y ritmo, muletillas y pausas",
        ],
        [
          "Precio",
          "Su propia página indica $90 al mes, $60 al mes con facturación trimestral o $25 al mes con facturación anual ($300 al año)",
          "Cupo diario gratuito. Con {price} por 30 días se elimina el límite",
        ],
        ["Renovación", "Suscripción", "Un solo pago. No se renueva solo"],
        [
          "Idiomas para practicar",
          "No se compara aquí",
          "Ocho, con un entrevistador con voz en inglés",
        ],
      ],
    },
    {
      t: "p",
      text: 'Los precios son los de la propia página de precios de Final Round AI.[^1] Un competidor que revisó la página de pago en septiembre de 2026 informó de un precio mensual más alto, de $150,[^4] así que confirma la cifra actual en finalroundai.com antes de pagar. Las filas marcadas con "no se compara aquí" son las que no pudimos verificar con fuentes públicas. Comprobado el 21 de diciembre de 2026.',
    },

    { t: "h2", text: "Durante la entrevista o antes de ella" },
    {
      t: "p",
      text: "El Copilot da respuestas mientras la entrevista está en curso. Con {brand} practicas antes, hasta que puedes responder sin ayuda.",
    },
    {
      t: "p",
      text: "Usar asistencia en vivo tiene un riesgo que debes valorar tú. Ha habido empleadores que han señalado en público a candidatos que, según creían, leían respuestas generadas por IA,[^5] y las empresas que venden detección de trampas publican guías para reconocer herramientas concretas.[^3] Se debate si es aceptable recibir ayuda no declarada durante una entrevista.[^6] Una reseña dice que la gran mayoría de los empleadores lo trata como una presentación engañosa del candidato.[^3]",
    },
    {
      t: "p",
      text: "La práctica no tiene ese riesgo, y lo que aprendes te acompaña a la siguiente entrevista, también si es presencial.",
    },

    { t: "h2", text: "En qué casos Final Round AI es la mejor opción" },
    {
      t: "ul",
      items: [
        "Quieres ayuda durante la propia entrevista. {brand} no ofrece eso.",
        "Quieres orientación y práctica con una sola suscripción. Final Round AI incluye un Career Coach junto con sus otras herramientas.[^1]",
      ],
    },

    { t: "h2", text: "En qué casos encaja mejor {brand}" },
    {
      t: "ul",
      items: [
        "Quieres responder mejor y estás dispuesto a practicar para conseguirlo.",
        "Quieres preguntas hechas a partir de tu propio currículum. Mira el [simulacro de entrevista basado en el currículum](/ai-mock-interview-from-resume).",
        "Quieres que te exijan. El entrevistador repregunta cuando una respuesta es vaga, como hace uno real.",
        "Quieres cifras sobre cómo hablas. Mira [qué mide una ronda por voz](/voice-mock-interview).",
        "No quieres una suscripción. Premium es un único pago de {price} por 30 días.",
      ],
    },

    { t: "h2", text: "Una ronda de práctica, paso a paso" },
    {
      t: "ol",
      items: [
        "Abre la aplicación y elige un simulacro de entrevista. No necesitas una cuenta para empezar.",
        "Escribe el puesto, añade tu currículum y pega la oferta de empleo.",
        "Elige un entrevistador y una duración: 3, 5 o 7 preguntas.",
        "Responde en voz alta. Cuando una respuesta sea vaga, espera una pregunta de seguimiento.",
        "Lee el informe y repite tu respuesta más floja.",
      ],
    },
    {
      t: "p",
      text: "Para saber qué preguntas practicar primero, mira las [preguntas de entrevista conductual](/guides/behavioral-interview-questions) y las [preguntas de entrevista de trabajo para practicar](/guides/mock-interview-questions).",
    },

    { t: "h2", text: "Preguntas" },
    {
      t: "faq",
      items: [
        {
          q: "¿Final Round AI es gratis?",
          a: "Su página de precios solo incluye planes de pago.[^1] Consulta el sitio por si hay alguna oferta de prueba vigente.",
        },
        {
          q: "¿Final Round AI es legítimo?",
          a: "Sí. Es una empresa real con un producto que funciona, y dice haber recaudado $6.88 millones en capital de riesgo.[^7] El desacuerdo entre quienes lo reseñan está en el uso del Copilot en vivo en las entrevistas y en la facturación.",
        },
        {
          q: "¿{brand} tiene un copiloto de entrevistas?",
          a: "No. Es una herramienta de práctica. Nada se ejecuta durante tu entrevista real.",
        },
        {
          q: "¿Puede notar un entrevistador que alguien usa un asistente de IA en vivo?",
          a: "A veces. Una reseña recoge casos en los que la ventana superpuesta se vio al compartir pantalla.[^3] Ninguna herramienta puede prometer que no se notará.",
        },
        {
          q: "¿Cuál es más barato?",
          a: "{brand}. Es gratis dentro de un cupo diario, y cuesta {price} por 30 días sin cupo. El precio más bajo que indica Final Round AI es $25 al mes, que se pagan como $300 por el año.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Final Round AI",
      title: "Final Round AI pricing",
      url: "https://www.finalroundai.com/blog/final-round-ai-pricing",
      note: "Página de la propia empresa.",
    },
    {
      by: "G2",
      title: "Final Round AI reviews",
      url: "https://www.g2.com/products/final-round-ai/reviews",
      note: "Descripción del producto facilitada por el proveedor, con reseñas de usuarios.",
    },
    {
      by: "Loopcv",
      title: "Final Round AI review: pricing, detection risk, and honest verdict",
      url: "https://blog.loopcv.pro/final-round-ai-review/",
      note: "Reseña de un tercero, otra empresa de búsqueda de empleo.",
    },
    {
      by: "OphyAI (2026)",
      title: "Final Round AI pricing 2026",
      url: "https://ophyai.com/blog/career-advice/final-round-ai-pricing",
      note: "Publicado por un competidor. Recoge los precios vistos el 29 de septiembre de 2026.",
    },
    {
      by: "Fortune (23 de octubre de 2024)",
      title:
        "Elon Musk's xAI cofounder calls out cheating interviewee, and now employers are outing the AI tools being abused by savvy job seekers",
      url: "https://fortune.com/2024/10/23/elon-musks-xai-cofounder-calls-out-cheating-interviewee-and-now-employers-are-outing-the-ai-tools-being-abused-by-savvy-job-seekers/",
    },
    {
      by: "Built In",
      title: "The AI job interview cheating debate",
      url: "https://builtin.com/articles/ai-job-interview-cheating-debate",
    },
    {
      by: "Final Round AI",
      title: "Is Final Round AI legit?",
      url: "https://www.finalroundai.com/blog/is-final-round-ai-legit",
      note: "Página de la propia empresa.",
    },
  ],
};

export default page;
