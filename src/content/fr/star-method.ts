import type { PageContent } from "../types";

const page: PageContent = {
  title: "Méthode STAR en entretien : exemples et modèle",
  description:
    "Ce qu'est la méthode STAR, la durée de chaque partie, un modèle à remplir, trois exemples détaillés et les erreurs qui affaiblissent une réponse STAR.",
  h1: "La méthode STAR en entretien : exemples et modèle",
  lead: "La méthode STAR sert à répondre en quatre parties aux questions d'entretien sur votre expérience passée : situation, task (tâche), action et result (résultat). Consacrez environ deux phrases aux deux premières, l'essentiel de votre temps à l'action, et terminez par un résultat chiffré.",
  closing:
    "Rédigez une réponse STAR, puis dites-la à voix haute à un recruteur qui demande ce que vous avez laissé de côté.",
  blocks: [
    { t: "h2", text: "Ce que signifie STAR" },
    {
      t: "table",
      head: ["Partie", "Ce qu'il faut dire", "Part de la réponse"],
      rows: [
        ["Situation", "Où et quand cela s'est passé, en une ou deux phrases.", "Environ 10 %"],
        ["Task (tâche)", "Ce dont vous étiez responsable, ou l'objectif.", "Environ 10 %"],
        [
          "Action",
          "Ce que vous avez fait, étape par étape. Dites « I » (je), pas « we » (nous).",
          "Environ 60 %",
        ],
        [
          "Result (résultat)",
          "Ce qui a changé, avec un chiffre, et ce que vous avez appris.",
          "Environ 20 %",
        ],
      ],
    },
    {
      t: "p",
      text: "Ces parts sont indicatives. Elles reprennent le conseil courant selon lequel l'action doit occuper la plus grande partie de la réponse, jusqu'à 60 % de votre temps de parole.[^1]",
    },

    { t: "h2", text: "D'où vient la méthode" },
    {
      t: "p",
      text: "DDI, un cabinet de conseil en leadership, indique avoir introduit STAR en 1974 dans le cadre de Targeted Selection, son système d'entretien comportemental.[^2] Les services carrières des universités l'enseignent aujourd'hui aux candidats comme la façon habituelle de structurer une réponse à une question comportementale.[^4]",
    },
    {
      t: "p",
      text: "D'après une méta-analyse d'études sur l'entretien, les questions sur le comportement passé prédisent mieux la performance au travail que les questions sur ce que vous feriez,[^3] et c'est pourquoi les recruteurs continuent de les poser.",
    },

    { t: "h2", text: "Un modèle à remplir" },
    {
      t: "ol",
      items: [
        'Situation : "At [company or course], in [month and year], [what was happening]." (Chez [entreprise ou formation], en [mois et année], [ce qui se passait].)',
        'Tâche : "I was responsible for [goal], and the problem was [obstacle]." (J\'étais responsable de [objectif], et le problème était [obstacle].)',
        'Action : "First I [step]. Then I [step]. When [complication], I [step]." (D\'abord, j\'ai [étape]. Ensuite, j\'ai [étape]. Quand [complication], j\'ai [étape].)',
        'Résultat : "As a result, [number changed from X to Y]. Since then I [what you do differently]." (Résultat : [chiffre passé de X à Y]. Depuis, je [ce que vous faites différemment].)',
      ],
    },
    {
      t: "p",
      text: "Collez votre brouillon dans le [vérificateur de réponse STAR](/tools/star-answer-checker) pour voir quelles parties il repère et combien de temps la réponse prendrait à dire.",
    },

    { t: "h2", text: "Trois exemples détaillés" },
    {
      t: "h3",
      text: "Profil expérimenté : « Tell me about a time you improved a process » (racontez-moi une fois où vous avez amélioré un processus)",
    },
    {
      t: "answer",
      text: `"At my last company, in early 2026, our release process took a full day and failed about one time in four. I owned the deployment pipeline. I timed each stage for two weeks and found that manual database checks took five of the eight hours. I wrote scripts for the three checks we ran every time, added them to the pipeline, and kept one manual review for schema changes. As a result, releases dropped from eight hours to ninety minutes and failures fell to about one in twenty. Since then I measure a process before I change it."\n\n(Dans ma dernière entreprise, début 2026, notre processus de mise en production prenait une journée entière et échouait environ une fois sur quatre. J'étais responsable du pipeline de déploiement. J'ai chronométré chaque étape pendant deux semaines et constaté que les vérifications manuelles de la base de données prenaient cinq des huit heures. J'ai écrit des scripts pour les trois vérifications que nous faisions à chaque fois, je les ai ajoutés au pipeline, et j'ai gardé une relecture manuelle pour les changements de schéma. Résultat : les mises en production sont passées de huit heures à quatre-vingt-dix minutes, et les échecs sont tombés à environ un sur vingt. Depuis, je mesure un processus avant de le modifier.)`,
    },
    {
      t: "h3",
      text: "Jeune diplômé : « Tell me about a time you worked in a team » (racontez-moi une fois où vous avez travaillé en équipe)",
    },
    {
      t: "answer",
      text: `"In my final-year project, four of us built an attendance app for our department, and two weeks before the deadline we had no working login. I was responsible for the backend. I listed what was blocking each person, found that we were all waiting on one database design, and proposed we freeze it that evening. I then paired with the teammate building the login screen for two days until it worked. We submitted on time, the department used the app for the next semester, and I learned to settle shared decisions early."\n\n(Pour notre projet de dernière année, nous avons développé à quatre une application de suivi des présences pour notre département, et à deux semaines de l'échéance, la connexion ne fonctionnait toujours pas. J'étais responsable du backend. J'ai listé ce qui bloquait chacun, constaté que nous attendions tous le même schéma de base de données, et proposé de le figer le soir même. J'ai ensuite travaillé en binôme pendant deux jours avec le coéquipier chargé de l'écran de connexion, jusqu'à ce qu'il fonctionne. Nous avons rendu le projet à temps, le département a utilisé l'application le semestre suivant, et j'ai appris à trancher tôt les décisions communes.)`,
    },
    {
      t: "h3",
      text: "Relation client : « Tell me about a difficult customer » (parlez-moi d'un client difficile)",
    },
    {
      t: "answer",
      text: `"Last year a client called three times in one morning because an invoice had been charged twice. I handled their account. I confirmed the duplicate in our billing system while they were on the line, told them the refund would take three working days, and emailed the confirmation before we hung up. I then checked their other invoices and found a second duplicate they had not noticed. Both were refunded that week, the client renewed two months later, and I reported the bug that had caused it."\n\n(L'an dernier, un client a appelé trois fois dans la même matinée parce qu'une facture avait été prélevée deux fois. Je gérais son compte. J'ai confirmé le doublon dans notre système de facturation pendant qu'il était en ligne, je lui ai dit que le remboursement prendrait trois jours ouvrés, et j'ai envoyé la confirmation par e-mail avant de raccrocher. J'ai ensuite vérifié ses autres factures et trouvé un second doublon qu'il n'avait pas remarqué. Les deux ont été remboursés dans la semaine, le client a renouvelé son contrat deux mois plus tard, et j'ai signalé le bug qui en était la cause.)`,
    },

    { t: "h2", text: "Une réponse STAR faible et la relance qu'elle entraîne" },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "Our team was behind on a project, so we all worked hard, communicated better, and we delivered it on time.\n\n(Notre équipe était en retard sur un projet, alors nous avons tous travaillé dur, mieux communiqué, et nous l'avons livré à temps.)",
        },
        {
          who: "i",
          text: "What did you personally do that changed the outcome?\n\n(Qu'avez-vous fait, vous personnellement, qui a changé le résultat ?)",
        },
      ],
      caption: "La réponse a une situation et un résultat, mais aucune action.",
    },

    { t: "h2", text: "Les erreurs qui affaiblissent une réponse STAR" },
    {
      t: "ul",
      items: [
        "Trop de situation. Si vous plantez encore le décor au bout de trente secondes, coupez.",
        "« We » (nous) du début à la fin. C'est vous que le recruteur embauche, donc dites ce que vous avez fait.",
        "Pas de résultat, ou un résultat sans chiffre. « It went well » (ça s'est bien passé) n'est pas un résultat.",
        "Un résultat qui n'est pas le vôtre. Si l'issue avait été la même sans vous, choisissez une autre histoire.",
        "Réciter. Retenez les quatre points et formulez-les avec des mots nouveaux.",
      ],
    },

    { t: "h2", text: "Les variantes que vous pouvez entendre" },
    {
      t: "p",
      text: "CAR (challenge, action, result, soit défi, action, résultat) fusionne la situation et la tâche. STAR-L ou STARR ajoute à la fin ce que vous avez appris ou une réflexion. L'idée est la même, et une réponse qui convient à l'une convient aux autres.",
    },

    { t: "h2", text: "Quand utiliser STAR, et quand s'en passer" },
    {
      t: "p",
      text: "Utilisez-la pour toute question sur un événement passé : les [questions comportementales](/guides/behavioral-interview-questions), et « tell me about a project » (parlez-moi d'un projet) dans les entretiens techniques. Ne l'imposez pas aux questions sur vos opinions ou vos projets d'avenir, comme « why do you want this role » (pourquoi voulez-vous ce poste) ou « where do you see yourself in five years » (où vous voyez-vous dans cinq ans). Celles-là demandent une réponse directe.",
    },

    { t: "h2", text: "Questions fréquentes" },
    {
      t: "faq",
      items: [
        {
          q: "Que signifie STAR ?",
          a: "Situation, task, action, result, soit situation, tâche, action, résultat.",
        },
        {
          q: "Quelle doit être la durée d'une réponse STAR ?",
          a: "Une à deux minutes à l'oral, soit environ 150 à 300 mots.",
        },
        {
          q: "Quelle est la différence entre la situation et la tâche ?",
          a: "La situation est le contexte que n'importe qui pourrait décrire. La tâche est votre responsabilité propre dans ce contexte. Si vous avez du mal à les séparer, donnez une phrase à chacune et passez à la suite.",
        },
        {
          q: "Puis-je utiliser STAR dans une candidature écrite ?",
          a: "Oui. Elle convient aux questions sur les compétences des formulaires de candidature. Gardez les mêmes proportions et respectez la limite de mots.",
        },
        {
          q: "Et si le résultat a été mauvais ?",
          a: "Dites-le, puis dites ce que vous avez appris et ce que vous avez changé. Le récit clair d'un échec est une bonne réponse à beaucoup de questions comportementales.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Built In",
      title: "How to use the STAR interview method to land a job",
      url: "https://builtin.com/articles/star-method",
    },
    {
      by: "DDI",
      title: "STAR method",
      url: "https://www.ddi.com/solutions/behavioral-interviewing/star-method",
      note: "Le récit que l'entreprise fait elle-même de l'origine de la méthode.",
    },
    {
      by: "Taylor et Small (2002), Journal of Occupational and Organizational Psychology 75",
      title:
        "Asking applicants what they would do versus what they did do: a meta-analytic comparison of situational and past behaviour employment interview questions",
      url: "https://doi.org/10.1348/096317902320369712",
      note: "Méta-analyse évaluée par les pairs.",
    },
    {
      by: "MIT Career Advising and Professional Development",
      title: "Using the STAR method for your next behavioral interview",
      url: "https://capd.mit.edu/resources/the-star-method-for-behavioral-interviews",
    },
  ],
};

export default page;
