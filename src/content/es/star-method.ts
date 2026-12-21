import type { PageContent } from "../types";

const page: PageContent = {
  title: "Método STAR para entrevistas: ejemplos y plantilla",
  description:
    "Qué es el método STAR, cuánto debe durar cada parte, una plantilla para rellenar, tres ejemplos resueltos y los errores que debilitan una respuesta STAR.",
  h1: "Método STAR para entrevistas: ejemplos y plantilla",
  lead: "El método STAR es una forma de responder a preguntas de entrevista sobre experiencias pasadas en cuatro partes: situation, task, action y result (situación, tarea, acción y resultado). Dedica unas dos frases a las dos primeras, la mayor parte del tiempo a la acción, y termina con un resultado que incluya una cifra.",
  closing:
    "Escribe una respuesta STAR y luego dila en voz alta ante un entrevistador que pregunta por lo que omitiste.",
  blocks: [
    { t: "h2", text: "Qué significa STAR" },
    {
      t: "table",
      head: ["Parte", "Qué decir", "Proporción de la respuesta"],
      rows: [
        [
          "Situation (situación)",
          "Dónde y cuándo ocurrió, en una o dos frases.",
          "Alrededor del 10%",
        ],
        ["Task (tarea)", "De qué eras responsable, o el objetivo.", "Alrededor del 10%"],
        [
          "Action (acción)",
          'Qué hiciste, paso a paso. Di "I" (yo), no "we" (nosotros).',
          "Alrededor del 60%",
        ],
        [
          "Result (resultado)",
          "Qué cambió, con una cifra, y qué aprendiste.",
          "Alrededor del 20%",
        ],
      ],
    },
    {
      t: "p",
      text: "Las proporciones son orientativas. Siguen el consejo habitual de que la acción ocupe la mayor parte de la respuesta, hasta el 60% del tiempo que hablas.[^1]",
    },

    { t: "h2", text: "De dónde viene el método" },
    {
      t: "p",
      text: "DDI, una consultora de liderazgo, afirma que introdujo STAR en 1974 como parte de Targeted Selection, su sistema de entrevistas conductuales.[^2] Las oficinas de orientación profesional de las universidades lo enseñan hoy a los candidatos como la forma habitual de estructurar una respuesta conductual.[^4]",
    },
    {
      t: "p",
      text: "Según un metaanálisis de estudios sobre entrevistas, las preguntas sobre conducta pasada predicen el rendimiento laboral mejor que las preguntas sobre lo que harías,[^3] y por eso los entrevistadores las siguen haciendo.",
    },

    { t: "h2", text: "Una plantilla para rellenar" },
    {
      t: "ol",
      items: [
        'Situation: "At [company or course], in [month and year], [what was happening]." (En [empresa o curso], en [mes y año], [lo que estaba pasando].)',
        'Task: "I was responsible for [goal], and the problem was [obstacle]." (Yo era responsable de [objetivo], y el problema era [obstáculo].)',
        'Action: "First I [step]. Then I [step]. When [complication], I [step]." (Primero [paso]. Después [paso]. Cuando [complicación], [paso].)',
        'Result: "As a result, [number changed from X to Y]. Since then I [what you do differently]." (Como resultado, [la cifra pasó de X a Y]. Desde entonces [lo que haces de otra manera].)',
      ],
    },
    {
      t: "p",
      text: "Pega tu borrador en el [comprobador de respuestas STAR](/tools/star-answer-checker) para ver qué partes encuentra y cuánto se tardaría en decir la respuesta.",
    },

    { t: "h2", text: "Tres ejemplos resueltos" },
    {
      t: "h3",
      text: 'Con experiencia: "Tell me about a time you improved a process" (háblame de una ocasión en que mejoraste un proceso)',
    },
    {
      t: "answer",
      text: `"At my last company, in early 2026, our release process took a full day and failed about one time in four. I owned the deployment pipeline. I timed each stage for two weeks and found that manual database checks took five of the eight hours. I wrote scripts for the three checks we ran every time, added them to the pipeline, and kept one manual review for schema changes. As a result, releases dropped from eight hours to ninety minutes and failures fell to about one in twenty. Since then I measure a process before I change it."\n\n(En mi última empresa, a principios de 2026, nuestro proceso de lanzamiento llevaba un día entero y fallaba más o menos una de cada cuatro veces. Yo era responsable del pipeline de despliegue. Cronometré cada etapa durante dos semanas y vi que las comprobaciones manuales de la base de datos se llevaban cinco de las ocho horas. Escribí scripts para las tres comprobaciones que hacíamos siempre, los añadí al pipeline y dejé una revisión manual para los cambios de esquema. Como resultado, los lanzamientos pasaron de ocho horas a noventa minutos y los fallos bajaron a más o menos uno de cada veinte. Desde entonces mido un proceso antes de cambiarlo.)`,
    },
    {
      t: "h3",
      text: 'Recién graduado: "Tell me about a time you worked in a team" (háblame de una ocasión en que trabajaste en equipo)',
    },
    {
      t: "answer",
      text: `"In my final-year project, four of us built an attendance app for our department, and two weeks before the deadline we had no working login. I was responsible for the backend. I listed what was blocking each person, found that we were all waiting on one database design, and proposed we freeze it that evening. I then paired with the teammate building the login screen for two days until it worked. We submitted on time, the department used the app for the next semester, and I learned to settle shared decisions early."\n\n(En mi proyecto de último año, cuatro personas hicimos una aplicación de control de asistencia para nuestro departamento, y a dos semanas de la entrega no teníamos un inicio de sesión que funcionara. Yo era responsable del backend. Hice una lista de lo que bloqueaba a cada persona, vi que todos estábamos esperando un mismo diseño de base de datos y propuse cerrarlo esa misma tarde. Después trabajé dos días codo con codo con el compañero que hacía la pantalla de inicio de sesión, hasta que funcionó. Entregamos a tiempo, el departamento usó la aplicación durante el semestre siguiente y aprendí a cerrar pronto las decisiones compartidas.)`,
    },
    {
      t: "h3",
      text: 'Atención al cliente: "Tell me about a difficult customer" (háblame de un cliente difícil)',
    },
    {
      t: "answer",
      text: `"Last year a client called three times in one morning because an invoice had been charged twice. I handled their account. I confirmed the duplicate in our billing system while they were on the line, told them the refund would take three working days, and emailed the confirmation before we hung up. I then checked their other invoices and found a second duplicate they had not noticed. Both were refunded that week, the client renewed two months later, and I reported the bug that had caused it."\n\n(El año pasado un cliente llamó tres veces en una mañana porque una factura se le había cobrado dos veces. Yo llevaba su cuenta. Confirmé el cobro duplicado en nuestro sistema de facturación mientras seguía al teléfono, le dije que el reembolso tardaría tres días hábiles y le envié la confirmación por correo antes de colgar. Después revisé sus otras facturas y encontré un segundo duplicado que no había visto. Los dos se reembolsaron esa semana, el cliente renovó dos meses después y yo informé del error que lo había causado.)`,
    },

    { t: "h2", text: "Una respuesta STAR floja y la pregunta de seguimiento que recibe" },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "Our team was behind on a project, so we all worked hard, communicated better, and we delivered it on time.\n\n(Nuestro equipo iba con retraso en un proyecto, así que todos trabajamos mucho, nos comunicamos mejor y lo entregamos a tiempo.)",
        },
        {
          who: "i",
          text: "What did you personally do that changed the outcome?\n\n(¿Qué hiciste tú, personalmente, que cambiara el resultado?)",
        },
      ],
      caption: "La respuesta tiene situación y resultado, y no tiene acción.",
    },

    { t: "h2", text: "Errores que debilitan una respuesta STAR" },
    {
      t: "ul",
      items: [
        "Demasiada situación. Si a los treinta segundos sigues poniendo en contexto, recorta.",
        '"We" (nosotros) en toda la respuesta. El entrevistador te contrata a ti, así que di qué hiciste tú.',
        'Ningún resultado, o un resultado sin cifra. "It went well" (salió bien) no es un resultado.',
        "Un resultado que no es tuyo. Si habría salido igual sin ti, elige otra historia.",
        "Recitarla. Apréndete los cuatro puntos y dilos con palabras nuevas.",
      ],
    },

    { t: "h2", text: "Variantes que puedes oír" },
    {
      t: "p",
      text: "CAR (challenge, action, result: reto, acción y resultado) une la situación y la tarea. STAR-L o STARR añade al final lo que aprendiste o una reflexión. Son la misma idea, y una respuesta que sirve para uno sirve para los demás.",
    },

    { t: "h2", text: "Cuándo usar STAR y cuándo no" },
    {
      t: "p",
      text: 'Úsalo para cualquier pregunta sobre un hecho pasado: las [preguntas de entrevista conductual](/guides/behavioral-interview-questions) y "tell me about a project" (háblame de un proyecto) en las rondas técnicas. No lo fuerces en preguntas sobre opiniones o planes, como "why do you want this role" (por qué quieres este puesto) o "where do you see yourself in five years" (dónde te ves dentro de cinco años). Esas necesitan una respuesta directa.',
    },

    { t: "h2", text: "Preguntas" },
    {
      t: "faq",
      items: [
        {
          q: "¿Qué significa STAR?",
          a: "Situation, task, action, result: situación, tarea, acción y resultado.",
        },
        {
          q: "¿Cuánto debe durar una respuesta STAR?",
          a: "De uno a dos minutos al hablar, que son unas 150 a 300 palabras.",
        },
        {
          q: "¿Qué diferencia hay entre situación y tarea?",
          a: "La situación es el contexto que cualquiera podría describir. La tarea es tu propia responsabilidad dentro de él. Si te cuesta separarlas, dedica una frase a cada una y sigue.",
        },
        {
          q: "¿Puedo usar STAR en una candidatura por escrito?",
          a: "Sí. Va bien con las preguntas por competencias de los formularios de candidatura. Mantén las mismas proporciones y respeta el límite de palabras.",
        },
        {
          q: "¿Y si el resultado fue malo?",
          a: "Dilo, y después di qué aprendiste y qué cambiaste. Contar un fracaso con claridad es una buena respuesta a muchas preguntas conductuales.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Built In",
      title: "How to use the STAR interview method to land a job",
      url: "https://builtin.com/articles/star-method",
    },
    {
      by: "DDI",
      title: "STAR method",
      url: "https://www.ddi.com/solutions/behavioral-interviewing/star-method",
      note: "La versión de la propia empresa sobre el origen del método.",
    },
    {
      by: "Taylor y Small (2002), Journal of Occupational and Organizational Psychology 75",
      title:
        "Asking applicants what they would do versus what they did do: a meta-analytic comparison of situational and past behaviour employment interview questions",
      url: "https://doi.org/10.1348/096317902320369712",
      note: "Metaanálisis revisado por pares.",
    },
    {
      by: "MIT Career Advising and Professional Development",
      title: "Using the STAR method for your next behavioral interview",
      url: "https://capd.mit.edu/resources/the-star-method-for-behavioral-interviews",
    },
  ],
};

export default page;
