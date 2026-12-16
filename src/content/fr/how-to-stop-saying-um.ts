import type { PageContent } from "../types";

const page: PageContent = {
  title: "Arrêter de dire « euh » (um) en entretien et en présentation",
  description:
    "Sept étapes pour supprimer les um et les uh de votre discours, en commençant par les compter. D'après la recherche publiée et des données de communication.",
  h1: "Comment arrêter de dire « euh » (um)",
  lead: "Remplacez le um, le « euh » de l'anglais, par une pause silencieuse. Comptez combien de fois vous le dites, repérez les moments où il apparaît, et entraînez-vous à laisser un blanc à cet endroit. D'après les données de Quantified Communications, un orateur moyen utilise environ cinq mots parasites par minute, pour un optimum d'environ un.",
  closing:
    "Le rapport d'une simulation d'entretien indique vos mots parasites par minute et les réponses qui en contenaient le plus.",
  blocks: [
    { t: "h2", text: "L'objectif à viser" },
    {
      t: "p",
      text: "Vous n'avez pas besoin d'arriver à zéro. Quantified Communications, une société qui analyse des enregistrements de parole, indique qu'un orateur moyen utilise environ cinq mots parasites par minute, alors que l'optimum est d'environ un. La même analyse a constaté qu'un orateur moyen ne fait que 3,5 pauses par minute, ce qui est trop peu.[^1] Moins de mots parasites et plus de pauses, c'est le même changement vu sous deux angles.",
    },
    {
      t: "p",
      text: "L'effort en vaut la peine avant un entretien. Dans une expérience menée sur de la parole non préparée, les pauses remplies faisaient baisser les notes attribuées par les auditeurs à la préparation et à l'assurance de l'orateur.[^4]",
    },

    { t: "h2", text: "Sept étapes" },

    { t: "h3", text: "1. Comptez-les" },
    {
      t: "p",
      text: "Vous n'entendez pas vos propres mots parasites pendant que vous parlez. Enregistrez une réponse d'une minute et comptez, ou collez la transcription dans le [compteur de mots parasites](/tools/filler-word-counter). Les clubs Toastmasters le font à chaque réunion : un membre, l'Ah-Counter (le compteur de « euh »), note les sons et les mots parasites de chaque orateur et en rend compte à la fin.[^3]",
    },

    { t: "h3", text: "2. Repérez où ils tombent" },
    {
      t: "p",
      text: "Les mots parasites ne sont pas répartis de façon uniforme. L'analyse de conversations enregistrées menée par Clark et Fox Tree décrit um comme l'annonce d'un délai plus long, celui qui survient quand la personne prépare une nouvelle idée.[^2] En pratique, cela correspond au début d'une réponse et aux transitions entre deux points. Marquez ces endroits dans votre transcription.",
    },

    { t: "h3", text: "3. Associez le mot parasite à un petit geste" },
    {
      t: "p",
      text: "Zandan conseille d'associer chaque mot parasite à un geste physique, par exemple vous tapoter la jambe, chaque fois que vous vous y prenez.[^1] Ce geste rend perceptible une habitude inconsciente. Faites-le pendant quelques jours dans vos conversations ordinaires avant d'essayer de changer quoi que ce soit.",
    },

    { t: "h3", text: "4. Mettez une pause à la place du um" },
    {
      t: "p",
      text: "Dès que vous sentez le mot parasite arriver, fermez la bouche et ne dites rien. Une pause allant jusqu'à cinq secondes a peu de chances de gêner les auditeurs.[^1] Une seconde suffit en général pour trouver le mot suivant.",
    },

    { t: "h3", text: "5. Décidez de votre première phrase avant de parler" },
    {
      t: "p",
      text: `Beaucoup de réponses commencent par « so, um » (« donc, euh ») parce que la personne a commencé à parler avant d'avoir choisi une direction. Respirez après la question, choisissez la première phrase, puis lancez-vous. En entretien, reprendre une partie de la question ("The project I'm proudest of is...", soit « Le projet dont je suis le plus fier est... ») vous donne cette seconde.`,
    },

    { t: "h3", text: "6. Demandez à quelqu'un de vous faire signe" },
    {
      t: "p",
      text: "Demandez à un ami de taper dans ses mains ou de claquer des doigts chaque fois que vous employez un mot parasite en répondant à une question d'entraînement.[^1] C'est inconfortable, et c'est pour cette raison même que cela agit vite.",
    },

    { t: "h3", text: "7. Répétez les réponses que vous allez donner" },
    {
      t: "p",
      text: "Les locuteurs sont plus disfluents quand la tâche est plus difficile,[^6] et une réponse que vous n'avez jamais dite à voix haute est plus difficile qu'une réponse que vous avez dite cinq fois. Pour une présentation, la règle de Zandan est d'une heure d'entraînement par minute de parole.[^1] Pour un entretien, dites à voix haute vos réponses aux dix questions les plus probables, jusqu'à ce que la première phrase de chacune vienne sans réfléchir.",
    },

    { t: "h2", text: "En entretien" },
    {
      t: "ul",
      items: [
        "Faites une pause après la question. Une seconde de silence à ce moment-là est normale.",
        "Ralentissez votre première phrase. C'est la vitesse qui fait passer la bouche devant la pensée.",
        `Si vous perdez le fil, arrêtez-vous et dites "let me put that another way" (je vais le formuler autrement). C'est plus net que trois mots parasites d'affilée.`,
        "Préparez les questions posées presque à chaque fois, en commençant par [« tell me about yourself » (parlez-moi de vous)](/guides/tell-me-about-yourself).",
      ],
    },

    { t: "h2", text: "En présentation" },
    {
      t: "p",
      text: "Les mots parasites s'accumulent aux changements de diapositive. Rédigez une phrase de liaison pour chaque transition et apprenez ces phrases, même si vous improvisez le reste. Regardez une personne pendant que vous terminez une phrase, puis faites une pause en déplaçant votre regard vers la suivante.",
    },

    { t: "h2", text: "Quand le um ne pose pas de problème" },
    {
      t: "p",
      text: "Un article plus récent de la Harvard Business Review défend l'idée que les mots parasites sont utiles dans certaines situations.[^5] Pour en savoir plus sur ce que dit la recherche, consultez le guide sur les [mots parasites](/guides/filler-words).",
    },

    { t: "h2", text: "Questions fréquentes" },
    {
      t: "faq",
      items: [
        {
          q: "Pourquoi est-ce que je dis autant um ?",
          a: "Le um apparaît quand vous commencez à parler avant d'avoir décidé quoi dire. Il vous garde la parole pendant que vous réfléchissez. Le trac aggrave les choses, parce que vous parlez plus vite et vous vous laissez moins de temps pour penser.",
        },
        {
          q: "Combien de temps faut-il pour arrêter ?",
          a: "Aucun chiffre n'a été publié. L'habitude est inconsciente : le premier progrès vient donc du fait de l'entendre, ce qu'une seule réponse enregistrée permet. La réduire demande de s'entraîner plusieurs fois sur les mêmes réponses.",
        },
        {
          q: "Faut-il éliminer tous les um ?",
          a: "Non. L'article de la Harvard Business Review qui a popularisé l'objectif d'un par minute dit aussi que quelques mots parasites peuvent rendre un orateur plus proche de son public. Cherchez à supprimer ceux qui se trouvent en début de phrase.",
        },
        {
          q: "Une pause vaut-elle vraiment mieux qu'un um ?",
          a: "D'après le même article, une pause allant jusqu'à cinq secondes a peu de chances de gêner un auditoire. Pour la personne qui parle, elle paraît bien plus longue qu'elle ne l'est à l'écoute.",
        },
        {
          q: "Est-ce que ça marche aussi pour « like » (genre) et « you know » (tu vois) ?",
          a: "Oui. La méthode est la même : repérez le mot, puis laissez un silence là où il viendrait.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Noah Zandan, Harvard Business Review (2018)",
      title: 'How to stop saying "um," "ah," and "you know"',
      url: "https://hbr.org/2018/08/how-to-stop-saying-um-ah-and-you-know",
      note: "Les chiffres viennent de Quantified Communications, une société d'analyse de la parole, et n'ont pas été évalués par les pairs.",
    },
    {
      by: "Clark et Fox Tree (2002), Cognition 84",
      title: "Using uh and um in spontaneous speaking",
      url: "https://gwern.net/doc/psychology/linguistics/2002-clark-2.pdf",
      note: "Évalué par les pairs.",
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
      by: "Bortfeld, Leon, Bloom, Schober et Brennan (2001), Language and Speech 44(2)",
      title:
        "Disfluency rates in conversation: effects of age, relationship, topic, role, and gender",
      url: "https://researchconnect.stonybrook.edu/en/publications/disfluency-rates-in-conversation-effects-of-age-relationship-topi/",
      note: "Évalué par les pairs.",
    },
  ],
};

export default page;
