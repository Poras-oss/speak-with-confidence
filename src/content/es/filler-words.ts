import type { PageContent } from "../types";

const page: PageContent = {
  title: "Filler words: qué son las muletillas, lista y ejemplos",
  description:
    "Qué son las filler words o muletillas del inglés: lista de las más comunes con ejemplos, por qué se usan y qué dice la investigación sobre su efecto.",
  h1: "Filler words (muletillas en inglés): significado, lista y ejemplos",
  lead: "Las filler words o muletillas son sonidos y palabras cortas, como um, uh, like y you know (parecidas a «eh», «este», «o sea» y «¿sabes?»), que llenan un hueco mientras quien habla planea qué decir a continuación. Todo el mundo las usa. En una conversación normal, unas 6 de cada 100 palabras tienen algún tipo de disfluencia.",
  closing:
    "Un simulacro de entrevista cuenta tus muletillas respuesta por respuesta, para que veas qué preguntas las provocan.",
  blocks: [
    { t: "h2", text: "Qué son las muletillas" },
    {
      t: "p",
      text: "Los lingüistas las llaman disfluencias. Un estudio de conversaciones grabadas entre dos personas midió con qué frecuencia aparecen, y las revisiones posteriores que se basan en él dan una tasa de unas 6 por cada 100 palabras.[^1] El mismo estudio encontró que las personas eran más disfluentes cuando eran ellas quienes daban las indicaciones y cuando describían formas abstractas, que son las tareas más difíciles.",
    },

    { t: "h2", text: "Dos tipos de muletilla" },
    {
      t: "p",
      text: "Los investigadores distinguen las pausas llenas de los marcadores discursivos. Las pausas llenas son los sonidos: um y uh. Los marcadores discursivos son palabras reales usadas como relleno: like, you know y I mean (o sea).",
    },
    {
      t: "p",
      text: "Un análisis de 263 transcripciones de cinco estudios encontró que los dos tipos se comportan de forma distinta. Hombres y mujeres usaban las pausas llenas con una frecuencia parecida. Los marcadores discursivos eran más comunes entre las mujeres, los hablantes más jóvenes y las personas con una puntuación más alta en responsabilidad.[^2] La explicación de los autores para este último resultado es que las personas responsables prestan más atención a si quien escucha las está siguiendo.",
    },

    { t: "h2", text: "Lista de muletillas con ejemplos" },
    {
      t: "table",
      head: ["Muletilla", "Tipo", "Ejemplo"],
      rows: [
        [
          "um, uh, er, hmm",
          "Pausa llena",
          `"I worked on, um, the payments team." (Trabajé en, eh, el equipo de pagos.)`,
        ],
        [
          "like",
          "Marcador discursivo",
          `"It was, like, a really tight deadline." (Era, o sea, un plazo muy ajustado.)`,
        ],
        [
          "you know",
          "Marcador discursivo",
          `"We had to, you know, start again." (Tuvimos que, ya sabes, empezar de nuevo.)`,
        ],
        [
          "I mean",
          "Marcador discursivo",
          `"I mean, it worked in the end." (O sea, al final funcionó.)`,
        ],
        ["so", "Inicio de frase", `"So, I joined in 2023." (Entonces, entré en 2023.)`],
        [
          "basically",
          "Relleno",
          `"Basically, I built the dashboard." (Básicamente, hice el panel.)`,
        ],
        [
          "actually",
          "Relleno",
          `"I actually led that project." (En realidad, dirigí ese proyecto.)`,
        ],
        [
          "literally",
          "Relleno",
          `"We literally had two days." (Teníamos literalmente dos días.)`,
        ],
        [
          "kind of, sort of",
          "Atenuador",
          `"I kind of managed the team." (Más o menos dirigía el equipo.)`,
        ],
        [
          "right? okay?",
          "Coletilla",
          `"We shipped it on Friday, right?" (Lo entregamos el viernes, ¿verdad?)`,
        ],
        ["well", "Inicio de frase", `"Well, that depends." (Bueno, depende.)`],
        [
          "just",
          "Atenuador",
          `"I just wanted to add one point." (Solo quería añadir una cosa.)`,
        ],
      ],
    },
    {
      t: "p",
      text: "La mayoría de las palabras de las filas de abajo son palabras normales buena parte del tiempo. La prueba es si la frase significa lo mismo al quitar la palabra.",
    },

    { t: "h2", text: "Por qué la gente dice um" },
    {
      t: "p",
      text: `La explicación más conocida es de Herbert Clark y Jean Fox Tree. A partir de una gran colección de conversaciones británicas grabadas, sostuvieron que uh y um son palabras que el hablante elige: uh anuncia una demora corta y um una más larga.[^3] Según esta idea, um le dice a quien escucha: "sigo hablando, espérame".`,
    },
    {
      t: "p",
      text: "No todos lo aceptan. Un estudio de 2005 sobre entrevistas a una figura pública encontró que las pausas después de uh y después de um duraban más o menos lo mismo, y concluyó que los dos sonidos no señalan demoras distintas.[^4] En cualquier caso, las muletillas tienden a aparecer donde el hablante está planeando lo que viene después.",
    },

    { t: "h2", text: "¿Son malas las muletillas?" },
    { t: "p", text: "Las pruebas apuntan en dos direcciones." },
    {
      t: "p",
      text: "Para la memoria de quien escucha, las muletillas pueden ayudar. En un experimento, las personas recordaban mejor las partes de una historia que venían después de un um o un uh que cuando el habla era fluida, y una tos en el mismo lugar empeoraba el recuerdo.[^5] Un intento posterior de repetir el resultado no encontró ese beneficio, así que conviene considerarlo una cuestión abierta.",
    },
    {
      t: "p",
      text: "Para la imagen que da el hablante, las muletillas perjudican. Un experimento con habla no preparada encontró que las pausas llenas bajaban la valoración que hacían los oyentes de lo preparado y lo seguro que estaba el hablante, incluso cuando era un experto.[^6]",
    },
    {
      t: "p",
      text: "La cifra que más se cita viene de Quantified Communications, una empresa de análisis del habla: el hablante medio usa unas cinco muletillas por minuto, y lo óptimo es alrededor de una.[^7] Son datos propios de una empresa, no un estudio revisado por pares, pero dan un objetivo útil.",
    },

    { t: "h2", text: "Las muletillas en las entrevistas" },
    {
      t: "p",
      text: "Una entrevista es donde más cuesta que te consideren menos preparado y menos seguro. El objetivo es usar menos muletillas en los puntos que importan: la primera frase de cada respuesta y el momento en que dices un resultado. Una muletilla en mitad de una respuesta larga pasará desapercibida.",
    },
    {
      t: "ul",
      items: [
        "Cuenta las tuyas con el [contador de muletillas](/tools/filler-word-counter).",
        "Después lee [cómo dejar de decir um](/guides/how-to-stop-saying-um).",
      ],
    },

    { t: "h2", text: "Preguntas" },
    {
      t: "faq",
      items: [
        {
          q: "¿Qué significa filler word?",
          a: "Una filler word, o muletilla, es un sonido o una palabra que llena un hueco en el habla mientras el hablante decide qué decir a continuación. No añade significado a la frase. Um, uh, like y you know son los ejemplos más conocidos en inglés.",
        },
        {
          q: `¿"Like" es siempre una muletilla?`,
          a: `No. En "I like this role" (me gusta este puesto) es un verbo, y en "it works like a queue" (funciona como una cola) es una comparación. Es una muletilla cuando la frase significa lo mismo sin ella.`,
        },
        {
          q: "¿Las muletillas son poco profesionales?",
          a: "Unas pocas son normales y quien escucha rara vez las nota. Los experimentos encuentran que las pausas llenas frecuentes hacen que el hablante parezca menos preparado y menos seguro, y eso importa en una entrevista.",
        },
        {
          q: "¿Otros idiomas tienen muletillas?",
          a: "Sí, aunque los sonidos cambian de un idioma a otro. Esta guía y nuestro contador solo cubren el inglés.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Bortfeld, Leon, Bloom, Schober y Brennan (2001), Language and Speech 44(2)",
      title:
        "Disfluency rates in conversation: effects of age, relationship, topic, role, and gender",
      url: "https://researchconnect.stonybrook.edu/en/publications/disfluency-rates-in-conversation-effects-of-age-relationship-topi/",
      note: "Revisado por pares. La tasa de unas 6 por cada 100 palabras es la cifra que las revisiones posteriores citan de este estudio y de otros relacionados.",
    },
    {
      by: "Laserna, Seih y Pennebaker (2014), Journal of Language and Social Psychology, resumido por la British Psychological Society",
      title: "Links between use of speech fillers and personality",
      url: "https://www.bps.org.uk/research-digest/i-mean-you-know-im-conscientious-person-links-between-use-speech-fillers-and",
      note: "El resumen señala que la relación con la personalidad podría ser un resultado debido al azar.",
    },
    {
      by: "Clark y Fox Tree (2002), Cognition 84",
      title: "Using uh and um in spontaneous speaking",
      url: "https://gwern.net/doc/psychology/linguistics/2002-clark-2.pdf",
      note: "Revisado por pares. Cuestionado después por O'Connell y Kowal (2005).",
    },
    {
      by: "Language Log, University of Pennsylvania",
      title: "On thee-yuh fillers uh and um",
      url: "https://languagelog.ldc.upenn.edu/nll/?p=15718",
      note: "Discusión de las pruebas a favor y en contra de la explicación de la demora.",
    },
    {
      by: "Fraundorf y Watson (2011), Journal of Memory and Language 65(2), resumido por el Beckman Institute",
      title: "Speech fillers and listener recall",
      url: "https://beckman.illinois.edu/news/2012/01/watsonspeechfillers",
      note: "Una replicación parcial de 2021, de Muhlack y colaboradores, no encontró el mismo beneficio.",
    },
    {
      by: "University of California eScholarship",
      title: "Filled pauses and perceived speaker readiness and certainty",
      url: "https://escholarship.org/uc/item/8579j2fh",
    },
    {
      by: "Noah Zandan, Harvard Business Review (2018)",
      title: 'How to stop saying "um," "ah," and "you know"',
      url: "https://hbr.org/2018/08/how-to-stop-saying-um-ah-and-you-know",
      note: "Las cifras proceden de Quantified Communications, una empresa de análisis del habla, y no están revisadas por pares.",
    },
  ],
};

export default page;
