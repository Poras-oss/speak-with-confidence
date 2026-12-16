import type { PageContent } from "../types";

const HEAD = ["Question", "Ce qu'elle évalue", "Relance à prévoir"];

const page: PageContent = {
  title: "Questions entretien d'embauche : 20 questions et réponses",
  description:
    "Questions entretien d'embauche : 20 questions en cinq groupes, ce que chacune évalue, la relance à prévoir, exemples de réponses et plan de 30 minutes.",
  h1: "Questions entretien d'embauche : 20 questions et réponses pour s'entraîner",
  lead: "Voici 20 questions de simulation d'entretien, réparties en cinq groupes. Pour chacune, vous trouverez ce qu'elle évalue et la question de relance à prévoir, avec des exemples de réponses et un plan de 30 minutes pour vous entraîner à voix haute.",
  closing:
    "Faites-vous poser ces questions à voix haute, avec des relances qui dépendent de ce que vous dites.",
  blocks: [
    { t: "h2", text: "Pourquoi s'entraîner sur une liste fixe" },
    {
      t: "p",
      text: "Les entretiens sont plus prévisibles qu'ils n'en ont l'air. Une méta-analyse de 2022 a classé l'entretien structuré, dans lequel tous les candidats reçoivent les mêmes questions, comme le meilleur prédicteur de la performance au travail parmi les méthodes de sélection courantes.[^1] Beaucoup d'employeurs travaillent donc à partir d'une liste établie, et les mêmes questions reviennent sans cesse.",
    },
    {
      t: "p",
      text: "Ce que vous ne pouvez pas prévoir, c'est la relance. La principale synthèse des recherches sur l'entretien structuré traite les questions d'approfondissement et de relance comme un sujet à part entière.[^4] Chaque question ci-dessous est accompagnée d'une relance probable.",
    },

    { t: "h2", text: "Questions d'ouverture" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Tell me about yourself (parlez-moi de vous)",
          "Si vous savez vous résumer en restant pertinent",
          "Which of those are you proudest of? (de quoi êtes-vous le plus fier dans tout cela ?)",
        ],
        [
          "Walk me through your resume (présentez-moi votre CV)",
          "Si votre parcours forme un récit cohérent",
          "Why did you leave that role? (pourquoi avez-vous quitté ce poste ?)",
        ],
        [
          "Why are you looking for a new job? (pourquoi cherchez-vous un nouvel emploi ?)",
          "Vos motivations, et la façon dont vous parlez de vos employeurs",
          "What would have made you stay? (qu'est-ce qui vous aurait fait rester ?)",
        ],
        [
          "What do you know about us? (que savez-vous de nous ?)",
          "Si vous vous êtes préparé",
          "What would you change about our product? (que changeriez-vous à notre produit ?)",
        ],
      ],
    },

    { t: "h2", text: "Motivation et adéquation au poste" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Why do you want this role? (pourquoi voulez-vous ce poste ?)",
          "Si vous comprenez le poste",
          "Which part of it will be hardest for you? (quelle partie sera la plus difficile pour vous ?)",
        ],
        [
          "Why should we hire you? (pourquoi devrions-nous vous embaucher ?)",
          "Si vous savez relier votre expérience à leur besoin",
          "What would the other candidates say? (que diraient les autres candidats ?)",
        ],
        [
          "What are your strengths? (quelles sont vos qualités ?)",
          "La connaissance de soi, preuves à l'appui",
          "Give me an example from this year (donnez-moi un exemple de cette année)",
        ],
        [
          "What is your biggest weakness? (quel est votre plus grand défaut ?)",
          "L'honnêteté, et si vous tenez compte des retours",
          "When did it last cause a problem? (quand cela a-t-il posé problème pour la dernière fois ?)",
        ],
      ],
    },

    { t: "h2", text: "Questions comportementales" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Tell me about a time you disagreed with a colleague (racontez-moi un désaccord avec un collègue)",
          "Votre façon de gérer un conflit",
          "What did they think of the outcome? (qu'a-t-il pensé du résultat ?)",
        ],
        [
          "Describe a time you failed (décrivez un échec)",
          "Sens des responsabilités et apprentissage",
          "What would you do differently? (que feriez-vous autrement ?)",
        ],
        [
          "Tell me about a time you led without authority (racontez-moi une fois où vous avez mené un projet sans autorité hiérarchique)",
          "Capacité d'influence",
          "Who resisted, and why? (qui a résisté, et pourquoi ?)",
        ],
        [
          "Describe a decision you made with incomplete information (décrivez une décision prise avec des informations incomplètes)",
          "Jugement dans l'incertitude",
          "How did you know it was the right call? (comment avez-vous su que c'était la bonne décision ?)",
        ],
      ],
    },

    { t: "h2", text: "Questions sur votre travail" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Explain a project on your resume (expliquez un projet de votre CV)",
          "Profondeur de compréhension",
          "What was your part, separate from the team's? (quelle était votre part, distincte de celle de l'équipe ?)",
        ],
        [
          "What was the hardest problem you solved? (quel est le problème le plus difficile que vous ayez résolu ?)",
          "Votre façon de raisonner",
          "What else did you try first? (qu'avez-vous essayé d'autre avant ?)",
        ],
        [
          "How did you measure success? (comment avez-vous mesuré la réussite ?)",
          "Si vous travaillez avec des chiffres",
          "How was that number collected? (comment ce chiffre a-t-il été obtenu ?)",
        ],
        [
          "What would you do in your first 90 days? (que feriez-vous pendant vos 90 premiers jours ?)",
          "Votre façon de planifier",
          "What if that takes twice as long? (et si cela prend deux fois plus de temps ?)",
        ],
      ],
    },

    { t: "h2", text: "Questions de fin d'entretien" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Where do you see yourself in five years? (où vous voyez-vous dans cinq ans ?)",
          "Une ambition compatible avec le poste",
          "What if that path is not available here? (et si cette évolution n'est pas possible ici ?)",
        ],
        [
          "What are your salary expectations? (quelles sont vos prétentions salariales ?)",
          "L'adéquation avec le budget",
          "How did you arrive at that figure? (comment êtes-vous arrivé à ce chiffre ?)",
        ],
        [
          "When can you join? (quand pouvez-vous commencer ?)",
          "Préavis et autres offres",
          "Can that be shortened? (ce délai peut-il être raccourci ?)",
        ],
        [
          "Do you have any questions for us? (avez-vous des questions pour nous ?)",
          "Votre intérêt, et ce qui compte pour vous",
          "Aucune. Ici, c'est à vous de mener l'échange.",
        ],
      ],
    },
    {
      t: "p",
      text: "Trois de ces questions sont celles que les candidats redoutent le plus. Dans une enquête de Totaljobs auprès d'environ 6 000 demandeurs d'emploi, le trio de tête était « why should I hire you? », « tell me about yourself » et « what is your biggest weakness? ».[^2] Commencez votre entraînement par celles-là.",
    },

    { t: "h2", text: "Exemples de réponses" },

    { t: "h3", text: "Why should we hire you? (pourquoi devrions-nous vous embaucher ?)" },
    {
      t: "answer",
      text: `"You need someone who can take over the reporting pipeline without a long handover. I built and ran the same kind of pipeline at my current company for two years, moving it from weekly manual exports to a daily automated job, and I have already worked with the warehouse you use."\n\n(Vous avez besoin de quelqu'un qui puisse reprendre le pipeline de reporting sans longue passation. J'ai construit et fait tourner le même type de pipeline dans mon entreprise actuelle pendant deux ans, en le faisant passer d'exports manuels hebdomadaires à un traitement automatisé quotidien, et j'ai déjà travaillé avec l'entrepôt de données que vous utilisez.)`,
    },

    { t: "h3", text: "Describe a time you failed (décrivez un échec)" },
    {
      t: "answer",
      text: `"Last year I launched an email campaign to 40,000 customers with a broken discount code. I had tested the email but not the checkout. We fixed it within two hours and honoured the discount manually for 300 orders. Since then nothing I send goes out until someone else has completed a purchase with it."\n\n(L'an dernier, j'ai lancé une campagne e-mail auprès de 40 000 clients avec un code de réduction qui ne fonctionnait pas. J'avais testé l'e-mail, mais pas le paiement. Nous avons corrigé le problème en deux heures et appliqué la réduction à la main sur 300 commandes. Depuis, rien de ce que j'envoie ne part tant que quelqu'un d'autre n'a pas finalisé un achat avec.)`,
    },
    {
      t: "p",
      text: "Cette réponse suit la méthode STAR : situation, tâche, action, résultat. DDI indique avoir introduit ce format en 1974.[^3] La partie que l'on oublie, c'est le résultat : dites donc ce qui a changé ensuite.",
    },

    { t: "h3", text: "What is your biggest weakness? (quel est votre plus grand défaut ?)" },
    {
      t: "answer",
      text: `"I tend to go quiet in large meetings and send my thoughts afterwards, by which time the decision is made. I now prepare one point before every meeting and make it in the first ten minutes."\n\n(J'ai tendance à me taire dans les grandes réunions et à envoyer mes remarques après coup, quand la décision est déjà prise. Désormais, je prépare un point avant chaque réunion et je l'exprime dans les dix premières minutes.)`,
    },
    {
      t: "p",
      text: "Des guides plus longs : [comment répondre à « parlez-moi de vous »](/guides/tell-me-about-yourself) et [questions d'entretien RH](/guides/hr-interview-questions).",
    },

    { t: "h2", text: "Un plan d'entraînement de 30 minutes" },
    {
      t: "ol",
      items: [
        "Cinq minutes. Choisissez une question dans chaque groupe et notez trois points pour chacune.",
        "Quinze minutes. Demandez à quelqu'un de vous poser les cinq questions à voix haute, avec une relance pour chacune. Enregistrez l'échange.",
        "Cinq minutes. Réécoutez uniquement votre réponse la plus faible.",
        "Cinq minutes. Répondez de nouveau à cette question.",
      ],
    },
    {
      t: "p",
      text: "Placez vos meilleurs arguments au début. Dans une étude portant sur 691 entretiens réels, environ 60 % des décisions avaient été prises dans les quinze premières minutes, d'après les recruteurs eux-mêmes.[^5]",
    },
    {
      t: "p",
      text: "Si personne n'est disponible pour poser les questions, une [simulation d'entretien à l'oral](/voice-mock-interview) s'en charge et met par écrit ce que vous avez dit. Vous découvrez le principe ? Lisez [ce qu'est une simulation d'entretien](/guides/what-is-a-mock-interview).",
    },

    { t: "h2", text: "Questions fréquentes" },
    {
      t: "faq",
      items: [
        {
          q: "Combien de questions doit compter une simulation d'entretien ?",
          a: "Cinq à sept suffisent pour une séance. Cela prend 15 à 25 minutes avec les relances, et il vous reste de l'énergie pour refaire la réponse la plus faible.",
        },
        {
          q: "Dois-je rédiger mes réponses ?",
          a: "Notez trois points pour chaque réponse, pas plus. Un texte entièrement rédigé donne l'impression de réciter, et la question de relance vous fera de toute façon sortir du texte.",
        },
        {
          q: "Où trouver des questions adaptées à mon poste ?",
          a: `Dans l'offre d'emploi. Transformez chaque exigence en question : "experience with stakeholder management" (expérience de la gestion des parties prenantes) devient "tell me about a time you managed a difficult stakeholder" (racontez-moi une fois où vous avez géré une partie prenante difficile).`,
        },
        {
          q: "Qui doit poser les questions ?",
          a: "Toute personne qui posera une relance. Un ami, un mentor ou un intervieweur IA conviennent tous. Lire la liste pour vous-même ne suffit pas, parce que personne ne vous contredit.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Sackett, Zhang, Berry et Lievens (2022), Journal of Applied Psychology 107(11)",
      title: "Revisiting meta-analytic estimates of validity in personnel selection",
      url: "https://doi.org/10.1037/apl0000994",
      note: "Méta-analyse évaluée par les pairs.",
    },
    {
      by: "World Economic Forum (2017)",
      title: "The 3 interview questions job seekers are most scared of being asked",
      url: "https://www.weforum.org/stories/jobs-and-the-future-of-work/the-3-interview-questions-job-seekers-are-most-scared-of-being-asked/",
      note: "Rend compte d'une enquête de Totaljobs auprès d'environ 6 000 demandeurs d'emploi.",
    },
    {
      by: "DDI",
      title: "STAR method",
      url: "https://www.ddi.com/solutions/behavioral-interviewing/star-method",
      note: "Le récit que l'entreprise fait elle-même de l'origine de la méthode.",
    },
    {
      by: "Levashina, Hartwell, Morgeson et Campion (2014), Personnel Psychology 67",
      title:
        "The structured employment interview: narrative and quantitative review of the research literature",
      url: "https://doi.org/10.1111/peps.12052",
      note: "Synthèse évaluée par les pairs. Traite des questions d'approfondissement et de relance.",
    },
    {
      by: "Frieder, Van Iddekinge et Raymark (2016), Journal of Occupational and Organizational Psychology 89",
      title: "How quickly do interviewers reach decisions?",
      url: "https://doi.org/10.1111/joop.12118",
      note: "Évalué par les pairs.",
    },
  ],
};

export default page;
