import type { PageContent } from "../types";

const page: PageContent = {
  title: "Questions d'entretien sur l'IA générative, avec réponses",
  description:
    "24 questions d'entretien sur l'IA générative avec des réponses courtes : transformers, tokens, prompts, RAG, fine-tuning et LoRA, évaluation, déploiement.",
  h1: "Questions d'entretien sur l'IA générative et réponses",
  lead: "Voici 24 questions d'entretien sur l'IA générative (gen AI) avec des réponses courtes, du fonctionnement d'un modèle de langage à sa mise en production. Chaque réponse donne les deux ou trois phrases à dire en premier, et ce qui est affirmé sur les techniques nommées vient des articles d'origine cités en fin de page.",
  closing:
    "Connaître la réponse et la dire clairement en quatre-vingt-dix secondes sont deux compétences différentes. Entraînez-vous à la seconde à voix haute.",
  blocks: [
    { t: "h2", text: "À qui ces questions sont posées" },
    {
      t: "p",
      text: "Les questions sur l'IA se posent maintenant en dehors des postes de machine learning. L'analyse de Lightcast pour le Stanford AI Index 2026 montre que 2,5 % de toutes les offres d'emploi aux États-Unis mentionnent désormais des compétences en IA, soit 55 % de plus en un an, et que 51 % des offres qui exigent des compétences en IA se situent en dehors des technologies de l'information et de l'informatique.[^1] Si vous postulez à un poste data, backend ou produit, attendez-vous au moins aux deux premiers groupes ci-dessous.",
    },

    { t: "h2", text: "Comment fonctionnent les modèles" },
    { t: "h3", text: "1. What is generative AI? (qu'est-ce que l'IA générative ?)" },
    {
      t: "p",
      text: "Des modèles qui produisent du contenu nouveau, comme du texte, des images, du son ou du code, en apprenant les régularités de leurs données d'entraînement. Un grand modèle de langage (LLM) génère le texte un token (une unité de texte) à la fois, chacun tiré d'une distribution de probabilité sur ce qui peut suivre.",
    },
    { t: "h3", text: "2. What is a transformer? (qu'est-ce qu'un transformer ?)" },
    {
      t: "p",
      text: "L'architecture de réseau de neurones qui est à la base des modèles de langage actuels, présentée dans l'article de 2017 « Attention Is All You Need ». Elle a remplacé la récurrence par l'attention, ce qui permet au modèle de traiter en parallèle toutes les positions d'une séquence.[^2]",
    },
    { t: "h3", text: "3. What does attention do? (que fait l'attention ?)" },
    {
      t: "p",
      text: "Pour chaque token, elle calcule à quel point chacun des autres tokens du contexte doit influencer sa représentation. C'est ainsi que le modèle relie un pronom au nom auquel il renvoie, même à de nombreux mots de distance.",
    },
    { t: "h3", text: "4. What is a token? (qu'est-ce qu'un token ?)" },
    {
      t: "p",
      text: "L'unité que le modèle lit et écrit : un mot, un fragment de mot ou un signe de ponctuation. Les limites, la vitesse et le prix se comptent tous en tokens, et pour un même texte ce nombre varie d'un modèle à l'autre.",
    },
    {
      t: "h3",
      text: "5. What is the context window? (qu'est-ce que la fenêtre de contexte ?)",
    },
    {
      t: "p",
      text: "Le nombre maximal de tokens que le modèle peut prendre en compte en une fois, en comptant ensemble le prompt (le texte fourni en entrée) et la sortie. Ce qui se trouve en dehors n'existe pas pour le modèle.",
    },
    {
      t: "h3",
      text: "6. What do temperature and top-p control? (que règlent la température et le top-p ?)",
    },
    {
      t: "p",
      text: "La façon dont le token suivant est échantillonné. Avec une température basse, le modèle choisit les tokens les plus probables, ce qui convient à l'extraction et au code. Des valeurs plus élevées ajoutent de la variété, ce qui convient à la recherche d'idées. Le top-p limite l'échantillonnage au plus petit ensemble de tokens dont les probabilités cumulées atteignent p.",
    },
    { t: "h3", text: "7. What is an embedding? (qu'est-ce qu'un embedding ?)" },
    {
      t: "p",
      text: "Une liste de nombres qui représente le sens d'un texte, de sorte que des textes au sens voisin se retrouvent proches les uns des autres. Les embeddings rendent possible la recherche sémantique.",
    },

    { t: "h2", text: "Prompting" },
    {
      t: "h3",
      text: "8. What is the difference between zero-shot and few-shot prompting? (quelle différence entre un prompt zero-shot et un prompt few-shot ?)",
    },
    {
      t: "p",
      text: "En zero-shot, le prompt ne contient que l'instruction. En few-shot, on y ajoute quelques exemples résolus, ce qui aide surtout quand le format de sortie est précis.",
    },
    { t: "h3", text: "9. What is a system prompt? (qu'est-ce qu'un prompt système ?)" },
    {
      t: "p",
      text: "Des instructions fixées par le développeur et valables pour toute la conversation : le rôle, les règles et le contexte. Les messages de l'utilisateur viennent après.",
    },
    {
      t: "h3",
      text: "10. How do you get structured output reliably? (comment obtenir une sortie structurée de façon fiable ?)",
    },
    {
      t: "p",
      text: "Donnez un schéma au modèle et utilisez, quand elle existe, la fonction de sortie structurée ou de tool calling (appel d'outils) du fournisseur. Validez le résultat dans le code et relancez en cas d'échec. Demander poliment du JSON est l'option la moins fiable.",
    },
    {
      t: "h3",
      text: "11. What is a hallucination, and how do you reduce it? (qu'est-ce qu'une hallucination, et comment la réduire ?)",
    },
    {
      t: "p",
      text: "Une sortie fluide et fausse. Vous la réduisez en fournissant au modèle les documents sources, en lui demandant de citer avant de répondre, en l'autorisant à dire qu'il ne sait pas, et en vérifiant les affirmations par rapport à la source.",
    },

    { t: "h2", text: "RAG et fine-tuning" },
    { t: "h3", text: "12. What is RAG? (qu'est-ce que le RAG ?)" },
    {
      t: "p",
      text: "Retrieval-augmented generation, ou génération augmentée par la recherche documentaire : on récupère d'abord les documents pertinents, puis le modèle répond à partir d'eux. L'article de 2020 qui lui a donné son nom associait un générateur à un module de recherche (retriever) sur un index de Wikipédia, et rapportait des sorties plus spécifiques et plus factuelles que celles d'un modèle s'appuyant sur ses seuls paramètres.[^3]",
    },
    { t: "h3", text: "13. Walk me through a RAG pipeline (décrivez-moi un pipeline RAG)" },
    {
      t: "p",
      text: "Découpez les documents en segments (chunks), calculez leurs embeddings et stockez les vecteurs. Au moment de la requête, calculez l'embedding de la question, récupérez les segments les plus proches, reclassez-les si besoin (reranking), et placez les meilleurs dans le prompt avec l'instruction de répondre à partir d'eux et de citer.",
    },
    {
      t: "h3",
      text: "14. How do you choose a chunk size? (comment choisir la taille des chunks ?)",
    },
    {
      t: "p",
      text: "En testant. Les petits segments donnent une recherche précise et perdent le contexte environnant ; les grands gardent le contexte et diluent la correspondance. Partez des unités naturelles du document, comme les sections, et mesurez la qualité de la recherche sur de vraies questions.",
    },
    {
      t: "h3",
      text: "15. When would you fine-tune instead of using RAG? (quand choisir le fine-tuning plutôt que le RAG ?)",
    },
    {
      t: "p",
      text: "Le fine-tuning (le réentraînement d'un modèle sur vos propres exemples) sert à changer le comportement du modèle : son style, son format ou sa compétence sur une tâche étroite. Le RAG sert à changer ce qu'il sait, surtout si ces connaissances évoluent. L'article note qu'on peut remplacer un index de recherche pour mettre à jour les connaissances sans réentraînement.[^3]",
    },
    { t: "h3", text: "16. What is LoRA? (qu'est-ce que LoRA ?)" },
    {
      t: "p",
      text: "Low-rank adaptation, ou adaptation de rang faible : on gèle les poids d'origine et on entraîne à la place de petites matrices ajoutées. Pour GPT-3, l'article fait état de 10 000 fois moins de paramètres entraînables et d'un tiers de la mémoire GPU par rapport à un fine-tuning complet, pour une qualité comparable.[^4]",
    },
    {
      t: "h3",
      text: "17. What is a vector database? (qu'est-ce qu'une base de données vectorielle ?)",
    },
    {
      t: "p",
      text: "Un système de stockage conçu pour trouver rapidement les vecteurs les plus proches d'un vecteur de requête, en général avec un index de plus proches voisins approximatifs. Pour un petit corpus, un simple tableau et une recherche exhaustive peuvent suffire.",
    },

    { t: "h2", text: "Évaluation" },
    {
      t: "h3",
      text: "18. How do you evaluate a generative AI feature? (comment évaluer une fonctionnalité d'IA générative ?)",
    },
    {
      t: "p",
      text: "Rassemblez des entrées réelles dont la bonne sortie est connue, définissez ce que « correct » veut dire pour chacune, et notez chaque modification sur ce jeu. Utilisez des vérifications exactes quand c'est possible, un second modèle comme juge quand ça ne l'est pas, et des personnes sur un échantillon.",
    },
    {
      t: "h3",
      text: "19. How do you evaluate a RAG system specifically? (comment évaluer un système RAG en particulier ?)",
    },
    {
      t: "p",
      text: "En deux parties. La recherche : les bons segments sont-ils remontés ? La génération : la réponse s'appuie-t-elle sur ces segments, et répond-elle à la question ? Une mauvaise réponse peut venir de l'une ou l'autre moitié.",
    },
    {
      t: "h3",
      text: "20. What are the limits of using a model as a judge? (quelles sont les limites d'un modèle utilisé comme juge ?)",
    },
    {
      t: "p",
      text: "Il peut avoir les mêmes angles morts que le modèle évalué et se laisser influencer par un texte bien écrit. Comparez ses notes à des évaluations humaines sur un échantillon avant de vous y fier.",
    },

    { t: "h2", text: "Mise en production" },
    { t: "h3", text: "21. How do you control cost? (comment maîtriser les coûts ?)" },
    {
      t: "p",
      text: "Utilisez le plus petit modèle qui réussit votre évaluation, mettez en cache les débuts de prompt qui se répètent, réduisez le contexte, plafonnez la longueur de sortie, et traitez par lots le travail qui n'est pas urgent.",
    },
    { t: "h3", text: "22. How do you reduce latency? (comment réduire la latence ?)" },
    {
      t: "p",
      text: "Diffusez la sortie en continu (streaming) pour que l'utilisateur voie tout de suite les premiers mots, raccourcissez le prompt et la réponse, lancez en parallèle les appels indépendants, et dirigez les requêtes simples vers un modèle plus rapide.",
    },
    {
      t: "h3",
      text: "23. What are the main security risks? (quels sont les principaux risques de sécurité ?)",
    },
    {
      t: "p",
      text: "L'injection de prompt par la saisie de l'utilisateur ou par les documents récupérés, la fuite de données privées dans les prompts ou les journaux, et le fait d'agir sur une sortie non vérifiée. Considérez tout ce que le modèle lit comme non fiable et tout ce qu'il écrit comme non vérifié.",
    },
    {
      t: "h3",
      text: "24. Tell me about a gen AI project you built (parlez-moi d'un projet d'IA générative que vous avez réalisé)",
    },
    {
      t: "p",
      text: "C'est la question à préparer avec le plus de soin. Abordez le problème, la raison pour laquelle un modèle était le bon outil, la façon dont vous avez mesuré la qualité, une chose qui a échoué et ce que vous avez changé.",
    },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "I built a RAG chatbot over our documentation and it worked really well.\n\n(J'ai développé un chatbot RAG sur notre documentation et il fonctionnait vraiment bien.)",
        },
        {
          who: "i",
          text: "How do you know it worked well? What did you measure?\n\n(Comment savez-vous qu'il fonctionnait bien ? Qu'avez-vous mesuré ?)",
        },
      ],
      caption:
        "Ayez un chiffre prêt : l'exactitude des réponses sur un jeu de test, la part des demandes résolues sans passer par le support (deflection rate), ou le temps gagné.",
    },
    {
      t: "p",
      text: "Si le poste implique des agents, poursuivez avec les [questions d'entretien sur l'IA agentique](/questions/agentic-ai-interview-questions). Pour la question sur le projet, structurez votre réponse avec la [méthode STAR](/guides/star-method).",
    },

    { t: "h2", text: "Questions fréquentes" },
    {
      t: "faq",
      items: [
        {
          q: "Quelles questions comptent le plus pour un jeune diplômé ?",
          a: "Les questions 1 à 13 et la question 24. Un petit projet que vous savez expliquer de bout en bout vaut plus que des définitions apprises par cœur.",
        },
        {
          q: "Faut-il connaître les mathématiques ?",
          a: "Pour les postes d'ingénierie, sachez ce que font l'attention et les embeddings, et pourquoi. Pour les postes de recherche, attendez-vous à devoir en retrouver les formules.",
        },
        {
          q: "À quel point mes réponses doivent-elles être à jour ?",
          a: "Les concepts changent lentement ; les noms de modèles et leurs limites changent tous les quelques mois. Dites quelle version vous avez utilisée et quand, et ne citez pas de chiffres que vous n'avez pas vérifiés récemment.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Lightcast (2026)",
      title: "Four takeaways from the 2026 Stanford AI Index",
      url: "https://lightcast.io/resources/blog/stanford-ai-2026",
      note: "Données sur les offres d'emploi utilisées au chapitre 4 du Stanford AI Index Report.",
    },
    {
      by: "Vaswani et collègues (2017), NeurIPS",
      title: "Attention Is All You Need",
      url: "https://arxiv.org/abs/1706.03762",
      note: "Évalué par les pairs.",
    },
    {
      by: "Lewis et collègues (2020), NeurIPS",
      title: "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
      url: "https://arxiv.org/abs/2005.11401",
      note: "Évalué par les pairs.",
    },
    {
      by: "Hu et collègues (2021)",
      title: "LoRA: Low-Rank Adaptation of Large Language Models",
      url: "https://arxiv.org/abs/2106.09685",
      note: "Le chiffre de 10 000 fois vaut pour GPT-3, dans la configuration propre à l'article.",
    },
  ],
};

export default page;
