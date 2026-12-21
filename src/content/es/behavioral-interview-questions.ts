import type { PageContent } from "../types";

const page: PageContent = {
  title: "Preguntas de entrevista conductual y respuestas de ejemplo",
  description:
    "30 preguntas de entrevista conductual agrupadas por competencia, cuatro respuestas de ejemplo en formato STAR y las repreguntas probables. Con fuentes.",
  h1: "Preguntas de entrevista conductual (behavioral) y sus respuestas",
  lead: `Las behavioral interview questions (preguntas de entrevista conductual o de comportamiento) preguntan qué hiciste en una situación real, y suelen empezar con "tell me about a time" (háblame de una ocasión en que). Abajo hay 30 agrupadas por la competencia que se evalúa, cuatro respuestas de ejemplo y las preguntas de seguimiento con las que los entrevistadores las comprueban.`,
  closing:
    "Elige cinco y respóndelas en voz alta. El entrevistador hará las preguntas de seguimiento que una lista no puede hacer.",
  blocks: [
    { t: "h2", text: "Qué es una pregunta conductual" },
    {
      t: "p",
      text: `Una pregunta conductual pide un hecho concreto del pasado: "Tell me about a time you missed a deadline" (háblame de una ocasión en que incumpliste un plazo). Una pregunta situacional pregunta qué harías: "What would you do if you were about to miss a deadline?" (¿qué harías si estuvieras a punto de incumplir un plazo?). La primera comprueba lo que has hecho; la segunda, lo que dices que harías.`,
    },
    {
      t: "p",
      text: "Un metaanálisis que comparó los dos tipos encontró que las preguntas sobre conducta pasada predecían el rendimiento laboral mejor que las situacionales cuando las respuestas se puntuaban con escalas de valoración definidas, con validez de 0.63 y 0.47.[^1] Las entrevistas estructuradas hechas con este tipo de preguntas son el mejor predictor del rendimiento laboral entre los métodos de selección habituales.[^2]",
    },

    { t: "h2", text: "30 preguntas de entrevista conductual por competencia" },
    {
      t: "table",
      head: ["Competencia", "Preguntas"],
      rows: [
        [
          "Trabajo en equipo",
          "Tell me about a time you worked with someone difficult (háblame de una ocasión en que trabajaste con alguien difícil). Describe a team project that went well and your part in it (describe un proyecto de equipo que salió bien y tu parte en él). Tell me about a time you helped a teammate who was struggling (háblame de una ocasión en que ayudaste a un compañero que tenía dificultades). Describe a time you disagreed with your team's decision (describe una ocasión en que no estuviste de acuerdo con la decisión de tu equipo).",
        ],
        [
          "Conflicto",
          "Tell me about a disagreement with your manager (háblame de un desacuerdo con tu jefe). Describe a time you had to give difficult feedback (describe una ocasión en que tuviste que hacer un comentario difícil). Tell me about a time you received criticism you thought was unfair (háblame de una ocasión en que recibiste una crítica que te pareció injusta). Describe a conflict between two colleagues that you helped resolve (describe un conflicto entre dos compañeros que ayudaste a resolver).",
        ],
        [
          "Liderazgo",
          "Tell me about a time you led without formal authority (háblame de una ocasión en que lideraste sin autoridad formal). Describe a time you had to motivate others (describe una ocasión en que tuviste que motivar a otros). Tell me about a decision you made that was unpopular (háblame de una decisión impopular que tomaste). Describe a time you delegated something important (describe una ocasión en que delegaste algo importante).",
        ],
        [
          "Resolución de problemas",
          "Tell me about the hardest problem you have solved (háblame del problema más difícil que has resuelto). Describe a time you had to decide with incomplete information (describe una ocasión en que tuviste que decidir con información incompleta). Tell me about a time you found the root cause of a recurring issue (háblame de una ocasión en que encontraste la causa de fondo de un problema recurrente). Describe a time your first solution did not work (describe una ocasión en que tu primera solución no funcionó).",
        ],
        [
          "Fracaso y aprendizaje",
          "Tell me about a time you failed (háblame de una ocasión en que fracasaste). Describe a mistake you made and how you handled it (describe un error que cometiste y cómo lo gestionaste). Tell me about a time you missed a deadline (háblame de una ocasión en que incumpliste un plazo). Describe feedback that changed how you work (describe un comentario que cambió tu forma de trabajar).",
        ],
        [
          "Presión y prioridades",
          "Tell me about a time you had too much to do (háblame de una ocasión en que tenías demasiado que hacer). Describe a time priorities changed suddenly (describe una ocasión en que las prioridades cambiaron de repente). Tell me about working under a tight deadline (háblame de trabajar con un plazo ajustado). Describe a time you had to say no (describe una ocasión en que tuviste que decir que no).",
        ],
        [
          "Iniciativa",
          "Tell me about something you improved without being asked (háblame de algo que mejoraste sin que te lo pidieran). Describe a time you learned a new skill quickly (describe una ocasión en que aprendiste rápido una habilidad nueva). Tell me about a goal you set and reached (háblame de un objetivo que te pusiste y alcanzaste).",
        ],
        [
          "Clientes y partes interesadas",
          "Tell me about a time you dealt with an unhappy customer (háblame de una ocasión en que atendiste a un cliente descontento). Describe a time you had to explain something technical to a non-technical person (describe una ocasión en que tuviste que explicar algo técnico a una persona no técnica). Tell me about a time you persuaded someone to change their mind (háblame de una ocasión en que convenciste a alguien de cambiar de opinión).",
        ],
      ],
    },

    { t: "h2", text: "Cómo responder: STAR" },
    {
      t: "p",
      text: "La estructura habitual es STAR: situation, task, action y result (situación, tarea, acción y resultado). DDI afirma que introdujo el formato en 1974 con su sistema de entrevistas Targeted Selection.[^3] Sé breve con la situación y la tarea, y dedica la mayor parte de la respuesta a lo que hiciste. Una guía sitúa la acción en hasta el 60% del tiempo que hablas.[^4] El método completo, con una plantilla, está en la [guía del método STAR](/guides/star-method).",
    },

    { t: "h2", text: "Respuestas de ejemplo" },
    {
      t: "h3",
      text: "Tell me about a time you disagreed with your manager (háblame de una ocasión en que no estuviste de acuerdo con tu jefe)",
    },
    {
      t: "answer",
      text: `"My manager wanted to launch a pricing page on a Friday before a holiday week. I was the only engineer who would be on call, and I thought the risk was too high. I wrote up what could break and how long each fix would take, and asked for fifteen minutes to walk through it. We agreed to launch on the Tuesday with a feature flag. Two bugs came up that day, and both were fixed within the hour because the team was in the office."\n\n(Mi jefe quería lanzar una página de precios un viernes, justo antes de una semana de vacaciones. Yo era el único ingeniero que iba a estar de guardia y me pareció que el riesgo era demasiado alto. Puse por escrito qué podía fallar y cuánto se tardaría en arreglar cada cosa, y pedí quince minutos para repasarlo juntos. Acordamos lanzar el martes con un feature flag. Ese día aparecieron dos errores, y los dos se corrigieron en menos de una hora porque el equipo estaba en la oficina.)`,
    },
    { t: "h3", text: "Tell me about a time you failed (háblame de una ocasión en que fracasaste)" },
    {
      t: "answer",
      text: `"In my first year I estimated a data migration at two weeks without checking the legacy schema. It took six, and it delayed another team's release. I told both managers in week two, as soon as I knew, and we cut the scope so the other team could ship. Since then I spend a day investigating before I give any estimate longer than a week, and I state what I have not checked."\n\n(En mi primer año estimé una migración de datos en dos semanas sin revisar el esquema heredado. Llevó seis y retrasó el lanzamiento de otro equipo. Avisé a los dos jefes en la segunda semana, en cuanto lo supe, y recortamos el alcance para que el otro equipo pudiera lanzar. Desde entonces dedico un día a investigar antes de dar cualquier estimación de más de una semana, y digo qué es lo que no he comprobado.)`,
    },
    {
      t: "h3",
      text: "Describe a time you led without authority (describe una ocasión en que lideraste sin autoridad)",
    },
    {
      t: "answer",
      text: `"Our on-call handovers were verbal, and incidents kept getting dropped between shifts. I had no say over the other teams' processes. I wrote a one-page handover template, used it myself for a month, and shared the two incidents it had caught. Three other teams adopted it within the quarter, and dropped incidents went from about four a month to one."\n\n(Los traspasos de guardia se hacían de palabra, y entre un turno y otro se seguían perdiendo incidencias. Yo no tenía voz en los procesos de los otros equipos. Escribí una plantilla de traspaso de una página, la usé yo durante un mes y compartí las dos incidencias que había detectado. Otros tres equipos la adoptaron ese trimestre, y las incidencias perdidas pasaron de unas cuatro al mes a una.)`,
    },
    {
      t: "h3",
      text: "Tell me about a time you worked under pressure (háblame de una ocasión en que trabajaste bajo presión)",
    },
    {
      t: "answer",
      text: `"A client moved a demo forward by a week while two of our five people were on leave. I listed every remaining task, marked the four the demo could not run without, and told the client which three features would be shown as mock-ups. We delivered those four working, the demo went ahead, and the client signed the next phase."\n\n(Un cliente adelantó una semana una demo cuando dos de las cinco personas del equipo estaban de permiso. Hice una lista de todas las tareas pendientes, marqué las cuatro sin las que la demo no podía funcionar y le dije al cliente qué tres funciones se mostrarían como maquetas. Entregamos esas cuatro funcionando, la demo se hizo y el cliente firmó la fase siguiente.)`,
    },
    {
      t: "p",
      text: "Son ejemplos para mostrar la forma. Tus respuestas deben usar tus propios hechos y cifras.",
    },

    { t: "h2", text: "Las preguntas de seguimiento que ponen a prueba una respuesta conductual" },
    {
      t: "p",
      text: "Una historia preparada es fácil de contar. Los entrevistadores la comprueban con preguntas de sondeo, que la principal revisión de la investigación sobre entrevistas estructuradas trata como un tema aparte.[^5] Espera algunas de estas:",
    },
    {
      t: "ul",
      items: [
        "What was your part, separate from the team's? (¿cuál fue tu parte, aparte de la del equipo?)",
        "What did you consider and reject? (¿qué opciones valoraste y descartaste?)",
        "How did you know it worked? (¿cómo supiste que había funcionado?)",
        "What would you do differently? (¿qué harías de otra manera?)",
        "What did the other person think of the outcome? (¿qué le pareció el resultado a la otra persona?)",
      ],
    },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "We had a conflict about the design, but we talked it through and found a compromise.\n\n(Tuvimos un conflicto por el diseño, pero lo hablamos y llegamos a un punto intermedio.)",
        },
        {
          who: "i",
          text: "What exactly did you say to them?\n\n(¿Qué les dijiste exactamente?)",
        },
      ],
      caption: `"We talked it through" (lo hablamos) esconde la acción. Di qué dijiste o qué hiciste.`,
    },

    { t: "h2", text: "Cómo prepararte" },
    {
      t: "ol",
      items: [
        "Escribe seis historias de los últimos tres años: un conflicto, un fracaso, un éxito, una ocasión en que lideraste, una bajo presión y una en que aprendiste algo.",
        "En cada una, anota la cifra que muestra el resultado.",
        "Asigna las historias a las ocho competencias de arriba. Seis buenas historias cubren la mayoría de las 30 preguntas.",
        "Di cada una en voz alta en menos de dos minutos. Un [simulacro de entrevista por voz](/voice-mock-interview) te las pregunta y repregunta.",
      ],
    },
    {
      t: "p",
      text: "Para las preguntas propias de la ronda de RR. HH., mira las [preguntas de entrevista de RR. HH.](/guides/hr-interview-questions).",
    },

    { t: "h2", text: "Preguntas" },
    {
      t: "faq",
      items: [
        {
          q: "¿Qué son las preguntas de entrevista conductual?",
          a: `Preguntas sobre cómo actuaste en una situación concreta del pasado. Suelen empezar con "tell me about a time" (háblame de una ocasión en que) o "describe a situation where" (describe una situación en la que).`,
        },
        {
          q: "¿Cuánto debe durar una respuesta conductual?",
          a: "De uno a dos minutos. Si te alargas más, el entrevistador pierde el hilo y no dejas sitio para las preguntas de seguimiento.",
        },
        {
          q: "¿Y si no tengo experiencia laboral?",
          a: "Usa proyectos de la universidad, prácticas, voluntariado o trabajos a tiempo parcial. El entrevistador se fija en cómo actuaste, y en un proyecto en grupo también hay conflictos, plazos y fracasos.",
        },
        {
          q: "¿Puedo usar la misma historia para más de una pregunta?",
          a: "Sí, en entrevistas distintas. En una misma entrevista, usa una historia diferente cada vez para que el entrevistador vea más de tu experiencia.",
        },
        {
          q: "¿Está bien hablar de un fracaso real?",
          a: "Sí, y es lo que se espera. Elige uno en el que la causa fuera tuya, el daño fuera limitado y después cambiaras algo.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Taylor y Small (2002), Journal of Occupational and Organizational Psychology 75",
      title:
        "Asking applicants what they would do versus what they did do: a meta-analytic comparison of situational and past behaviour employment interview questions",
      url: "https://doi.org/10.1348/096317902320369712",
      note: "Metaanálisis revisado por pares.",
    },
    {
      by: "Sackett, Zhang, Berry y Lievens (2022), Journal of Applied Psychology 107(11)",
      title: "Revisiting meta-analytic estimates of validity in personnel selection",
      url: "https://doi.org/10.1037/apl0000994",
      note: "Metaanálisis revisado por pares.",
    },
    {
      by: "DDI",
      title: "STAR method",
      url: "https://www.ddi.com/solutions/behavioral-interviewing/star-method",
      note: "La versión de la propia empresa sobre el origen del método.",
    },
    {
      by: "Built In",
      title: "How to use the STAR interview method to land a job",
      url: "https://builtin.com/articles/star-method",
    },
    {
      by: "Levashina, Hartwell, Morgeson y Campion (2014), Personnel Psychology 67",
      title:
        "The structured employment interview: narrative and quantitative review of the research literature",
      url: "https://doi.org/10.1111/peps.12052",
      note: "Revisión bibliográfica, revisada por pares.",
    },
  ],
};

export default page;
