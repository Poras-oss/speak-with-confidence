import type { PageContent } from "../types";

const page: PageContent = {
  title: "Preguntas entrevista de trabajo: 12 de RR. HH. y respuestas",
  description:
    "12 preguntas de entrevista de trabajo habituales en RR. HH., qué comprueba cada una y una respuesta de ejemplo. Incluye salario, preaviso y lagunas.",
  h1: "Preguntas de entrevista de trabajo con RR. HH. y sus respuestas",
  lead: "La ronda de Recursos Humanos (RR. HH.) comprueba la motivación, el comportamiento, el salario y las condiciones de incorporación. Aquí tienes 12 preguntas que es probable que te hagan, qué comprueba el entrevistador con cada una y una respuesta de ejemplo que puedes adaptar.",
  closing:
    "Elige las preguntas de RR. HH. que más te cuestan y respóndelas en voz alta. El entrevistador repregunta cuando una respuesta es vaga.",
  blocks: [
    { t: "h2", text: "Por qué las preguntas son tan previsibles" },
    {
      t: "p",
      text: "Muchos equipos de RR. HH. hacen a propósito las mismas preguntas a todos los candidatos. Un metaanálisis de 2022 publicado en el Journal of Applied Psychology situó la entrevista estructurada, en la que cada candidato recibe las mismas preguntas y se le puntúa de la misma forma, como el mejor predictor del rendimiento laboral entre los métodos de selección habituales.[^1][^2] Esa previsibilidad juega a tu favor, porque puedes prepararte para una lista conocida.",
    },
    {
      t: "p",
      text: `Tres de las preguntas de abajo son también las que más temen los candidatos. Una encuesta de Totaljobs a unas 6000 personas que buscaban empleo puso en cabeza "why should I hire you?" (¿por qué debería contratarte?), "tell me about yourself" (háblame de ti) y "what is your biggest weakness?" (¿cuál es tu mayor debilidad?).[^3]`,
    },

    { t: "h2", text: "Preguntas sobre ti" },
    { t: "h3", text: "Tell me about yourself (háblame de ti)" },
    {
      t: "p",
      text: "Qué comprueba RR. HH.: si sabes resumirte en un minuto sin salirte del puesto. Presente, pasado y futuro, en 60 a 90 segundos.",
    },
    {
      t: "answer",
      text: `"I'm a final-year commerce student at Christ University. I spent last summer interning in accounts payable at a retail company, where I reconciled about 200 vendor invoices a week. I'm applying here because I want to start in a finance team that trains analysts on live accounts."\n\n(Soy estudiante de último año de Comercio en Christ University. El verano pasado hice prácticas en cuentas por pagar en una empresa de distribución, donde conciliaba unas 200 facturas de proveedores a la semana. Me presento aquí porque quiero empezar en un equipo de finanzas que forme a sus analistas con cuentas reales.)`,
    },
    { t: "h3", text: "What are your strengths? (¿cuáles son tus puntos fuertes?)" },
    {
      t: "p",
      text: "Qué comprueba RR. HH.: si sabes en qué eres bueno y puedes demostrarlo. Nombra uno o dos puntos fuertes que el puesto necesite, cada uno con un ejemplo.",
    },
    {
      t: "answer",
      text: `"I'm careful with detail. In my internship I found a duplicate payment of ₹1.8 lakh that had passed two earlier checks, because I matched invoice numbers against the bank file instead of the summary sheet."\n\n(Soy cuidadoso con los detalles. En mis prácticas encontré un pago duplicado de ₹1.8 lakh, es decir, 180 000 rupias indias, que había pasado dos revisiones anteriores, porque cotejé los números de factura con el archivo del banco y no con la hoja de resumen.)`,
    },
    { t: "h3", text: "What is your biggest weakness? (¿cuál es tu mayor debilidad?)" },
    {
      t: "p",
      text: "Qué comprueba RR. HH.: tu conocimiento de ti mismo, y si actúas a partir de los comentarios que recibes. Elige una debilidad real que no sea central para el puesto y di qué estás haciendo al respecto.",
    },
    {
      t: "answer",
      text: `"I used to take on tasks without asking how urgent they were, and then miss the ones that mattered. I now ask for a deadline every time and keep a single list ordered by date."\n\n(Antes aceptaba tareas sin preguntar qué urgencia tenían, y luego se me pasaban las importantes. Ahora pido siempre una fecha límite y llevo una única lista ordenada por fecha.)`,
    },
    {
      t: "p",
      text: `Hay una guía más larga sobre la primera de estas preguntas: [cómo responder a "tell me about yourself"](/guides/tell-me-about-yourself).`,
    },

    { t: "h2", text: "Preguntas sobre la motivación" },
    { t: "h3", text: "Why do you want to work here? (¿por qué quieres trabajar aquí?)" },
    {
      t: "p",
      text: "Qué comprueba RR. HH.: si te has informado sobre la empresa o si te presentas a todas partes. Da un dato concreto sobre la empresa y relaciónalo con lo que quieres hacer.",
    },
    {
      t: "answer",
      text: `"You moved your support team to regional languages last year. I speak Kannada and Hindi, and I'd like to work somewhere that treats that as part of the job."\n\n(El año pasado pasaron su equipo de soporte a lenguas regionales. Hablo canarés e hindi, y me gustaría trabajar en un lugar que considere eso parte del trabajo.)`,
    },
    { t: "h3", text: "Why should we hire you? (¿por qué deberíamos contratarte?)" },
    {
      t: "p",
      text: "Qué comprueba RR. HH.: si sabes conectar tu experiencia con lo que necesitan. Di qué necesita el puesto y después lo más parecido que has hecho.",
    },
    {
      t: "answer",
      text: `"The role needs someone who can handle a high volume of customer calls without losing accuracy. I handled about 60 calls a day in my last job with a quality score above 95% for six months."\n\n(El puesto necesita a alguien capaz de atender un gran volumen de llamadas de clientes sin perder precisión. En mi último trabajo atendí unas 60 llamadas al día, con una puntuación de calidad superior al 95% durante seis meses.)`,
    },
    {
      t: "h3",
      text: "Where do you see yourself in five years? (¿dónde te ves dentro de cinco años?)",
    },
    {
      t: "p",
      text: "Qué comprueba RR. HH.: si piensas quedarte y crecer en este tipo de trabajo. Describe las habilidades y la responsabilidad que quieres, sin nombrar un cargo que no puedas prometer.",
    },
    {
      t: "answer",
      text: `"I'd like to be leading a small team in this function, having first become the person others come to for the difficult cases."\n\n(Me gustaría estar al frente de un equipo pequeño en esta área, después de haberme convertido en la persona a la que los demás acuden con los casos difíciles.)`,
    },

    { t: "h2", text: "Preguntas de comportamiento" },
    {
      t: "h3",
      text: "Tell me about a time you disagreed with a colleague (háblame de una ocasión en que no estuviste de acuerdo con un compañero)",
    },
    {
      t: "p",
      text: "Qué comprueba RR. HH.: cómo te comportas cuando una relación de trabajo está en tensión. Situación, tarea, acción y resultado. Dedica la mayor parte del tiempo a lo que hiciste tú.",
    },
    {
      t: "answer",
      text: `"A teammate and I disagreed on whether to delay a release for a bug. I wrote down the cost of each option, we took both to our lead, and we shipped with the fix two days late. We still work together."\n\n(Un compañero de equipo y yo no estábamos de acuerdo sobre si retrasar un lanzamiento por un error. Puse por escrito el coste de cada opción, llevamos las dos a nuestro responsable y lanzamos con la corrección dos días tarde. Seguimos trabajando juntos.)`,
    },
    { t: "h3", text: "Describe a failure (describe un fracaso)" },
    {
      t: "p",
      text: "Qué comprueba RR. HH.: si asumes la responsabilidad y aprendes de ello. Elige un fracaso real con una causa clara y termina con lo que cambiaste.",
    },
    {
      t: "answer",
      text: `"I missed a client deadline because I had not confirmed a dependency with another team. Since then I ask for written confirmation of every dependency in the first week."\n\n(Incumplí un plazo con un cliente porque no había confirmado una dependencia con otro equipo. Desde entonces pido confirmación por escrito de cada dependencia en la primera semana.)`,
    },
    { t: "h3", text: "How do you handle pressure? (¿cómo manejas la presión?)" },
    {
      t: "p",
      text: "Qué comprueba RR. HH.: tu método, porque todo el mundo dice que la maneja bien. Describe qué haces en la primera hora cuando el trabajo se acumula.",
    },
    {
      t: "answer",
      text: `"I list everything, mark what is due today, and tell my manager early if two things cannot both be done. During quarter close I did that daily and we filed on time."\n\n(Hago una lista de todo, marco lo que vence hoy y aviso pronto a mi jefe si dos cosas no se pueden hacer a la vez. Durante el cierre trimestral lo hice a diario y presentamos todo a tiempo.)`,
    },
    {
      t: "p",
      text: `Las preguntas que empiezan con "tell me about a time" (háblame de una ocasión en que) son preguntas de comportamiento. Se basan en la idea de que lo que hiciste antes predice lo que harás después. La forma habitual de responder es STAR: situación, tarea, acción y resultado. DDI afirma que introdujo el formato en 1974 como parte de su sistema de entrevistas Targeted Selection.[^4]`,
    },

    { t: "h2", text: "Preguntas sobre el salario y la incorporación" },
    {
      t: "h3",
      text: "What are your salary expectations? (¿cuáles son tus expectativas salariales?)",
    },
    {
      t: "p",
      text: "Qué comprueba RR. HH.: si tu cifra encaja en su presupuesto. Da un rango basado en lo que paga el mercado por el puesto y la ciudad. En la India, aclara si hablas del salario fijo o del CTC total (cost to company, el coste total para la empresa).",
    },
    {
      t: "answer",
      text: `"Based on what I've seen for this role in Bengaluru, I'm looking at ₹9 to 11 lakh fixed. I'm open to discussing how the total package is structured."\n\n(Por lo que he visto para este puesto en Bengaluru, busco entre ₹9 y 11 lakh fijos, es decir, entre 900 000 y 1 100 000 rupias indias. Estoy abierto a hablar de cómo se estructura el paquete total.)`,
    },
    { t: "h3", text: "What is your notice period? (¿cuál es tu periodo de preaviso?)" },
    {
      t: "p",
      text: "Qué comprueba RR. HH.: cuándo puedes incorporarte. Di lo que indica tu contrato y si el preaviso se puede acortar o compensar con un pago.",
    },
    {
      t: "answer",
      text: `"My notice period is 90 days. My manager has agreed to release me in 60 if the handover is complete."\n\n(Mi periodo de preaviso es de 90 días. Mi jefe ha aceptado dejarme salir en 60 si el traspaso está completo.)`,
    },
    {
      t: "h3",
      text: "Can you explain this gap in your resume? (¿puedes explicar esta laguna en tu currículum?)",
    },
    {
      t: "p",
      text: "Qué comprueba RR. HH.: si la laguna esconde un problema. Una frase sobre el motivo, otra sobre lo que hiciste en ese tiempo, y vuelve al puesto.",
    },
    {
      t: "answer",
      text: `"I took eight months off to care for a parent. In that time I finished an AWS certification, and I'm now ready to work full time."\n\n(Dejé de trabajar ocho meses para cuidar a uno de mis padres. En ese tiempo terminé una certificación de AWS, y ahora estoy listo para trabajar a tiempo completo.)`,
    },
    {
      t: "p",
      text: "La pregunta sobre el preaviso importa más en la India que en la mayoría de los mercados. TCS pasó a su plantilla de la India a un preaviso de 90 días en 2016,[^6] y un análisis del sector encontró un periodo de 90 días en casi uno de cada tres puestos de TI.[^7] Si el tuyo es largo, di pronto si es posible compensarlo con un pago o salir antes.",
    },

    { t: "h2", text: "Una respuesta vaga y la pregunta de seguimiento que recibe" },
    {
      t: "talk",
      lines: [
        { who: "i", text: "What are your strengths? (¿Cuáles son tus puntos fuertes?)" },
        {
          who: "y",
          text: "I'm a hard worker and a good team player. I always give 100 percent. (Soy muy trabajador y sé trabajar en equipo. Siempre doy el 100 por ciento.)",
        },
        {
          who: "i",
          text: "Give me one example from the last six months. (Dame un ejemplo de los últimos seis meses.)",
        },
      ],
      caption:
        "Cada punto fuerte necesita un ejemplo que lo respalde. Prepara primero el ejemplo y la afirmación se sostendrá sola.",
    },

    { t: "h2", text: "Si eres recién graduado" },
    {
      t: "p",
      text: "En la India, el India Skills Report 2026 situó la empleabilidad de los graduados en el 56.35%, según el Wheebox Global Employability Test.[^5] Sin una trayectoria laboral que mostrar, lo que controlas en la ronda de RR. HH. es la claridad con la que hablas de tus proyectos y lo realistas que son tus expectativas. Ten un proyecto que puedas explicar en un minuto, incluido lo que hiciste tú mismo.",
    },

    { t: "h2", text: "Cómo prepararte" },
    {
      t: "ol",
      items: [
        "Escribe un ejemplo para cada pregunta de comportamiento. Con tres ejemplos se suelen cubrir todas.",
        "Averigua antes de la llamada el rango salarial del mercado para el puesto y la ciudad.",
        "Revisa en tu carta de oferta el periodo de preaviso y cualquier compromiso de permanencia.",
        "Di las respuestas en voz alta. Un [simulacro de entrevista por voz](/voice-mock-interview) te las pregunta y repregunta.",
      ],
    },

    { t: "h2", text: "Preguntas" },
    {
      t: "faq",
      items: [
        {
          q: "¿En qué se diferencia la ronda de RR. HH. de la ronda técnica?",
          a: "La ronda técnica comprueba si sabes hacer el trabajo. La ronda de RR. HH. comprueba si vas a encajar, a quedarte y a aceptar las condiciones. Trata la motivación, el comportamiento, el salario y la fecha de incorporación.",
        },
        {
          q: "¿Qué cambia para los recién graduados?",
          a: "Te preguntarán por los proyectos de la universidad, el cambio de ciudad, los turnos y cualquier compromiso de permanencia, en lugar de por el preaviso y los empleos anteriores. Usa proyectos y prácticas como ejemplos.",
        },
        {
          q: "¿Qué cambia para los candidatos con experiencia?",
          a: "Espera más preguntas sobre por qué te vas, tu salario actual, tu periodo de preaviso y cómo manejaste situaciones concretas en el trabajo.",
        },
        {
          q: "¿Debo hacer preguntas al final?",
          a: "Sí. Con dos basta. Pregunta cómo son los tres primeros meses en el puesto y cómo se evalúa el rendimiento.",
        },
        {
          q: "¿Me pueden rechazar en la ronda de RR. HH.?",
          a: "Sí. Los motivos habituales son una expectativa salarial muy por encima del presupuesto, una fecha de incorporación demasiado tardía o respuestas que contradicen lo que dijiste en rondas anteriores.",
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
      by: "Society for Industrial and Organizational Psychology",
      title: "Is cognitive ability the best predictor of job performance?",
      url: "https://www.siop.org/tip-article/is-cognitive-ability-the-best-predictor-of-job-performance",
      note: "Resumen del metaanálisis anterior.",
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
      by: "Careers360 (2025)",
      title: "India Skills Report 2026: employability reaches 56.35%",
      url: "https://news.careers360.com/india-skills-report-2026-employability-56-35-pc-ai-tools-digital-gig-economy-workforce-global-talent-hub",
      note: "Cobertura periodística del informe de Wheebox y ETS.",
    },
    {
      by: "People Matters (2016)",
      title: "TCS extends notice period to three months",
      url: "https://www.peoplematters.in/amp/news/organisational-culture/tcs-extends-notice-period-three-months-13002",
    },
    {
      by: "Analytics India Magazine",
      title: "Report: notice periods in India IT",
      url: "https://analyticsindiamag.com/report-notice-periods-in-india-it/",
    },
  ],
};

export default page;
