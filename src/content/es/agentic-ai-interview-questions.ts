import type { PageContent } from "../types";

const page: PageContent = {
  title: "Preguntas de entrevista sobre IA agéntica y respuestas",
  description:
    "24 preguntas de entrevista sobre IA agéntica con respuesta breve: agentes, workflows, herramientas, ReAct, memoria, MCP, multiagente, evaluación y seguridad.",
  h1: "Preguntas de entrevista sobre IA agéntica (agentic AI) y sus respuestas",
  lead: "Aquí tienes 24 preguntas de entrevista sobre IA agéntica con respuestas breves, agrupadas desde lo básico hasta el diseño de sistemas. Cada respuesta son las dos o tres frases que el entrevistador quiere oír primero, y las definiciones salen de las fuentes publicadas que aparecen al final.",
  closing:
    "Explicar en voz alta el diseño de un agente es más difícil que leer sobre uno. Practica con un entrevistador que pregunta por qué.",
  blocks: [
    { t: "h2", text: "Por qué se hacen ahora estas preguntas" },
    {
      t: "p",
      text: "El análisis de Lightcast para el Stanford AI Index de 2026 encontró que las ofertas que mencionan competencias de IA agéntica pasaron del 0.06% de las ofertas de empleo de Estados Unidos en 2024 al 0.23% en 2025.[^1] Gartner prevé que el 33% de las aplicaciones de software empresarial incluirá IA agéntica en 2028, frente a menos del 1% en 2024.[^2]",
    },
    {
      t: "p",
      text: "El mismo comunicado de Gartner predice que más del 40% de los proyectos de IA agéntica se cancelará antes de que acabe 2027 por el coste, por un valor poco claro o por controles de riesgo débiles.[^2] Espera preguntas que comprueben si sabes cuándo un agente es la opción equivocada.",
    },

    { t: "h2", text: "Lo básico" },
    { t: "h3", text: "1. What is an AI agent? (¿qué es un agente de IA?)" },
    {
      t: "p",
      text: "Un sistema en el que un modelo de lenguaje decide su propio paso siguiente: qué herramienta llamar, con qué entrada y cuándo parar. La definición de Anthropic es un sistema en el que el modelo dirige de forma dinámica su propio proceso y su uso de herramientas.[^3]",
    },
    {
      t: "h3",
      text: "2. How is an agent different from a workflow? (¿en qué se diferencia un agente de un workflow?)",
    },
    {
      t: "p",
      text: "En un workflow (un flujo de trabajo) los pasos están fijados en el código y el modelo los va completando. En un agente, el modelo elige los pasos en tiempo de ejecución. Los workflows son más predecibles y más baratos; los agentes resuelven tareas cuyos pasos no se pueden conocer de antemano.[^3]",
    },
    { t: "h3", text: "3. What is an augmented LLM? (¿qué es un LLM aumentado?)" },
    {
      t: "p",
      text: "Un modelo al que se le han añadido recuperación de información, herramientas y memoria. Es la pieza con la que se construyen tanto los workflows como los agentes.[^3]",
    },
    {
      t: "h3",
      text: "4. When should you not build an agent? (¿cuándo no conviene construir un agente?)",
    },
    {
      t: "p",
      text: "Cuando una sola llamada al modelo o un workflow fijo hacen el trabajo. Los agentes dan flexibilidad a cambio de latencia y coste, así que el consejo habitual es empezar por el diseño más simple y añadir autonomía solo cuando ayude de forma medible.[^3]",
    },
    { t: "h3", text: "5. What is the agent loop? (¿qué es el bucle del agente?)" },
    {
      t: "p",
      text: "Observar, decidir, actuar y repetir. El modelo lee la tarea y los resultados obtenidos hasta el momento, elige una acción, el sistema la ejecuta y el resultado vuelve al contexto, hasta que el modelo decide que ha terminado o se alcanza un límite.",
    },

    { t: "h2", text: "Herramientas y razonamiento" },
    { t: "h3", text: "6. What is tool calling? (¿qué es tool calling?)" },
    {
      t: "p",
      text: "En tool calling (la llamada a herramientas), el modelo emite una petición estructurada, normalmente un JSON que sigue un esquema que le diste, y tu código la ejecuta y devuelve el resultado. El modelo nunca ejecuta nada por sí mismo.",
    },
    { t: "h3", text: "7. What is ReAct? (¿qué es ReAct?)" },
    {
      t: "p",
      text: "Un patrón de un artículo de 2022 en el que el modelo alterna pasos de razonamiento con acciones. El razonamiento planifica y actualiza la acción siguiente, y la acción trae información de fuera. Los autores mostraron que reducía las alucinaciones frente al razonamiento solo en tareas de respuesta a preguntas.[^4]",
    },
    {
      t: "h3",
      text: "8. How do you write a good tool description? (¿cómo se escribe una buena descripción de una herramienta?)",
    },
    {
      t: "p",
      text: "Dale un nombre que diga lo que hace, indica cuándo usarla y cuándo no, describe cada parámetro y devuelve errores con los que el modelo pueda hacer algo. Una descripción vaga es una causa frecuente de llamadas a la herramienta equivocada.",
    },
    {
      t: "h3",
      text: "9. What is the Model Context Protocol? (¿qué es el Model Context Protocol?)",
    },
    {
      t: "p",
      text: "Un estándar abierto que Anthropic publicó en noviembre de 2024 para conectar aplicaciones de IA con fuentes de datos y herramientas. Un servidor MCP puede atender a cualquier cliente que hable el protocolo, lo que sustituye a una integración a medida para cada pareja.[^5]",
    },
    {
      t: "h3",
      text: "10. What are the common workflow patterns? (¿cuáles son los patrones de workflow habituales?)",
    },
    {
      t: "p",
      text: "Prompt chaining (encadenar prompts), routing (enrutamiento), parallelization (paralelización), orchestrator-workers (orquestador y trabajadores) y evaluator-optimizer (evaluador y optimizador).[^3] Ten preparado un caso de uso para cada uno: por ejemplo, routing para consultas de soporte de distintos tipos, y evaluator-optimizer para una traducción que necesita una pasada de revisión.",
    },

    { t: "h2", text: "Memoria y contexto" },
    {
      t: "h3",
      text: "11. What kinds of memory can an agent have? (¿qué tipos de memoria puede tener un agente?)",
    },
    {
      t: "p",
      text: "La memoria a corto plazo es la ventana de contexto: la conversación y los resultados de las herramientas hasta el momento. La memoria a largo plazo es todo lo que se guarda fuera de ella, como archivos, una base de datos o un almacén vectorial, y que el agente vuelve a leer cuando lo necesita.",
    },
    {
      t: "h3",
      text: "12. What happens when the context window fills up? (¿qué pasa cuando se llena la ventana de contexto?)",
    },
    {
      t: "p",
      text: "El contenido antiguo hay que descartarlo, resumirlo o moverlo a un almacenamiento externo. Si se trunca sin más, se pierden las instrucciones originales, así que la mayoría de los sistemas conserva la tarea y las decisiones importantes y comprime la parte central.",
    },
    {
      t: "h3",
      text: "13. How is retrieval used in an agent? (¿cómo se usa la recuperación de información en un agente?)",
    },
    {
      t: "p",
      text: "Como una herramienta. En lugar de recuperar una sola vez antes de que el modelo responda, el agente decide cuándo buscar, lee los resultados y puede volver a buscar con una consulta mejor.",
    },

    { t: "h2", text: "Sistemas multiagente" },
    {
      t: "h3",
      text: "14. When does a multi-agent design make sense? (¿cuándo tiene sentido un diseño multiagente?)",
    },
    {
      t: "p",
      text: "Cuando las subtareas son lo bastante independientes para ejecutarse en paralelo, o necesitan un contexto separado para que una no le quite espacio a otra. Gasta más tokens y añade fallos de coordinación, así que la opción por defecto es un solo agente.",
    },
    {
      t: "h3",
      text: "15. What is the orchestrator-workers pattern? (¿qué es el patrón orchestrator-workers?)",
    },
    {
      t: "p",
      text: "Un modelo principal divide la tarea en subtareas en tiempo de ejecución, entrega cada una a un modelo trabajador y combina los resultados. Se diferencia de la paralelización en que las subtareas no se conocen de antemano.[^3]",
    },
    {
      t: "h3",
      text: "16. How do agents hand work to each other? (¿cómo se pasan el trabajo los agentes?)",
    },
    {
      t: "p",
      text: "Con un encargo por escrito. El agente que lo recibe solo ve lo que se le da, así que el traspaso debe indicar el objetivo, lo que ya se ha probado y cómo debe ser el resultado.",
    },

    { t: "h2", text: "Evaluación y fiabilidad" },
    { t: "h3", text: "17. How do you evaluate an agent? (¿cómo se evalúa un agente?)" },
    {
      t: "p",
      text: "Primero por los resultados: ¿terminó la tarea en el estado correcto? Después por el camino: número de pasos, errores de herramientas, coste y tiempo. Crea un conjunto fijo de tareas con resultados correctos conocidos y vuelve a ejecutarlo con cada cambio.",
    },
    {
      t: "h3",
      text: "18. Why do agents fail on long tasks? (¿por qué fallan los agentes en tareas largas?)",
    },
    {
      t: "p",
      text: "Los errores se acumulan. Si cada paso sale bien el 95% de las veces, una tarea de 20 pasos termina sin errores alrededor del 36% de las veces (0.95 elevado a 20). Las soluciones son los puntos de control, los pasos de verificación y las tareas más cortas.",
    },
    {
      t: "h3",
      text: "19. How do you stop an agent looping forever? (¿cómo evitas que un agente entre en un bucle infinito?)",
    },
    {
      t: "p",
      text: "Pon en el código límites estrictos de pasos, tiempo y gasto, detecta las llamadas idénticas repetidas y dale al modelo una forma de parar e informar de que está atascado.",
    },
    { t: "h3", text: "20. How do you debug an agent? (¿cómo se depura un agente?)" },
    {
      t: "p",
      text: "Registra cada entrada al modelo, cada llamada a una herramienta y cada resultado en una traza, y lee la traza de una ejecución fallida a partir del primer paso equivocado. La causa suele ser que falta contexto o que una herramienta no está clara.",
    },

    { t: "h2", text: "Seguridad" },
    { t: "h3", text: "21. What is prompt injection? (¿qué es prompt injection?)" },
    {
      t: "p",
      text: "Prompt injection (inyección de prompts) es texto escrito para parecer una instrucción dentro de algo que el agente lee, como una página web o un correo. La defensa es tratar la salida de las herramientas como datos, limitar lo que el agente puede hacer y exigir aprobación para las acciones que no se pueden deshacer.",
    },
    {
      t: "h3",
      text: "22. What does human in the loop mean here? (¿qué significa aquí human in the loop?)",
    },
    {
      t: "p",
      text: "Human in the loop (una persona en el circuito) significa que una persona aprueba ciertas acciones antes de que se ejecuten, como enviar dinero, borrar datos o escribir a un cliente. Decide la lista según lo reversible que sea la acción.",
    },
    {
      t: "h3",
      text: "23. What is least privilege for an agent? (¿qué es el mínimo privilegio para un agente?)",
    },
    {
      t: "p",
      text: "Darle solo las herramientas y las credenciales que la tarea necesita, con el alcance más reducido posible. Un agente que solo lee no puede borrar.",
    },

    { t: "h2", text: "Una pregunta de diseño para practicar" },
    {
      t: "h3",
      text: "24. Design an agent that handles customer refund requests (diseña un agente que gestione las solicitudes de reembolso de los clientes)",
    },
    {
      t: "p",
      text: "Una buena respuesta cubre, por este orden: si esto necesita siquiera un agente, las herramientas (consulta de pedidos, consulta de la política y reembolso), qué acciones requieren aprobación, cómo lo evaluarías y qué pasa cuando el agente no está seguro.",
    },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "I'd build an agent with access to the orders database and the payments API.\n\n(Construiría un agente con acceso a la base de datos de pedidos y a la API de pagos.)",
        },
        {
          who: "i",
          text: "Why an agent? What part of this can't a fixed workflow do?\n\n(¿Por qué un agente? ¿Qué parte de esto no puede hacer un workflow fijo?)",
        },
      ],
      caption: "Ten un motivo preparado, o di que empezarías con un workflow.",
    },
    {
      t: "p",
      text: "Para el conjunto más amplio de preguntas sobre los modelos, mira las [preguntas de entrevista de IA generativa](/questions/gen-ai-interview-questions). Para ensayar en voz alta respuestas de diseño de sistemas, prueba un [simulacro de entrevista por voz](/voice-mock-interview).",
    },

    { t: "h2", text: "Preguntas" },
    {
      t: "faq",
      items: [
        {
          q: "¿Qué debe preparar un recién graduado para entrevistas sobre IA agéntica?",
          a: "Las preguntas 1 a 10 y un proyecto pequeño. Construye un agente con dos o tres herramientas, y prepárate para explicar una cosa que salió mal y cómo la arreglaste.",
        },
        {
          q: "¿Necesito conocer un framework concreto?",
          a: "Conoce uno lo bastante bien para explicar qué hace por ti, y sé capaz de describir el mismo bucle sin él. Los entrevistadores preguntan por conceptos más a menudo que por la API de una biblioteca.",
        },
        {
          q: "¿Son estas preguntas las mismas que las de IA generativa?",
          a: "Se solapan. Las preguntas de IA generativa tratan del modelo en sí: transformers, RAG y fine-tuning. Las de IA agéntica tratan de lo que construyes alrededor del modelo.",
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
      by: "Gartner (25 de junio de 2025)",
      title: "Gartner predicts over 40% of agentic AI projects will be canceled by end of 2027",
      url: "https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027",
      note: "Previsión de analistas, no una medición.",
    },
    {
      by: "Anthropic (diciembre de 2024)",
      title: "Building effective agents",
      url: "https://www.anthropic.com/engineering/building-effective-agents",
    },
    {
      by: "Yao y colaboradores (2022), publicado en ICLR 2023",
      title: "ReAct: Synergizing Reasoning and Acting in Language Models",
      url: "https://arxiv.org/abs/2210.03629",
      note: "Revisado por pares.",
    },
    {
      by: "Anthropic (25 de noviembre de 2024)",
      title: "Introducing the Model Context Protocol",
      url: "https://www.anthropic.com/news/model-context-protocol",
    },
  ],
};

export default page;
