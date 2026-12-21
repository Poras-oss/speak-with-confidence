import type { PageContent } from "../types";

const page: PageContent = {
  title: "Questions comportementales en entretien et réponses types",
  description:
    "30 questions comportementales d'entretien classées par compétence, quatre exemples de réponses au format STAR et les relances à prévoir. Avec sources.",
  h1: "Questions comportementales en entretien et exemples de réponses",
  lead: "Les questions comportementales (behavioral interview questions) demandent ce que vous avez fait dans une situation réelle, et commencent en général par « tell me about a time » (racontez-moi une fois où). Vous trouverez ci-dessous 30 questions classées par compétence évaluée, quatre exemples de réponses, et les relances dont les recruteurs se servent pour les vérifier.",
  closing:
    "Choisissez-en cinq et répondez-y à voix haute. Le recruteur posera les relances qu'une liste ne peut pas poser.",
  blocks: [
    { t: "h2", text: "Ce qu'est une question comportementale" },
    {
      t: "p",
      text: "Une question comportementale demande un événement passé précis : « Tell me about a time you missed a deadline. » (Racontez-moi une fois où vous avez manqué une échéance.) Une question situationnelle demande ce que vous feriez : « What would you do if you were about to miss a deadline? » (Que feriez-vous si vous étiez sur le point de manquer une échéance ?) La première évalue ce que vous avez fait, la seconde ce que vous dites que vous feriez.",
    },
    {
      t: "p",
      text: "Une méta-analyse qui a comparé les deux a montré que les questions sur le comportement passé prédisaient mieux la performance au travail que les questions situationnelles quand les réponses étaient notées sur des échelles d'évaluation définies, avec des validités de 0,63 et 0,47.[^1] Les entretiens structurés construits à partir de telles questions sont classés comme le meilleur prédicteur de la performance au travail parmi les méthodes de recrutement courantes.[^2]",
    },

    { t: "h2", text: "30 questions comportementales par compétence" },
    {
      t: "table",
      head: ["Compétence", "Questions"],
      rows: [
        [
          "Travail en équipe",
          "Tell me about a time you worked with someone difficult. (Racontez-moi une fois où vous avez travaillé avec une personne difficile.) Describe a team project that went well and your part in it. (Décrivez un projet d'équipe qui s'est bien passé et votre rôle dans ce projet.) Tell me about a time you helped a teammate who was struggling. (Racontez-moi une fois où vous avez aidé un collègue en difficulté.) Describe a time you disagreed with your team's decision. (Décrivez une fois où vous n'étiez pas d'accord avec la décision de votre équipe.)",
        ],
        [
          "Conflit",
          "Tell me about a disagreement with your manager. (Racontez-moi un désaccord avec votre responsable.) Describe a time you had to give difficult feedback. (Décrivez une fois où vous avez dû faire un retour difficile à entendre.) Tell me about a time you received criticism you thought was unfair. (Racontez-moi une fois où vous avez reçu une critique que vous trouviez injuste.) Describe a conflict between two colleagues that you helped resolve. (Décrivez un conflit entre deux collègues que vous avez aidé à résoudre.)",
        ],
        [
          "Leadership",
          "Tell me about a time you led without formal authority. (Racontez-moi une fois où vous avez dirigé sans autorité hiérarchique.) Describe a time you had to motivate others. (Décrivez une fois où vous avez dû motiver d'autres personnes.) Tell me about a decision you made that was unpopular. (Parlez-moi d'une décision impopulaire que vous avez prise.) Describe a time you delegated something important. (Décrivez une fois où vous avez délégué quelque chose d'important.)",
        ],
        [
          "Résolution de problèmes",
          "Tell me about the hardest problem you have solved. (Parlez-moi du problème le plus difficile que vous ayez résolu.) Describe a time you had to decide with incomplete information. (Décrivez une fois où vous avez dû décider avec des informations incomplètes.) Tell me about a time you found the root cause of a recurring issue. (Racontez-moi une fois où vous avez trouvé la cause profonde d'un problème récurrent.) Describe a time your first solution did not work. (Décrivez une fois où votre première solution n'a pas fonctionné.)",
        ],
        [
          "Échec et apprentissage",
          "Tell me about a time you failed. (Racontez-moi un échec.) Describe a mistake you made and how you handled it. (Décrivez une erreur que vous avez commise et la façon dont vous l'avez gérée.) Tell me about a time you missed a deadline. (Racontez-moi une fois où vous avez manqué une échéance.) Describe feedback that changed how you work. (Décrivez un retour qui a changé votre façon de travailler.)",
        ],
        [
          "Pression et priorités",
          "Tell me about a time you had too much to do. (Racontez-moi une fois où vous aviez trop de choses à faire.) Describe a time priorities changed suddenly. (Décrivez une fois où les priorités ont changé brusquement.) Tell me about working under a tight deadline. (Parlez-moi d'un travail mené avec une échéance serrée.) Describe a time you had to say no. (Décrivez une fois où vous avez dû dire non.)",
        ],
        [
          "Initiative",
          "Tell me about something you improved without being asked. (Parlez-moi de quelque chose que vous avez amélioré sans qu'on vous le demande.) Describe a time you learned a new skill quickly. (Décrivez une fois où vous avez acquis rapidement une nouvelle compétence.) Tell me about a goal you set and reached. (Parlez-moi d'un objectif que vous vous êtes fixé et que vous avez atteint.)",
        ],
        [
          "Clients et parties prenantes",
          "Tell me about a time you dealt with an unhappy customer. (Racontez-moi une fois où vous avez eu affaire à un client mécontent.) Describe a time you had to explain something technical to a non-technical person. (Décrivez une fois où vous avez dû expliquer un point technique à quelqu'un qui n'est pas du métier.) Tell me about a time you persuaded someone to change their mind. (Racontez-moi une fois où vous avez convaincu quelqu'un de changer d'avis.)",
        ],
      ],
    },

    { t: "h2", text: "Comment répondre : la méthode STAR" },
    {
      t: "p",
      text: "La structure habituelle est STAR : situation, task (tâche), action, result (résultat). DDI indique avoir introduit ce format en 1974 avec son système d'entretien Targeted Selection.[^3] Gardez la situation et la tâche courtes et consacrez l'essentiel de la réponse à ce que vous avez fait. Un guide estime que l'action peut occuper jusqu'à 60 % de votre temps de parole.[^4] La méthode complète, avec un modèle à remplir, se trouve dans le [guide de la méthode STAR](/guides/star-method).",
    },

    { t: "h2", text: "Exemples de réponses" },
    {
      t: "h3",
      text: "Tell me about a time you disagreed with your manager (racontez-moi un désaccord avec votre responsable)",
    },
    {
      t: "answer",
      text: `"My manager wanted to launch a pricing page on a Friday before a holiday week. I was the only engineer who would be on call, and I thought the risk was too high. I wrote up what could break and how long each fix would take, and asked for fifteen minutes to walk through it. We agreed to launch on the Tuesday with a feature flag. Two bugs came up that day, and both were fixed within the hour because the team was in the office."\n\n(Mon responsable voulait mettre en ligne une page de tarifs un vendredi, juste avant une semaine de congés. J'étais le seul ingénieur qui serait d'astreinte, et je trouvais le risque trop élevé. J'ai mis par écrit ce qui pouvait casser et le temps que prendrait chaque correction, et j'ai demandé quinze minutes pour lui présenter le tout. Nous avons convenu de lancer le mardi, avec un feature flag. Deux bugs sont apparus ce jour-là, et les deux ont été corrigés dans l'heure parce que l'équipe était au bureau.)`,
    },
    { t: "h3", text: "Tell me about a time you failed (racontez-moi un échec)" },
    {
      t: "answer",
      text: `"In my first year I estimated a data migration at two weeks without checking the legacy schema. It took six, and it delayed another team's release. I told both managers in week two, as soon as I knew, and we cut the scope so the other team could ship. Since then I spend a day investigating before I give any estimate longer than a week, and I state what I have not checked."\n\n(Pendant ma première année, j'ai estimé une migration de données à deux semaines sans vérifier l'ancien schéma. Elle en a pris six, et elle a retardé la mise en production d'une autre équipe. J'ai prévenu les deux responsables la deuxième semaine, dès que je l'ai su, et nous avons réduit le périmètre pour que l'autre équipe puisse livrer. Depuis, je passe une journée à me renseigner avant de donner une estimation supérieure à une semaine, et je précise ce que je n'ai pas vérifié.)`,
    },
    {
      t: "h3",
      text: "Describe a time you led without authority (décrivez une fois où vous avez dirigé sans autorité hiérarchique)",
    },
    {
      t: "answer",
      text: `"Our on-call handovers were verbal, and incidents kept getting dropped between shifts. I had no say over the other teams' processes. I wrote a one-page handover template, used it myself for a month, and shared the two incidents it had caught. Three other teams adopted it within the quarter, and dropped incidents went from about four a month to one."\n\n(Nos passations d'astreinte se faisaient à l'oral, et des incidents se perdaient régulièrement d'une équipe de garde à la suivante. Je n'avais pas mon mot à dire sur les processus des autres équipes. J'ai rédigé un modèle de passation d'une page, je l'ai utilisé moi-même pendant un mois, puis j'ai partagé les deux incidents qu'il avait permis de rattraper. Trois autres équipes l'ont adopté dans le trimestre, et les incidents perdus sont passés d'environ quatre par mois à un.)`,
    },
    {
      t: "h3",
      text: "Tell me about a time you worked under pressure (racontez-moi une fois où vous avez travaillé sous pression)",
    },
    {
      t: "answer",
      text: `"A client moved a demo forward by a week while two of our five people were on leave. I listed every remaining task, marked the four the demo could not run without, and told the client which three features would be shown as mock-ups. We delivered those four working, the demo went ahead, and the client signed the next phase."\n\n(Un client a avancé une démonstration d'une semaine alors que deux des cinq membres de notre équipe étaient en congé. J'ai listé toutes les tâches restantes, repéré les quatre sans lesquelles la démonstration ne pouvait pas tourner, et indiqué au client les trois fonctionnalités qui seraient présentées sous forme de maquettes. Nous avons livré ces quatre tâches en état de marche, la démonstration a eu lieu, et le client a signé la phase suivante.)`,
    },
    {
      t: "p",
      text: "Ces exemples servent à montrer la forme. Vos réponses doivent s'appuyer sur vos propres événements et vos propres chiffres.",
    },

    { t: "h2", text: "Les relances qui mettent une réponse comportementale à l'épreuve" },
    {
      t: "p",
      text: "Une histoire préparée est facile à raconter. Les recruteurs la vérifient avec des questions d'approfondissement (probing questions), que la principale revue de la recherche sur l'entretien structuré traite comme un sujet à part entière.[^5] Attendez-vous à certaines de celles-ci :",
    },
    {
      t: "ul",
      items: [
        "What was your part, separate from the team's? (Quelle a été votre part, distincte de celle de l'équipe ?)",
        "What did you consider and reject? (Qu'avez-vous envisagé puis écarté ?)",
        "How did you know it worked? (Comment avez-vous su que cela avait fonctionné ?)",
        "What would you do differently? (Que feriez-vous différemment ?)",
        "What did the other person think of the outcome? (Qu'a pensé l'autre personne du résultat ?)",
      ],
    },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "We had a conflict about the design, but we talked it through and found a compromise.\n\n(Nous avons eu un conflit sur la conception, mais nous en avons discuté et trouvé un compromis.)",
        },
        {
          who: "i",
          text: "What exactly did you say to them?\n\n(Que leur avez-vous dit exactement ?)",
        },
      ],
      caption:
        "« We talked it through » (nous en avons discuté) cache l'action. Dites ce que vous avez dit ou fait.",
    },

    { t: "h2", text: "Comment se préparer" },
    {
      t: "ol",
      items: [
        "Rédigez six histoires tirées des trois dernières années : un conflit, un échec, une réussite, une fois où vous avez dirigé, une fois sous pression, et une fois où vous avez appris quelque chose.",
        "Pour chacune, notez le chiffre qui montre le résultat.",
        "Reliez ces histoires aux huit compétences ci-dessus. Six bonnes histoires couvrent la plupart des 30 questions.",
        "Dites chacune à voix haute en moins de deux minutes. Une [simulation d'entretien à l'oral](/voice-mock-interview) vous les posera et relancera.",
      ],
    },
    {
      t: "p",
      text: "Pour les questions propres à l'entretien RH, voyez les [questions d'entretien RH](/guides/hr-interview-questions).",
    },

    { t: "h2", text: "Questions fréquentes" },
    {
      t: "faq",
      items: [
        {
          q: "Qu'est-ce qu'une question comportementale en entretien ?",
          a: "Une question sur la façon dont vous avez agi dans une situation passée précise. Elle commence en général par « tell me about a time » ou « describe a situation where » (décrivez une situation où).",
        },
        {
          q: "Quelle doit être la durée d'une réponse comportementale ?",
          a: "Une à deux minutes. Au-delà, le recruteur perd le fil, et vous ne laissez pas de place aux relances.",
        },
        {
          q: "Et si je n'ai aucune expérience professionnelle ?",
          a: "Appuyez-vous sur des projets d'études, des stages, du bénévolat ou un emploi à temps partiel. Le recruteur regarde comment vous avez agi, et un projet de groupe comporte lui aussi des conflits, des échéances et des échecs.",
        },
        {
          q: "Puis-je utiliser la même histoire pour plusieurs questions ?",
          a: "Oui, dans des entretiens différents. Dans un même entretien, changez d'histoire à chaque fois pour que le recruteur voie une plus grande part de votre expérience.",
        },
        {
          q: "Peut-on parler d'un véritable échec ?",
          a: "Oui, et c'est ce qu'on attend de vous. Choisissez-en un dont la cause vous revient, dont les dégâts sont restés limités, et après lequel vous avez changé quelque chose.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Taylor et Small (2002), Journal of Occupational and Organizational Psychology 75",
      title:
        "Asking applicants what they would do versus what they did do: a meta-analytic comparison of situational and past behaviour employment interview questions",
      url: "https://doi.org/10.1348/096317902320369712",
      note: "Méta-analyse évaluée par les pairs.",
    },
    {
      by: "Sackett, Zhang, Berry et Lievens (2022), Journal of Applied Psychology 107(11)",
      title: "Revisiting meta-analytic estimates of validity in personnel selection",
      url: "https://doi.org/10.1037/apl0000994",
      note: "Méta-analyse évaluée par les pairs.",
    },
    {
      by: "DDI",
      title: "STAR method",
      url: "https://www.ddi.com/solutions/behavioral-interviewing/star-method",
      note: "Le récit que l'entreprise fait elle-même de l'origine de la méthode.",
    },
    {
      by: "Built In",
      title: "How to use the STAR interview method to land a job",
      url: "https://builtin.com/articles/star-method",
    },
    {
      by: "Levashina, Hartwell, Morgeson et Campion (2014), Personnel Psychology 67",
      title:
        "The structured employment interview: narrative and quantitative review of the research literature",
      url: "https://doi.org/10.1111/peps.12052",
      note: "Revue de littérature évaluée par les pairs.",
    },
  ],
};

export default page;
