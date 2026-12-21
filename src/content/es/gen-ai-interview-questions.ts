import type { PageContent } from "../types";

const page: PageContent = {
  title: "Preguntas de entrevista de IA generativa y respuestas",
  description:
    "24 preguntas de entrevista de IA generativa con respuesta breve: transformers, tokens, prompts, RAG, fine-tuning, LoRA, evaluación y despliegue. Con fuentes.",
  h1: "Preguntas de entrevista de IA generativa (gen AI) y sus respuestas",
  lead: "Aquí tienes 24 preguntas de entrevista de IA generativa con respuestas breves, desde cómo funciona un modelo de lenguaje hasta cómo se pone uno en producción. Cada respuesta da las dos o tres frases que conviene decir primero, y lo que se afirma sobre técnicas con nombre propio sale de los artículos originales que aparecen al final.",
  closing:
    "Saber la respuesta y decirla con claridad en noventa segundos son habilidades distintas. Practica la segunda en voz alta.",
  blocks: [
    { t: "h2", text: "A quién le hacen estas preguntas" },
    {
      t: "p",
      text: "Las preguntas sobre IA ya aparecen fuera de los puestos de machine learning. El análisis de Lightcast para el Stanford AI Index de 2026 encontró que el 2.5% de todas las ofertas de empleo de Estados Unidos menciona ya competencias de IA, un 55% más que un año antes, y que el 51% de las ofertas que exigen competencias de IA está fuera de TI y de la informática.[^1] Si te presentas a un puesto de datos, de backend o de producto, espera al menos los dos primeros grupos de abajo.",
    },

    { t: "h2", text: "Cómo funcionan los modelos" },
    { t: "h3", text: "1. What is generative AI? (¿qué es la IA generativa?)" },
    {
      t: "p",
      text: "Modelos que producen contenido nuevo, como texto, imágenes, audio o código, tras aprender los patrones de los datos de entrenamiento. Un modelo de lenguaje grande (LLM) genera el texto token a token, y elige cada token (la unidad de texto del modelo) de una distribución de probabilidad sobre lo que podría venir después.",
    },
    { t: "h3", text: "2. What is a transformer? (¿qué es un transformer?)" },
    {
      t: "p",
      text: 'La arquitectura de red neuronal en la que se basan los modelos de lenguaje actuales, presentada en el artículo de 2017 "Attention Is All You Need". Sustituyó la recurrencia por la atención, que permite al modelo procesar en paralelo todas las posiciones de una secuencia.[^2]',
    },
    { t: "h3", text: "3. What does attention do? (¿qué hace la atención?)" },
    {
      t: "p",
      text: "Para cada token, calcula cuánto debe influir en su representación cada uno de los demás tokens del contexto. Así es como el modelo relaciona un pronombre con el sustantivo al que se refiere, aunque estén separados por muchas palabras.",
    },
    { t: "h3", text: "4. What is a token? (¿qué es un token?)" },
    {
      t: "p",
      text: "La unidad que un modelo lee y escribe: una palabra, parte de una palabra o un signo de puntuación. Los límites, la velocidad y el precio se cuentan en tokens, y el número de tokens de un mismo texto cambia de un modelo a otro.",
    },
    {
      t: "h3",
      text: "5. What is the context window? (¿qué es la ventana de contexto?)",
    },
    {
      t: "p",
      text: "El número máximo de tokens que el modelo puede tener en cuenta a la vez, sumando el prompt (el texto de entrada) y la salida. Lo que queda fuera no existe para el modelo.",
    },
    {
      t: "h3",
      text: "6. What do temperature and top-p control? (¿qué controlan la temperatura y top-p?)",
    },
    {
      t: "p",
      text: "Cómo se muestrea el token siguiente. Con una temperatura baja, el modelo elige los tokens más probables, lo que va bien para extraer datos y para código. Los valores más altos añaden variedad, lo que va bien para generar ideas. Top-p limita el muestreo al conjunto más pequeño de tokens cuyas probabilidades suman p.",
    },
    { t: "h3", text: "7. What is an embedding? (¿qué es un embedding?)" },
    {
      t: "p",
      text: "Una lista de números que representa el significado de un fragmento de texto, de modo que los textos parecidos quedan cerca unos de otros. Los embeddings son lo que hace posible la búsqueda semántica.",
    },

    { t: "h2", text: "Prompts" },
    {
      t: "h3",
      text: "8. What is the difference between zero-shot and few-shot prompting? (¿qué diferencia hay entre un prompt zero-shot y uno few-shot?)",
    },
    {
      t: "p",
      text: "Zero-shot da solo la instrucción. Few-shot añade al prompt unos pocos ejemplos resueltos, lo que ayuda sobre todo cuando el formato de salida es específico.",
    },
    { t: "h3", text: "9. What is a system prompt? (¿qué es un system prompt?)" },
    {
      t: "p",
      text: "El system prompt (prompt de sistema) son las instrucciones que fija el desarrollador y que se aplican a toda la conversación: el rol, las reglas y el contexto. Los mensajes del usuario van después.",
    },
    {
      t: "h3",
      text: "10. How do you get structured output reliably? (¿cómo se consigue una salida estructurada de forma fiable?)",
    },
    {
      t: "p",
      text: "Dale al modelo un esquema y usa la función de salida estructurada o de tool calling (llamada a herramientas) del proveedor cuando exista. Valida el resultado en el código y reintenta si falla. Pedir el JSON con amabilidad es la opción menos fiable.",
    },
    {
      t: "h3",
      text: "11. What is a hallucination, and how do you reduce it? (¿qué es una alucinación y cómo se reduce?)",
    },
    {
      t: "p",
      text: "Una salida que suena fluida y es incorrecta. Se reduce dando al modelo el material de origen, pidiéndole que cite antes de responder, permitiéndole decir que no lo sabe y comprobando lo que afirma con la fuente.",
    },

    { t: "h2", text: "RAG y fine-tuning" },
    { t: "h3", text: "12. What is RAG? (¿qué es RAG?)" },
    {
      t: "p",
      text: "Retrieval-augmented generation (generación aumentada por recuperación): primero se recuperan los documentos relevantes y después el modelo responde a partir de ellos. El artículo de 2020 que le dio nombre combinó un generador con un recuperador sobre un índice de Wikipedia e informó de una salida más específica y más fiel a los hechos que la de un modelo que trabaja solo con sus parámetros.[^3]",
    },
    {
      t: "h3",
      text: "13. Walk me through a RAG pipeline (explícame paso a paso un pipeline de RAG)",
    },
    {
      t: "p",
      text: "Divide los documentos en chunks (fragmentos), calcula sus embeddings y guarda los vectores. En el momento de la consulta, calcula el embedding de la pregunta, recupera los chunks más cercanos, reordénalos si quieres (rerank) y pon los mejores en el prompt con la instrucción de responder a partir de ellos y citar.",
    },
    {
      t: "h3",
      text: "14. How do you choose a chunk size? (¿cómo se elige el tamaño de los chunks?)",
    },
    {
      t: "p",
      text: "Probando. Los chunks pequeños recuperan con precisión y pierden el contexto de alrededor; los grandes conservan el contexto y diluyen la coincidencia. Empieza por las unidades naturales del documento, como las secciones, y mide la calidad de la recuperación con preguntas reales.",
    },
    {
      t: "h3",
      text: "15. When would you fine-tune instead of using RAG? (¿cuándo harías fine-tuning en lugar de usar RAG?)",
    },
    {
      t: "p",
      text: "Haz fine-tuning (ajuste fino del modelo) para cambiar cómo se comporta: su estilo, su formato o su habilidad en una tarea concreta. Usa RAG para cambiar lo que sabe, sobre todo si ese conocimiento cambia. El artículo señala que un índice de recuperación se puede sustituir para actualizar el conocimiento sin reentrenar.[^3]",
    },
    { t: "h3", text: "16. What is LoRA? (¿qué es LoRA?)" },
    {
      t: "p",
      text: "Low-rank adaptation (adaptación de bajo rango): se congelan los pesos originales y se entrenan unas matrices pequeñas añadidas. Para GPT-3, el artículo informa de 10 000 veces menos parámetros entrenables y un tercio de la memoria de GPU frente al fine-tuning completo, con una calidad similar.[^4]",
    },
    {
      t: "h3",
      text: "17. What is a vector database? (¿qué es una base de datos vectorial?)",
    },
    {
      t: "p",
      text: "Un almacén hecho para encontrar con rapidez los vectores más cercanos a un vector de consulta, normalmente con un índice de vecinos más cercanos aproximados. Para un corpus pequeño puede bastar con un array normal y una búsqueda por fuerza bruta.",
    },

    { t: "h2", text: "Evaluación" },
    {
      t: "h3",
      text: "18. How do you evaluate a generative AI feature? (¿cómo se evalúa una función de IA generativa?)",
    },
    {
      t: "p",
      text: "Reúne entradas reales con salidas correctas conocidas, define qué significa correcto para cada una y puntúa cada cambio con ese conjunto. Usa comprobaciones exactas donde puedas, un segundo modelo como juez donde no puedas, y personas para una muestra.",
    },
    {
      t: "h3",
      text: "19. How do you evaluate a RAG system specifically? (¿cómo se evalúa en concreto un sistema RAG?)",
    },
    {
      t: "p",
      text: "En dos partes. Recuperación: ¿volvieron los chunks correctos? Generación: ¿la respuesta se apoya en esos chunks y contesta a la pregunta? Una respuesta incorrecta puede venir de cualquiera de las dos mitades.",
    },
    {
      t: "h3",
      text: "20. What are the limits of using a model as a judge? (¿qué límites tiene usar un modelo como juez?)",
    },
    {
      t: "p",
      text: "Puede compartir los puntos ciegos del modelo al que juzga y dejarse llevar por un texto fluido. Compara sus puntuaciones con valoraciones humanas en una muestra antes de fiarte de él.",
    },

    { t: "h2", text: "Ponerlo en producción" },
    { t: "h3", text: "21. How do you control cost? (¿cómo se controla el coste?)" },
    {
      t: "p",
      text: "Usa el modelo más pequeño que supere tu evaluación, guarda en caché los prefijos de prompt que se repiten, recorta el contexto, limita la longitud de la salida y procesa por lotes el trabajo que no es urgente.",
    },
    { t: "h3", text: "22. How do you reduce latency? (¿cómo se reduce la latencia?)" },
    {
      t: "p",
      text: "Envía la salida en streaming para que el usuario vea las primeras palabras enseguida, acorta el prompt y la respuesta, ejecuta en paralelo las llamadas independientes y dirige las peticiones sencillas a un modelo más rápido.",
    },
    {
      t: "h3",
      text: "23. What are the main security risks? (¿cuáles son los principales riesgos de seguridad?)",
    },
    {
      t: "p",
      text: "La prompt injection (inyección de prompts) a través de la entrada del usuario o de los documentos recuperados, la filtración de datos privados en prompts o registros, y actuar a partir de una salida sin verificar. Trata todo lo que el modelo lee como no fiable y todo lo que escribe como no verificado.",
    },
    {
      t: "h3",
      text: "24. Tell me about a gen AI project you built (háblame de un proyecto de IA generativa que hayas hecho)",
    },
    {
      t: "p",
      text: "Es la que debes preparar con más cuidado. Cubre el problema, por qué un modelo era la herramienta adecuada, cómo mediste la calidad, una cosa que falló y qué cambiaste.",
    },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "I built a RAG chatbot over our documentation and it worked really well.\n\n(Hice un chatbot con RAG sobre nuestra documentación y funcionó muy bien.)",
        },
        {
          who: "i",
          text: "How do you know it worked well? What did you measure?\n\n(¿Cómo sabes que funcionó bien? ¿Qué mediste?)",
        },
      ],
      caption:
        "Ten una cifra preparada: el acierto de las respuestas en un conjunto de prueba, la tasa de consultas resueltas sin pasar por una persona (deflection rate) o el tiempo ahorrado.",
    },
    {
      t: "p",
      text: "Si el puesto incluye agentes, sigue con las [preguntas de entrevista sobre IA agéntica](/questions/agentic-ai-interview-questions). Para la pregunta sobre el proyecto, estructura tu respuesta con el [método STAR](/guides/star-method).",
    },

    { t: "h2", text: "Preguntas" },
    {
      t: "faq",
      items: [
        {
          q: "¿Qué preguntas importan más para un recién graduado?",
          a: "Las preguntas 1 a 13 y la 24. Un proyecto pequeño que puedas explicar de principio a fin vale más que las definiciones memorizadas.",
        },
        {
          q: "¿Necesito saber las matemáticas?",
          a: "Para puestos de ingeniería, debes saber qué hacen la atención y los embeddings y por qué. Para puestos de investigación, espera que te pidan derivarlos.",
        },
        {
          q: "¿Hasta qué punto deben estar al día mis respuestas?",
          a: "Los conceptos cambian despacio; los nombres de los modelos y sus límites cambian cada pocos meses. Di qué versión usaste y cuándo, y no cites cifras que no hayas comprobado hace poco.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Lightcast (2026)",
      title: "Four takeaways from the 2026 Stanford AI Index",
      url: "https://lightcast.io/resources/blog/stanford-ai-2026",
      note: "Datos de ofertas de empleo usados en el capítulo 4 del Stanford AI Index Report.",
    },
    {
      by: "Vaswani y colaboradores (2017), NeurIPS",
      title: "Attention Is All You Need",
      url: "https://arxiv.org/abs/1706.03762",
      note: "Revisado por pares.",
    },
    {
      by: "Lewis y colaboradores (2020), NeurIPS",
      title: "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
      url: "https://arxiv.org/abs/2005.11401",
      note: "Revisado por pares.",
    },
    {
      by: "Hu y colaboradores (2021)",
      title: "LoRA: Low-Rank Adaptation of Large Language Models",
      url: "https://arxiv.org/abs/2106.09685",
      note: "La cifra de 10 000 veces corresponde a GPT-3 en la configuración del propio artículo.",
    },
  ],
};

export default page;
