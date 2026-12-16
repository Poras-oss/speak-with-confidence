import type { PageContent } from "../types";

const page: PageContent = {
  title: "Cómo dejar de decir um en entrevistas y presentaciones",
  description:
    "Siete pasos para quitar um y uh de tu inglés hablado, empezando por contar cuántos dices. Basado en investigación publicada y datos de comunicación.",
  h1: "Cómo dejar de decir um",
  lead: "Sustituye el um (el sonido de duda del inglés, como «eh») por una pausa en silencio. Cuenta cuántas veces lo dices, encuentra los momentos en que aparece y practica dejar un hueco ahí. Los datos de Quantified Communications sitúan al hablante medio en unas cinco muletillas por minuto y lo óptimo en alrededor de una.",
  closing:
    "El informe de un simulacro de entrevista muestra tus muletillas por minuto y qué respuestas tuvieron más.",
  blocks: [
    { t: "h2", text: "Cuál es el objetivo" },
    {
      t: "p",
      text: "No hace falta llegar a cero. Quantified Communications, una empresa que analiza el habla grabada, indica que el hablante medio usa unas cinco muletillas por minuto, mientras que lo óptimo es alrededor de una. El mismo análisis encontró que el hablante medio hace solo 3.5 pausas por minuto, que son muy pocas.[^1] Menos muletillas y más pausas son el mismo cambio visto desde dos lados.",
    },
    {
      t: "p",
      text: "Vale la pena el esfuerzo antes de una entrevista. En un experimento con habla no preparada, las pausas llenas bajaron la valoración que hacían los oyentes de lo preparado y lo seguro que estaba el hablante.[^4]",
    },

    { t: "h2", text: "Siete pasos" },

    { t: "h3", text: "1. Cuéntalas" },
    {
      t: "p",
      text: "No puedes oír tus propias muletillas mientras hablas. Graba una respuesta de un minuto y cuenta, o pega la transcripción en el [contador de muletillas](/tools/filler-word-counter). Los clubes de Toastmasters lo hacen en cada reunión: un miembro, el Ah-Counter, anota los sonidos y las palabras de relleno de cada orador y los comunica al final.[^3]",
    },

    { t: "h3", text: "2. Encuentra dónde caen" },
    {
      t: "p",
      text: "Las muletillas no se reparten de forma uniforme. El análisis de conversaciones grabadas de Clark y Fox Tree describe um como el anuncio de una demora más larga, la que se produce cuando el hablante está planeando una idea nueva.[^2] En la práctica, eso significa el principio de una respuesta y las uniones entre un punto y otro. Marca esos lugares en tu transcripción.",
    },

    { t: "h3", text: "3. Asocia la muletilla a una acción pequeña" },
    {
      t: "p",
      text: "El consejo de Zandan es unir cada muletilla a una acción física, como darte un toque en la pierna, cada vez que te sorprendas diciéndola.[^1] El toque hace perceptible un hábito inconsciente. Hazlo durante unos días en conversaciones normales antes de intentar cambiar nada.",
    },

    { t: "h3", text: "4. Pon una pausa donde estaba el um" },
    {
      t: "p",
      text: "Cuando ya notes que la muletilla está por salir, cierra la boca y no digas nada. Es poco probable que una pausa de hasta cinco segundos moleste a quien escucha.[^1] Un segundo suele bastar para encontrar la palabra siguiente.",
    },

    { t: "h3", text: "5. Decide tu primera frase antes de hablar" },
    {
      t: "p",
      text: `Muchas respuestas empiezan con "so, um" (algo como «entonces, eh») porque quien habla arrancó antes de elegir una dirección. Respira después de la pregunta, elige la primera frase y entonces empieza. En una entrevista, repetir parte de la pregunta ("The project I'm proudest of is...", el proyecto del que estoy más orgulloso es...) te da ese segundo.`,
    },

    { t: "h3", text: "6. Pide a alguien que te avise" },
    {
      t: "p",
      text: "Pide a un amigo que dé una palmada o chasquee los dedos cada vez que uses una muletilla mientras respondes a una pregunta de práctica.[^1] Es incómodo, y por eso mismo funciona rápido.",
    },

    { t: "h3", text: "7. Ensaya las respuestas que vas a dar" },
    {
      t: "p",
      text: "Los hablantes son más disfluentes cuando la tarea es más difícil,[^6] y una respuesta que nunca has dicho en voz alta es más difícil que una que has dicho cinco veces. Para una presentación, la regla de Zandan es una hora de práctica por cada minuto de exposición.[^1] Para una entrevista, di en voz alta tus respuestas a las diez preguntas más probables hasta que la primera frase de cada una salga sin pensar.",
    },

    { t: "h2", text: "En una entrevista" },
    {
      t: "ul",
      items: [
        "Haz una pausa después de la pregunta. Un segundo de silencio ahí es normal.",
        "Di más despacio tu primera frase. La velocidad es lo que hace que la boca vaya por delante de la idea.",
        `Si pierdes el hilo, para y di "let me put that another way" (déjame decirlo de otra manera). Queda más limpio que tres muletillas seguidas.`,
        `Prepara las preguntas que se hacen casi siempre, empezando por ["tell me about yourself" (háblame de ti)](/guides/tell-me-about-yourself).`,
      ],
    },

    { t: "h2", text: "En una presentación" },
    {
      t: "p",
      text: "Las muletillas se concentran en los cambios de diapositiva. Escribe una frase de enlace para cada transición y apréndete esas frases aunque improvises el resto. Mira a una persona mientras terminas una frase y haz una pausa al pasar la mirada a la siguiente.",
    },

    { t: "h2", text: "Cuándo el um no es un problema" },
    {
      t: "p",
      text: "Un artículo posterior de Harvard Business Review defiende que las muletillas son útiles en algunas situaciones.[^5] Para saber más sobre lo que dice la investigación, consulta la guía sobre las [muletillas](/guides/filler-words).",
    },

    { t: "h2", text: "Preguntas" },
    {
      t: "faq",
      items: [
        {
          q: "¿Por qué digo um tantas veces?",
          a: "El um aparece cuando empiezas a hablar antes de haber decidido qué decir. Te guarda el turno mientras planeas. Los nervios lo empeoran porque hablas más rápido y te dejas menos tiempo para pensar.",
        },
        {
          q: "¿Cuánto se tarda en dejarlo?",
          a: "No hay una cifra publicada. El hábito es inconsciente, así que el primer avance llega al oírlo, y para eso basta una sola respuesta grabada. Reducirlo requiere practicar varias veces las mismas respuestas.",
        },
        {
          q: "¿Debo eliminar todos los um?",
          a: "No. El artículo de Harvard Business Review que popularizó el objetivo de una por minuto también dice que unas pocas muletillas pueden hacer que el hablante resulte más cercano. Intenta quitar las que van al principio de las frases.",
        },
        {
          q: "¿De verdad una pausa es mejor que un um?",
          a: "Según el mismo artículo, es poco probable que una pausa de hasta cinco segundos moleste al público. A quien habla se le hace mucho más larga de lo que suena.",
        },
        {
          q: `¿Esto sirve también para "like" y "you know"?`,
          a: "Sí, sirve también para like y you know (parecidas a «o sea» y «¿sabes?»). El método es el mismo: fíjate en la palabra y después deja un silencio donde iría.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Noah Zandan, Harvard Business Review (2018)",
      title: 'How to stop saying "um," "ah," and "you know"',
      url: "https://hbr.org/2018/08/how-to-stop-saying-um-ah-and-you-know",
      note: "Las cifras proceden de Quantified Communications, una empresa de análisis del habla, y no están revisadas por pares.",
    },
    {
      by: "Clark y Fox Tree (2002), Cognition 84",
      title: "Using uh and um in spontaneous speaking",
      url: "https://gwern.net/doc/psychology/linguistics/2002-clark-2.pdf",
      note: "Revisado por pares.",
    },
    {
      by: "Toastmasters International",
      title: "Ah-Counter",
      url: "https://www.toastmasters.org/membership/club-meeting-roles/ah-counter",
    },
    {
      by: "University of California eScholarship",
      title: "Filled pauses and perceived speaker readiness and certainty",
      url: "https://escholarship.org/uc/item/8579j2fh",
    },
    {
      by: "Harvard Business Review (2019)",
      title: 'Why filler words like "um" and "ah" are actually useful',
      url: "https://hbr.org/2019/08/why-filler-words-like-um-and-ah-are-actually-useful",
    },
    {
      by: "Bortfeld, Leon, Bloom, Schober y Brennan (2001), Language and Speech 44(2)",
      title:
        "Disfluency rates in conversation: effects of age, relationship, topic, role, and gender",
      url: "https://researchconnect.stonybrook.edu/en/publications/disfluency-rates-in-conversation-effects-of-age-relationship-topi/",
      note: "Revisado por pares.",
    },
  ],
};

export default page;
