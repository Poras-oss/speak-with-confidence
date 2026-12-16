import type { PageContent } from "../types";

const page: PageContent = {
  title: "Tell me about yourself: cómo responder, con ejemplos",
  description:
    'Estructura de 60 a 90 segundos para responder a "tell me about yourself" (háblame de ti), con ejemplos según tu perfil y las repreguntas probables.',
  h1: 'Cómo responder a "tell me about yourself" (háblame de ti)',
  lead: "Da una respuesta de 60 a 90 segundos en tres partes: qué haces ahora, la experiencia pasada que importa para este puesto y por qué quieres este trabajo. Abajo hay respuestas de ejemplo para un recién graduado, un candidato con experiencia y alguien que cambia de profesión, con la pregunta de seguimiento que provoca cada una.",
  closing:
    "Di tu respuesta ante un entrevistador que repregunta. El informe muestra tu ritmo y cita las partes que fueron vagas.",
  blocks: [
    { t: "h2", text: "Por qué esta pregunta preocupa a la gente" },
    {
      t: "p",
      text: `Suele ser la primera pregunta, y no tiene una respuesta correcta evidente. En una encuesta de Totaljobs a unas 6000 personas que buscaban empleo, "tell me about yourself" fue la segunda pregunta de entrevista más temida, por detrás de "why should I hire you?" (¿por qué debería contratarte?).[^1]`,
    },
    {
      t: "p",
      text: "Aun así, el arranque no decide la entrevista. Un estudio con 166 entrevistadores y 691 candidatos encontró que solo el 4.9% de las decisiones de contratación se tomaban en el primer minuto y el 25.5% en los primeros cinco. Alrededor del 60% se habían tomado al llegar al minuto quince.[^2][^3] Una primera respuesta clara ayuda, y de una insegura te puedes recuperar.",
    },

    { t: "h2", text: "La estructura en tres partes" },
    {
      t: "p",
      text: "Muchas oficinas de orientación profesional universitarias enseñan la misma estructura: presente, pasado y futuro. Viene de los consejos de Lily Zhang para The Muse.[^4]",
    },
    {
      t: "ol",
      items: [
        "Presente. Tu puesto o tus estudios actuales, y algo reciente que hayas hecho en ellos.",
        "Pasado. La experiencia anterior, o las dos, que más importan para este puesto. Deja el resto en el currículum.",
        "Futuro. Por qué quieres este puesto en esta empresa.",
      ],
    },
    {
      t: "p",
      text: "El orden puede cambiar. Si tu pasado es más sólido que tu presente, como suele pasarle a un estudiante o a alguien que está entre dos empleos, empieza por ahí.[^5]",
    },

    { t: "h2", text: "Respuestas de ejemplo" },
    {
      t: "p",
      text: "Son ejemplos para mostrar la forma. La tuya debe usar tus propios datos.",
    },

    { t: "h3", text: "Recién graduado" },
    {
      t: "answer",
      text: `"I'm in my final year of computer science at Pune University. This semester I built a placement tracker for our department that about 300 students now use to follow their applications. I wrote the backend in Node and learned more from the bugs than from any course. Before that I interned for two months at a logistics startup, where I fixed issues in their order API. I'm applying here because your graduate programme puts new engineers on a product team from the first month, and I want to keep working on software that real users depend on."\n\n(Estoy en el último año de Informática en Pune University. Este semestre creé para nuestro departamento un sistema de seguimiento de prácticas y empleo que ahora usan unos 300 estudiantes para seguir sus candidaturas. Escribí el backend en Node y aprendí más de los errores que de cualquier asignatura. Antes hice dos meses de prácticas en una startup de logística, donde corregí fallos en su API de pedidos. Me presento aquí porque su programa para graduados pone a los ingenieros nuevos en un equipo de producto desde el primer mes, y quiero seguir trabajando en software del que dependen usuarios reales.)`,
    },

    { t: "h3", text: "Con experiencia" },
    {
      t: "answer",
      text: `"I'm a backend engineer with four years in payments. At my current company I own the refunds service, and last year I cut its failure rate from about 2% to under 0.3% by adding idempotency keys and a retry queue. Before that I spent two years at a services firm building APIs for a bank, which is where I learned to work with compliance teams. I'm looking for a role with more system design in it, and this team is rebuilding its ledger, which is the problem I most want to work on."\n\n(Soy ingeniero de backend con cuatro años en pagos. En mi empresa actual soy responsable del servicio de reembolsos, y el año pasado reduje su tasa de fallos de alrededor del 2% a menos del 0.3% añadiendo claves de idempotencia y una cola de reintentos. Antes pasé dos años en una empresa de servicios creando API para un banco, y ahí aprendí a trabajar con los equipos de cumplimiento normativo. Busco un puesto con más diseño de sistemas, y este equipo está rehaciendo su libro mayor, que es el problema en el que más quiero trabajar.)`,
    },

    { t: "h3", text: "Cambio de profesión" },
    {
      t: "answer",
      text: `"I taught secondary school maths for six years. In the last two I also ran our school's move to online assessment, which meant analysing results for 900 students each term in spreadsheets and then in SQL. I found I liked that work more than the teaching, so I completed a data analytics certificate last year and built two projects on public education data. I'm applying for this analyst role because it combines that analysis with explaining results to non-specialists, which is what I did every day in a classroom."\n\n(Di clases de matemáticas en secundaria durante seis años. En los dos últimos también dirigí el paso de nuestro centro a la evaluación en línea, lo que suponía analizar cada trimestre los resultados de 900 estudiantes, primero en hojas de cálculo y después en SQL. Descubrí que ese trabajo me gustaba más que dar clase, así que el año pasado completé un certificado de análisis de datos e hice dos proyectos con datos públicos de educación. Me presento a este puesto de analista porque combina ese análisis con explicar resultados a personas no especialistas, que es lo que hacía cada día en un aula.)`,
    },

    { t: "h2", text: "Una respuesta floja y la pregunta de seguimiento que recibe" },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "I'm a hardworking and passionate person. I was born in Nagpur, did my schooling there, and then I did my B.Tech. I'm a quick learner and a team player. (Soy una persona trabajadora y apasionada. Nací en Nagpur, fui al colegio allí y después hice mi B.Tech. Aprendo rápido y sé trabajar en equipo.)",
        },
        {
          who: "i",
          text: "What is one thing you have built or done that shows that? (¿Qué has creado o hecho que lo demuestre?)",
        },
      ],
      caption:
        "La pregunta de seguimiento pide la prueba que la primera respuesta dejó fuera. Una buena primera respuesta ya la incluye.",
    },
    {
      t: "p",
      text: "Palabras como hardworking (trabajador) y passionate (apasionado) son afirmaciones. Una cifra, un proyecto o un resultado es una prueba, y es lo que el entrevistador anota.",
    },

    { t: "h2", text: "Errores comunes" },
    {
      t: "ul",
      items: [
        "Leer el currículum línea por línea. El entrevistador ya lo tiene.",
        "Empezar por tu infancia o tu entorno familiar.",
        "Pasar de dos minutos. Si todavía vas por tu segundo empleo, recorta.",
        "Terminar sin decir por qué quieres este puesto.",
        `Llenar los huecos con "um" y "so basically" (algo como «eh» y «o sea, básicamente»). El [contador de muletillas](/tools/filler-word-counter) te muestra cuántas veces lo haces.`,
      ],
    },

    { t: "h2", text: "Practícala en voz alta" },
    {
      t: "p",
      text: "Escribe los tres puntos en un papel, después di la respuesta en voz alta y cronométrala. Hazlo tres veces sin leer. Si quieres que después te hagan preguntas, un [simulacro de entrevista por voz](/voice-mock-interview) repregunta a partir de lo que dices.",
    },

    { t: "h2", text: "Preguntas" },
    {
      t: "faq",
      items: [
        {
          q: "¿Cuánto debe durar la respuesta?",
          a: "Entre 60 y 90 segundos. Las guías de orientación profesional universitarias ponen el límite máximo en dos minutos. A un ritmo normal al hablar, 90 segundos son unas 200 palabras.",
        },
        {
          q: '¿"Walk me through your resume" (repasa conmigo tu currículum) es la misma pregunta?',
          a: "Casi. Usa las mismas tres partes, pero dedica más tiempo al pasado y recórrelo en orden cronológico, ya que el entrevistador ha pedido la trayectoria.",
        },
        {
          q: "¿Debo mencionar aficiones o a mi familia?",
          a: "Solo si alguna de esas cosas explica por qué quieres este trabajo. La pregunta trata de ti como candidato. Dónde naciste y a qué se dedican tus padres se puede omitir.",
        },
        {
          q: "¿Y si no tengo experiencia laboral?",
          a: "Usa tu carrera, un proyecto y algo que hayas hecho fuera de clase, como unas prácticas, una competición o un cargo en una asociación de estudiantes. El ejemplo de recién graduado de arriba sigue ese patrón.",
        },
        {
          q: "¿Debo memorizar mi respuesta?",
          a: "Memoriza los tres puntos y dilos cada vez con palabras nuevas. Un guion recitado palabra por palabra suena recitado, y una sola línea olvidada puede bloquear toda la respuesta.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "World Economic Forum (2017)",
      title: "The 3 interview questions job seekers are most scared of being asked",
      url: "https://www.weforum.org/stories/jobs-and-the-future-of-work/the-3-interview-questions-job-seekers-are-most-scared-of-being-asked/",
      note: "Recoge una encuesta de Totaljobs a unas 6000 personas que buscaban empleo.",
    },
    {
      by: "Frieder, Van Iddekinge y Raymark (2016), Journal of Occupational and Organizational Psychology 89",
      title: "How quickly do interviewers reach decisions?",
      url: "https://doi.org/10.1111/joop.12118",
      note: "Revisado por pares. Las cifras son lo que los propios entrevistadores dijeron sobre cuándo se decidieron.",
    },
    {
      by: "British Psychological Society Research Digest",
      title: "Do interviewers really make a hiring decision in the first four minutes?",
      url: "https://bps.org.uk/research-digest/do-interviewers-really-make-hiring-decision-first-four-minutes",
      note: "Resumen en lenguaje sencillo del estudio anterior.",
    },
    {
      by: "Lily Zhang, The Muse, reproducido en Time (2015)",
      title: 'A simple formula for answering "tell me about yourself"',
      url: "https://time.com/3654475/tell-me-about-yourself-formula",
    },
    {
      by: "Brandeis University, Graduate School of Arts and Sciences",
      title: 'How to answer "tell me about yourself"',
      url: "https://www.brandeis.edu/graduate-affairs/career-professional/tell-about-yourself.html",
    },
  ],
};

export default page;
