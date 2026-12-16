import type { PageContent } from "../types";

const HEAD = ["Pregunta", "Qué evalúa", "Pregunta de seguimiento que puedes esperar"];

const page: PageContent = {
  title: "Preguntas de entrevista de trabajo: 20 para practicar",
  description:
    "20 preguntas de entrevista de trabajo en cinco grupos: qué evalúa cada una, la repregunta probable y respuestas de ejemplo. Con un plan de 30 minutos.",
  h1: "Preguntas de entrevista de trabajo y respuestas para practicar",
  lead: "Aquí tienes 20 preguntas de entrevista de trabajo para un simulacro, en cinco grupos. De cada una verás qué evalúa y la pregunta de seguimiento que puedes esperar, con respuestas de ejemplo y un plan de 30 minutos para practicarlas en voz alta.",
  closing:
    "Haz que te hagan estas preguntas en voz alta, con preguntas de seguimiento que dependen de lo que digas.",
  blocks: [
    { t: "h2", text: "Por qué vale la pena practicar una lista fija" },
    {
      t: "p",
      text: "Las entrevistas son más previsibles de lo que parecen. Un metaanálisis de 2022 situó la entrevista estructurada, en la que a todos los candidatos se les hacen las mismas preguntas, como el mejor predictor del rendimiento laboral entre los métodos de selección habituales.[^1] Por eso muchas empresas trabajan con una lista fija, y las mismas preguntas aparecen una y otra vez.",
    },
    {
      t: "p",
      text: "Lo que no puedes prever es la pregunta de seguimiento. La principal revisión de la investigación sobre entrevistas estructuradas trata las preguntas de sondeo y de seguimiento como un tema propio.[^4] Cada pregunta de abajo viene con una probable.",
    },

    { t: "h2", text: "Preguntas de apertura" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Tell me about yourself (háblame de ti)",
          "Si sabes resumir y ceñirte a lo relevante",
          "Which of those are you proudest of? (¿De cuál de esas cosas estás más orgulloso?)",
        ],
        [
          "Walk me through your resume (repasa conmigo tu currículum)",
          "Si tu trayectoria tiene sentido como historia",
          "Why did you leave that role? (¿Por qué dejaste ese puesto?)",
        ],
        [
          "Why are you looking for a new job? (¿por qué buscas un nuevo empleo?)",
          "Tus motivos, y cómo hablas de tus empleadores",
          "What would have made you stay? (¿Qué habría hecho que te quedaras?)",
        ],
        [
          "What do you know about us? (¿qué sabes de nosotros?)",
          "Si te preparaste",
          "What would you change about our product? (¿Qué cambiarías de nuestro producto?)",
        ],
      ],
    },

    { t: "h2", text: "Motivación y encaje" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Why do you want this role? (¿por qué quieres este puesto?)",
          "Si entiendes el trabajo",
          "Which part of it will be hardest for you? (¿Qué parte te resultará más difícil?)",
        ],
        [
          "Why should we hire you? (¿por qué deberíamos contratarte?)",
          "Si sabes relacionar tu experiencia con lo que necesitan",
          "What would the other candidates say? (¿Qué dirían los demás candidatos?)",
        ],
        [
          "What are your strengths? (¿cuáles son tus puntos fuertes?)",
          "Conocimiento de ti mismo respaldado con pruebas",
          "Give me an example from this year (Dame un ejemplo de este año)",
        ],
        [
          "What is your biggest weakness? (¿cuál es tu mayor debilidad?)",
          "Honestidad, y si actúas a partir de los comentarios que recibes",
          "When did it last cause a problem? (¿Cuándo fue la última vez que causó un problema?)",
        ],
      ],
    },

    { t: "h2", text: "Preguntas de comportamiento" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Tell me about a time you disagreed with a colleague (háblame de una ocasión en que no estuviste de acuerdo con un compañero)",
          "Cómo manejas el conflicto",
          "What did they think of the outcome? (¿Qué le pareció el resultado?)",
        ],
        [
          "Describe a time you failed (describe una ocasión en que fracasaste)",
          "Responsabilidad y aprendizaje",
          "What would you do differently? (¿Qué harías de otra manera?)",
        ],
        [
          "Tell me about a time you led without authority (háblame de una ocasión en que lideraste sin tener autoridad)",
          "Influencia",
          "Who resisted, and why? (¿Quién se resistió y por qué?)",
        ],
        [
          "Describe a decision you made with incomplete information (describe una decisión que tomaste con información incompleta)",
          "Criterio ante la incertidumbre",
          "How did you know it was the right call? (¿Cómo supiste que era la decisión correcta?)",
        ],
      ],
    },

    { t: "h2", text: "Preguntas sobre tu trabajo" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Explain a project on your resume (explica un proyecto de tu currículum)",
          "Profundidad de comprensión",
          "What was your part, separate from the team's? (¿Cuál fue tu parte, aparte de la del equipo?)",
        ],
        [
          "What was the hardest problem you solved? (¿cuál fue el problema más difícil que resolviste?)",
          "Cómo razonas",
          "What else did you try first? (¿Qué más probaste antes?)",
        ],
        [
          "How did you measure success? (¿cómo mediste el éxito?)",
          "Si trabajas con cifras",
          "How was that number collected? (¿Cómo se obtuvo esa cifra?)",
        ],
        [
          "What would you do in your first 90 days? (¿qué harías en tus primeros 90 días?)",
          "Cómo planificas",
          "What if that takes twice as long? (¿Y si eso lleva el doble de tiempo?)",
        ],
      ],
    },

    { t: "h2", text: "Preguntas de cierre" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Where do you see yourself in five years? (¿dónde te ves dentro de cinco años?)",
          "Una ambición que encaje con el puesto",
          "What if that path is not available here? (¿Y si ese camino no existe aquí?)",
        ],
        [
          "What are your salary expectations? (¿cuáles son tus expectativas salariales?)",
          "Encaje con el presupuesto",
          "How did you arrive at that figure? (¿Cómo llegaste a esa cifra?)",
        ],
        [
          "When can you join? (¿cuándo puedes incorporarte?)",
          "Periodo de preaviso y otras ofertas",
          "Can that be shortened? (¿Se puede acortar?)",
        ],
        [
          "Do you have any questions for us? (¿tienes alguna pregunta para nosotros?)",
          "Interés, y lo que te importa",
          "Ninguna. Esta la diriges tú.",
        ],
      ],
    },
    {
      t: "p",
      text: `Tres de estas son las preguntas que más temen los candidatos. En una encuesta de Totaljobs a unas 6000 personas que buscaban empleo, las tres primeras fueron "why should I hire you?" (¿por qué debería contratarte?), "tell me about yourself" y "what is your biggest weakness?".[^2] Empieza tu práctica por esas.`,
    },

    { t: "h2", text: "Respuestas de ejemplo" },

    { t: "h3", text: "Why should we hire you? (¿por qué deberíamos contratarte?)" },
    {
      t: "answer",
      text: `"You need someone who can take over the reporting pipeline without a long handover. I built and ran the same kind of pipeline at my current company for two years, moving it from weekly manual exports to a daily automated job, and I have already worked with the warehouse you use."\n\n(Necesitan a alguien que pueda hacerse cargo del pipeline de informes sin un traspaso largo. Construí y mantuve el mismo tipo de pipeline en mi empresa actual durante dos años, lo pasé de exportaciones manuales semanales a un proceso automático diario, y ya he trabajado con el almacén de datos que ustedes usan.)`,
    },

    { t: "h3", text: "Describe a time you failed (describe una ocasión en que fracasaste)" },
    {
      t: "answer",
      text: `"Last year I launched an email campaign to 40,000 customers with a broken discount code. I had tested the email but not the checkout. We fixed it within two hours and honoured the discount manually for 300 orders. Since then nothing I send goes out until someone else has completed a purchase with it."\n\n(El año pasado lancé una campaña de correo a 40 000 clientes con un código de descuento que no funcionaba. Había probado el correo, pero no el proceso de pago. Lo arreglamos en menos de dos horas y aplicamos el descuento a mano en 300 pedidos. Desde entonces, nada de lo que envío sale hasta que otra persona ha completado una compra con ello.)`,
    },
    {
      t: "p",
      text: "Esa respuesta sigue el método STAR: situación, tarea, acción y resultado. DDI afirma que introdujo el formato en 1974.[^3] La parte que la gente se salta es el resultado, así que di qué cambió después.",
    },

    { t: "h3", text: "What is your biggest weakness? (¿cuál es tu mayor debilidad?)" },
    {
      t: "answer",
      text: `"I tend to go quiet in large meetings and send my thoughts afterwards, by which time the decision is made. I now prepare one point before every meeting and make it in the first ten minutes."\n\n(Tiendo a quedarme callado en las reuniones grandes y a enviar mis ideas después, cuando la decisión ya está tomada. Ahora preparo una idea antes de cada reunión y la expongo en los primeros diez minutos.)`,
    },
    {
      t: "p",
      text: `Guías más largas: [cómo responder a "tell me about yourself"](/guides/tell-me-about-yourself) y [preguntas de la entrevista de RR. HH.](/guides/hr-interview-questions).`,
    },

    { t: "h2", text: "Un plan de práctica de 30 minutos" },
    {
      t: "ol",
      items: [
        "Cinco minutos. Elige una pregunta de cada grupo y escribe tres puntos para cada una.",
        "Quince minutos. Pide a alguien que te haga las cinco preguntas en voz alta, con una pregunta de seguimiento cada una. Grábalo.",
        "Cinco minutos. Escucha solo tu respuesta más floja.",
        "Cinco minutos. Responde otra vez a esa pregunta.",
      ],
    },
    {
      t: "p",
      text: "Pon tu mejor material al principio. En un estudio de 691 entrevistas reales, alrededor del 60% de las decisiones se habían tomado en los primeros quince minutos, según contaron los propios entrevistadores.[^5]",
    },
    {
      t: "p",
      text: "Si nadie está disponible para hacerte las preguntas, un [simulacro de entrevista por voz](/voice-mock-interview) lo hace y deja por escrito lo que dijiste. ¿La idea es nueva para ti? Lee [qué es un simulacro de entrevista](/guides/what-is-a-mock-interview).",
    },

    { t: "h2", text: "Preguntas" },
    {
      t: "faq",
      items: [
        {
          q: "¿Cuántas preguntas debe tener un simulacro de entrevista?",
          a: "De cinco a siete bastan para una sesión. Eso lleva de 15 a 25 minutos con las preguntas de seguimiento, y te deja energía para repetir la respuesta más floja.",
        },
        {
          q: "¿Debo escribir mis respuestas?",
          a: "Escribe tres puntos para cada respuesta y nada más. Con un guion completo la gente suena recitada, y la pregunta de seguimiento te sacará del guion de todos modos.",
        },
        {
          q: "¿De dónde saco preguntas para mi puesto concreto?",
          a: `De la descripción del puesto. Convierte cada requisito en una pregunta: "experience with stakeholder management" (experiencia en gestión de partes interesadas) se convierte en "tell me about a time you managed a difficult stakeholder" (háblame de una ocasión en que trataste con una parte interesada difícil).`,
        },
        {
          q: "¿Quién debe hacer las preguntas?",
          a: "Cualquiera que vaya a hacer una pregunta de seguimiento. Un amigo, un mentor o un entrevistador de IA sirven. Leerte la lista a ti mismo no sirve, porque nadie te rebate.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Sackett, Zhang, Berry y Lievens (2022), Journal of Applied Psychology 107(11)",
      title: "Revisiting meta-analytic estimates of validity in personnel selection",
      url: "https://doi.org/10.1037/apl0000994",
      note: "Metaanálisis revisado por pares.",
    },
    {
      by: "World Economic Forum (2017)",
      title: "The 3 interview questions job seekers are most scared of being asked",
      url: "https://www.weforum.org/stories/jobs-and-the-future-of-work/the-3-interview-questions-job-seekers-are-most-scared-of-being-asked/",
      note: "Recoge una encuesta de Totaljobs a unas 6000 personas que buscaban empleo.",
    },
    {
      by: "DDI",
      title: "STAR method",
      url: "https://www.ddi.com/solutions/behavioral-interviewing/star-method",
      note: "La versión de la propia empresa sobre el origen del método.",
    },
    {
      by: "Levashina, Hartwell, Morgeson y Campion (2014), Personnel Psychology 67",
      title:
        "The structured employment interview: narrative and quantitative review of the research literature",
      url: "https://doi.org/10.1111/peps.12052",
      note: "Revisión revisada por pares. Trata las preguntas de sondeo y de seguimiento.",
    },
    {
      by: "Frieder, Van Iddekinge y Raymark (2016), Journal of Occupational and Organizational Psychology 89",
      title: "How quickly do interviewers reach decisions?",
      url: "https://doi.org/10.1111/joop.12118",
      note: "Revisado por pares.",
    },
  ],
};

export default page;
