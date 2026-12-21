import type { PageContent } from "../types";

const page: PageContent = {
  title: "Questions d'entretien sur l'IA agentique, avec réponses",
  description:
    "24 questions d'entretien sur l'IA agentique et leurs réponses courtes : agents et workflows, outils, ReAct, mémoire, MCP, multi-agents, évaluation, sécurité.",
  h1: "Questions d'entretien sur l'IA agentique et réponses",
  lead: "Voici 24 questions d'entretien sur l'IA agentique (agentic AI) avec des réponses courtes, classées des bases à la conception de systèmes. Chaque réponse correspond aux deux ou trois phrases qu'un recruteur veut entendre en premier, et les définitions viennent des sources publiées citées en fin de page.",
  closing:
    "Expliquer la conception d'un agent à voix haute est plus difficile que lire un article sur le sujet. Entraînez-vous avec un recruteur qui demande pourquoi.",
  blocks: [
    { t: "h2", text: "Pourquoi ces questions sont posées aujourd'hui" },
    {
      t: "p",
      text: "L'analyse de Lightcast pour le Stanford AI Index 2026 montre que les offres mentionnant des compétences en IA agentique sont passées de 0,06 % des offres d'emploi aux États-Unis en 2024 à 0,23 % en 2025.[^1] Gartner prévoit que 33 % des applications logicielles d'entreprise intégreront de l'IA agentique d'ici 2028, contre moins de 1 % en 2024.[^2]",
    },
    {
      t: "p",
      text: "Le même communiqué de Gartner prédit que plus de 40 % des projets d'IA agentique seront annulés d'ici fin 2027, en raison de leur coût, d'une valeur mal établie ou de contrôles des risques insuffisants.[^2] Attendez-vous à des questions qui vérifient si vous savez quand un agent est le mauvais choix.",
    },

    { t: "h2", text: "Les bases" },
    { t: "h3", text: "1. What is an AI agent? (qu'est-ce qu'un agent IA ?)" },
    {
      t: "p",
      text: "Un système dans lequel un modèle de langage décide lui-même de l'étape suivante : quel outil appeler, avec quelle entrée, et quand s'arrêter. Anthropic le définit comme un système où le modèle dirige dynamiquement son propre processus et son utilisation des outils.[^3]",
    },
    {
      t: "h3",
      text: "2. How is an agent different from a workflow? (quelle différence entre un agent et un workflow ?)",
    },
    {
      t: "p",
      text: "Dans un workflow (un enchaînement d'étapes), les étapes sont fixées dans le code et le modèle les remplit. Dans un agent, le modèle choisit les étapes à l'exécution. Les workflows sont plus prévisibles et moins coûteux ; les agents traitent les tâches dont les étapes ne peuvent pas être connues à l'avance.[^3]",
    },
    { t: "h3", text: "3. What is an augmented LLM? (qu'est-ce qu'un LLM augmenté ?)" },
    {
      t: "p",
      text: "Un modèle auquel on a ajouté de la recherche documentaire (retrieval), des outils et de la mémoire. C'est la brique de base des workflows comme des agents.[^3]",
    },
    {
      t: "h3",
      text: "4. When should you not build an agent? (quand ne faut-il pas construire d'agent ?)",
    },
    {
      t: "p",
      text: "Quand un seul appel au modèle ou un workflow fixe fait le travail. Un agent gagne en souplesse au prix de la latence et du coût. Le conseil habituel est donc de partir de la conception la plus simple et de n'ajouter de l'autonomie que si le gain se mesure.[^3]",
    },
    { t: "h3", text: "5. What is the agent loop? (qu'est-ce que la boucle de l'agent ?)" },
    {
      t: "p",
      text: "Observer, décider, agir, recommencer. Le modèle lit la tâche et les résultats obtenus jusque-là, choisit une action, le système l'exécute, et le résultat retourne dans le contexte jusqu'à ce que le modèle estime avoir terminé ou qu'une limite soit atteinte.",
    },

    { t: "h2", text: "Outils et raisonnement" },
    {
      t: "h3",
      text: "6. What is tool calling? (qu'est-ce que le tool calling, l'appel d'outils ?)",
    },
    {
      t: "p",
      text: "Le modèle produit une requête structurée, en général du JSON conforme à un schéma que vous lui avez fourni, puis votre code l'exécute et renvoie le résultat. Le modèle n'exécute jamais rien lui-même.",
    },
    { t: "h3", text: "7. What is ReAct? (qu'est-ce que ReAct ?)" },
    {
      t: "p",
      text: "Un schéma issu d'un article de 2022, dans lequel le modèle alterne étapes de raisonnement et actions. Le raisonnement planifie et ajuste l'action suivante, et l'action apporte des informations extérieures. Les auteurs ont montré qu'il réduisait les hallucinations par rapport au raisonnement seul sur des tâches de questions-réponses.[^4]",
    },
    {
      t: "h3",
      text: "8. How do you write a good tool description? (comment rédiger une bonne description d'outil ?)",
    },
    {
      t: "p",
      text: "Donnez à l'outil un nom qui dit ce qu'il fait, précisez quand l'utiliser et quand ne pas l'utiliser, décrivez chaque paramètre, et renvoyez des erreurs sur lesquelles le modèle peut agir. Une description vague est une cause fréquente de mauvais appels d'outils.",
    },
    {
      t: "h3",
      text: "9. What is the Model Context Protocol? (qu'est-ce que le Model Context Protocol, ou MCP ?)",
    },
    {
      t: "p",
      text: "Un standard ouvert publié par Anthropic en novembre 2024 pour connecter les applications d'IA à des sources de données et à des outils. Un serveur MCP peut servir tout client qui parle le protocole, ce qui remplace une intégration sur mesure pour chaque couple application-outil.[^5]",
    },
    {
      t: "h3",
      text: "10. What are the common workflow patterns? (quels sont les schémas de workflow courants ?)",
    },
    {
      t: "p",
      text: "Prompt chaining (chaînage de prompts), routing (routage), parallelization (parallélisation), orchestrator-workers (orchestrateur et exécutants) et evaluator-optimizer (évaluateur et optimiseur).[^3] Préparez un cas d'usage pour chacun : par exemple, le routing pour des demandes de support de types différents, et l'evaluator-optimizer pour une traduction qui a besoin d'une relecture.",
    },

    { t: "h2", text: "Mémoire et contexte" },
    {
      t: "h3",
      text: "11. What kinds of memory can an agent have? (quels types de mémoire un agent peut-il avoir ?)",
    },
    {
      t: "p",
      text: "La mémoire à court terme est la fenêtre de contexte : la conversation et les résultats d'outils obtenus jusque-là. La mémoire à long terme est tout ce qui est stocké en dehors, comme des fichiers, une base de données ou une base vectorielle, et que l'agent relit quand il en a besoin.",
    },
    {
      t: "h3",
      text: "12. What happens when the context window fills up? (que se passe-t-il quand la fenêtre de contexte est pleine ?)",
    },
    {
      t: "p",
      text: "Il faut supprimer du contenu ancien, le résumer ou le déplacer vers un stockage externe. Une troncature naïve fait perdre les instructions de départ. La plupart des systèmes conservent donc la tâche et les décisions importantes, et compressent le milieu.",
    },
    {
      t: "h3",
      text: "13. How is retrieval used in an agent? (comment un agent utilise-t-il la recherche documentaire ?)",
    },
    {
      t: "p",
      text: "Comme un outil. Au lieu d'une seule recherche avant la réponse du modèle, l'agent décide quand chercher, lit les résultats, et peut chercher à nouveau avec une meilleure requête.",
    },

    { t: "h2", text: "Systèmes multi-agents" },
    {
      t: "h3",
      text: "14. When does a multi-agent design make sense? (quand une architecture multi-agents se justifie-t-elle ?)",
    },
    {
      t: "p",
      text: "Quand les sous-tâches sont assez indépendantes pour s'exécuter en parallèle, ou qu'elles ont besoin de contextes séparés pour que l'une n'évince pas l'autre. Elle consomme plus de tokens (les unités de texte que le modèle lit et écrit) et ajoute des échecs de coordination, donc l'agent unique reste le choix par défaut.",
    },
    {
      t: "h3",
      text: "15. What is the orchestrator-workers pattern? (qu'est-ce que le schéma orchestrator-workers ?)",
    },
    {
      t: "p",
      text: "Un modèle principal découpe la tâche en sous-tâches à l'exécution, confie chacune à un modèle exécutant, puis combine les résultats. À la différence de la parallélisation, les sous-tâches ne sont pas connues à l'avance.[^3]",
    },
    {
      t: "h3",
      text: "16. How do agents hand work to each other? (comment les agents se transmettent-ils le travail ?)",
    },
    {
      t: "p",
      text: "Par un brief écrit. L'agent qui reçoit le travail ne voit que ce qu'on lui donne. La transmission doit donc indiquer l'objectif, ce qui a déjà été essayé et la forme attendue du résultat.",
    },

    { t: "h2", text: "Évaluation et fiabilité" },
    { t: "h3", text: "17. How do you evaluate an agent? (comment évaluer un agent ?)" },
    {
      t: "p",
      text: "D'abord sur le résultat : la tâche s'est-elle terminée dans le bon état ? Ensuite sur le chemin suivi : nombre d'étapes, erreurs d'outils, coût et durée. Constituez un jeu fixe de tâches dont le bon résultat est connu, et relancez-le à chaque modification.",
    },
    {
      t: "h3",
      text: "18. Why do agents fail on long tasks? (pourquoi les agents échouent-ils sur les tâches longues ?)",
    },
    {
      t: "p",
      text: "Les erreurs se cumulent. Si chaque étape est correcte 95 % du temps, une tâche de 20 étapes se termine sans erreur environ 36 % du temps (0,95 à la puissance 20). Les remèdes sont les points de contrôle, les étapes de vérification et des tâches plus courtes.",
    },
    {
      t: "h3",
      text: "19. How do you stop an agent looping forever? (comment empêcher un agent de boucler indéfiniment ?)",
    },
    {
      t: "p",
      text: "Fixez dans le code des limites strictes sur le nombre d'étapes, la durée et la dépense, détectez les appels identiques répétés, et donnez au modèle un moyen de s'arrêter et de signaler qu'il est bloqué.",
    },
    { t: "h3", text: "20. How do you debug an agent? (comment déboguer un agent ?)" },
    {
      t: "p",
      text: "Enregistrez chaque entrée du modèle, chaque appel d'outil et chaque résultat sous forme de trace, puis lisez la trace d'une exécution en échec à partir de la première étape fausse. La cause est souvent un contexte manquant ou un outil mal décrit.",
    },

    { t: "h2", text: "Sécurité" },
    {
      t: "h3",
      text: "21. What is prompt injection? (qu'est-ce qu'une injection de prompt ?)",
    },
    {
      t: "p",
      text: "Un texte présent dans ce que l'agent lit, comme une page web ou un e-mail, et rédigé pour ressembler à une instruction. La défense consiste à traiter la sortie des outils comme des données, à limiter ce que l'agent peut faire, et à exiger une validation pour les actions qui ne peuvent pas être annulées.",
    },
    {
      t: "h3",
      text: "22. What does human in the loop mean here? (que veut dire ici « human in the loop », l'humain dans la boucle ?)",
    },
    {
      t: "p",
      text: "Une personne valide certaines actions avant leur exécution, par exemple envoyer de l'argent, supprimer des données ou écrire à un client. Établissez la liste selon le caractère réversible de l'action.",
    },
    {
      t: "h3",
      text: "23. What is least privilege for an agent? (qu'est-ce que le moindre privilège pour un agent ?)",
    },
    {
      t: "p",
      text: "Ne lui donnez que les outils et les identifiants dont la tâche a besoin, avec le périmètre le plus étroit possible. Un agent qui ne fait que lire ne peut rien supprimer.",
    },

    { t: "h2", text: "Une question de conception pour s'entraîner" },
    {
      t: "h3",
      text: "24. Design an agent that handles customer refund requests (concevez un agent qui traite les demandes de remboursement des clients)",
    },
    {
      t: "p",
      text: "Une bonne réponse aborde, dans l'ordre : la nécessité même d'un agent, les outils (consultation de la commande, consultation de la politique de remboursement, remboursement), les actions soumises à validation, la façon dont vous l'évalueriez, et ce qui se passe quand il n'est pas sûr.",
    },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "I'd build an agent with access to the orders database and the payments API.\n\n(Je construirais un agent ayant accès à la base de données des commandes et à l'API de paiement.)",
        },
        {
          who: "i",
          text: "Why an agent? What part of this can't a fixed workflow do?\n\n(Pourquoi un agent ? Quelle partie de ce travail un workflow fixe ne peut-il pas faire ?)",
        },
      ],
      caption: "Ayez une raison prête, ou dites que vous commenceriez par un workflow.",
    },
    {
      t: "p",
      text: "Pour l'ensemble plus large des questions sur les modèles, voyez les [questions d'entretien sur l'IA générative](/questions/gen-ai-interview-questions). Pour répéter à voix haute vos réponses de conception de systèmes, essayez une [simulation d'entretien à l'oral](/voice-mock-interview).",
    },

    { t: "h2", text: "Questions fréquentes" },
    {
      t: "faq",
      items: [
        {
          q: "Que doit préparer un jeune diplômé pour un entretien sur l'IA agentique ?",
          a: "Les questions 1 à 10 et un petit projet. Construisez un agent avec deux ou trois outils, et sachez expliquer une chose qui n'a pas marché et comment vous l'avez corrigée.",
        },
        {
          q: "Faut-il connaître un framework en particulier ?",
          a: "Connaissez-en un assez bien pour expliquer ce qu'il fait à votre place, et sachez décrire la même boucle sans lui. Les recruteurs interrogent plus souvent sur les concepts que sur l'API d'une bibliothèque.",
        },
        {
          q: "Ces questions sont-elles les mêmes que celles sur l'IA générative ?",
          a: "Elles se recoupent. Les questions sur l'IA générative portent sur le modèle lui-même : transformers, RAG et fine-tuning. Les questions sur l'IA agentique portent sur ce que vous construisez autour du modèle.",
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
      by: "Gartner (25 juin 2025)",
      title: "Gartner predicts over 40% of agentic AI projects will be canceled by end of 2027",
      url: "https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027",
      note: "Prévision d'analystes, pas une mesure.",
    },
    {
      by: "Anthropic (décembre 2024)",
      title: "Building effective agents",
      url: "https://www.anthropic.com/engineering/building-effective-agents",
    },
    {
      by: "Yao et collègues (2022), publié à ICLR 2023",
      title: "ReAct: Synergizing Reasoning and Acting in Language Models",
      url: "https://arxiv.org/abs/2210.03629",
      note: "Évalué par les pairs.",
    },
    {
      by: "Anthropic (25 novembre 2024)",
      title: "Introducing the Model Context Protocol",
      url: "https://www.anthropic.com/news/model-context-protocol",
    },
  ],
};

export default page;
