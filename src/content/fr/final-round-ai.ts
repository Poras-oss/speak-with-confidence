import type { PageContent } from "../types";

const page: PageContent = {
  title: "Alternative à Final Round AI pour préparer un entretien",
  description:
    "Ce que fait Final Round AI, son prix et la différence avec {brand} : s'entraîner avant l'entretien, sans copilote en direct. Et quand choisir Final Round AI.",
  h1: "Alternative à Final Round AI pour s'entraîner aux entretiens",
  lead: "Final Round AI est surtout connu pour son Interview Copilot, qui écoute un entretien en direct et affiche à l'écran des suggestions de réponses. {brand} fait une seule chose : l'entraînement à l'oral avant l'entretien, avec des relances et un rapport. Si c'est l'entraînement que vous cherchez, cette page compare les deux outils et indique dans quels cas Final Round AI est le meilleur choix.",
  closing:
    "La première session d'entraînement est gratuite et ne demande pas de carte bancaire. Elle dure une dizaine de minutes.",
  blocks: [
    { t: "h2", text: "Ce qu'est Final Round AI" },
    {
      t: "p",
      text: "Final Round AI vend un ensemble de trois outils. Sa propre page de tarifs mentionne Interview Copilot pour l'assistance en direct pendant l'entretien, AI Mock Interview pour les sessions d'entraînement, et Career Coach.[^1] Le Copilot est le produit pour lequel l'entreprise est connue : il écoute le recruteur pendant un véritable appel et affiche des suggestions de réponses pendant que vous parlez. La fiche du produit sur G2 indique qu'il fonctionne en arrière-plan pendant les entretiens, y compris quand vous partagez votre écran.[^2]",
    },
    {
      t: "p",
      text: "Les avis distinguent en général les deux volets. Le mode de simulation d'entretien est le plus souvent décrit comme utile pour une préparation structurée. Les critiques visent le Copilot en direct, et portent surtout sur l'honnêteté de son usage et sur la possibilité qu'il soit détecté.[^3]",
    },

    { t: "h2", text: "Final Round AI et {brand} côte à côte" },
    {
      t: "table",
      head: ["", "Final Round AI", "{brand}"],
      rows: [
        [
          "Usage principal",
          "Aide pendant un entretien en direct, et entraînement",
          "Entraînement avant l'entretien",
        ],
        ["Assistance en direct pendant l'entretien", "Oui, Interview Copilot", "Non"],
        ["Simulations d'entretien", "Oui", "Oui, à l'oral, avec des questions de relance"],
        [
          "Questions tirées de votre CV et de l'offre d'emploi",
          "Non comparé ici",
          "Oui",
        ],
        [
          "Retour",
          "Non comparé ici",
          "Une citation de chaque réponse, ce qui manquait, une version plus solide, ainsi que le débit, les mots parasites et les pauses",
        ],
        [
          "Prix",
          "Sa propre page indique $90 par mois, $60 par mois facturés au trimestre, ou $25 par mois facturés à l'année ($300 par an)",
          "Quota quotidien gratuit. {price} pour 30 jours supprime la limite",
        ],
        ["Renouvellement", "Abonnement", "Un paiement unique. Il ne se renouvelle pas tout seul"],
        ["Langues d'entraînement", "Non comparé ici", "Huit, avec un recruteur vocal en anglais"],
      ],
    },
    {
      t: "p",
      text: "Les prix viennent de la page de tarifs de Final Round AI.[^1] Un concurrent qui a consulté la page de paiement en septembre 2026 a relevé un prix mensuel plus élevé, de $150,[^4] donc vérifiez le montant actuel sur finalroundai.com avant de payer. Les lignes marquées « non comparé ici » sont celles que nous n'avons pas pu vérifier à partir de sources publiques. Vérifié le 21 décembre 2026.",
    },

    { t: "h2", text: "Pendant l'entretien, ou avant" },
    {
      t: "p",
      text: "Le Copilot fournit des réponses pendant que l'entretien a lieu. Avec {brand}, vous vous entraînez avant, jusqu'à pouvoir répondre sans aide.",
    },
    {
      t: "p",
      text: "L'assistance en direct comporte un risque que vous devez évaluer vous-même. Des employeurs ont dénoncé publiquement des candidats qui, selon eux, lisaient des réponses générées par une IA,[^5] et des entreprises qui vendent des outils de détection de la triche publient des guides pour repérer des outils précis.[^3] La question de savoir si une aide non déclarée pendant un entretien est acceptable fait débat.[^6] Un avis affirme que les employeurs, dans leur écrasante majorité, y voient une présentation trompeuse de soi.[^3]",
    },
    {
      t: "p",
      text: "L'entraînement ne comporte pas ce risque, et ce que vous apprenez vous reste pour l'entretien suivant, y compris s'il a lieu en présentiel.",
    },

    { t: "h2", text: "Là où Final Round AI est le meilleur choix" },
    {
      t: "ul",
      items: [
        "Vous voulez de l'aide pendant l'entretien lui-même. {brand} ne le propose pas.",
        "Vous voulez du coaching et de l'entraînement dans un seul abonnement. Final Round AI associe un Career Coach à ses autres outils.[^1]",
      ],
    },

    { t: "h2", text: "Là où {brand} convient mieux" },
    {
      t: "ul",
      items: [
        "Vous voulez mieux répondre, et vous êtes prêt à vous entraîner pour cela.",
        "Vous voulez des questions construites à partir de votre propre CV. Voyez la [simulation d'entretien à partir du CV](/ai-mock-interview-from-resume).",
        "Vous voulez être poussé dans vos réponses. Le recruteur relance quand une réponse est vague, comme le fait un vrai recruteur.",
        "Vous voulez des chiffres sur votre façon de parler. Voyez [ce que mesure une session à l'oral](/voice-mock-interview).",
        "Vous ne voulez pas d'abonnement. La formule Premium est un paiement unique de {price} pour 30 jours.",
      ],
    },

    { t: "h2", text: "Une session d'entraînement, étape par étape" },
    {
      t: "ol",
      items: [
        "Ouvrez l'application et choisissez une simulation d'entretien. Vous n'avez pas besoin de compte pour commencer.",
        "Indiquez le poste, ajoutez votre CV et collez l'offre d'emploi.",
        "Choisissez un recruteur et une durée : 3, 5 ou 7 questions.",
        "Répondez à voix haute. Attendez-vous à une relance quand une réponse est vague.",
        "Lisez le rapport, puis refaites votre réponse la plus faible.",
      ],
    },
    {
      t: "p",
      text: "Pour les questions à travailler en premier, voyez les [questions comportementales](/guides/behavioral-interview-questions) et les [questions de simulation d'entretien](/guides/mock-interview-questions).",
    },

    { t: "h2", text: "Questions fréquentes" },
    {
      t: "faq",
      items: [
        {
          q: "Final Round AI est-il gratuit ?",
          a: "Sa page de tarifs ne mentionne que des formules payantes.[^1] Consultez le site pour savoir si une offre d'essai est proposée en ce moment.",
        },
        {
          q: "Final Round AI est-il légitime ?",
          a: "Oui. C'est une vraie entreprise avec un produit qui fonctionne, et elle dit avoir levé 6,88 millions de dollars en capital-risque.[^7] Le désaccord entre les avis porte sur l'usage du Copilot en direct pendant les entretiens, et sur la facturation.",
        },
        {
          q: "{brand} a-t-il un copilote d'entretien ?",
          a: "Non. C'est un outil d'entraînement. Rien ne tourne pendant votre véritable entretien.",
        },
        {
          q: "Un recruteur peut-il voir qu'un candidat utilise un assistant IA en direct ?",
          a: "Parfois. Un avis rapporte des cas où la fenêtre superposée est apparue pendant un partage d'écran.[^3] Aucun outil ne peut promettre qu'il passera inaperçu.",
        },
        {
          q: "Lequel est le moins cher ?",
          a: "{brand}. Il est gratuit dans la limite d'un quota quotidien, et coûte {price} pour 30 jours sans quota. Le prix le plus bas affiché par Final Round AI est de $25 par mois, payés sous la forme de $300 pour l'année.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Final Round AI",
      title: "Final Round AI pricing",
      url: "https://www.finalroundai.com/blog/final-round-ai-pricing",
      note: "La page de l'entreprise elle-même.",
    },
    {
      by: "G2",
      title: "Final Round AI reviews",
      url: "https://www.g2.com/products/final-round-ai/reviews",
      note: "Description du produit fournie par l'éditeur, avec des avis d'utilisateurs.",
    },
    {
      by: "Loopcv",
      title: "Final Round AI review: pricing, detection risk, and honest verdict",
      url: "https://blog.loopcv.pro/final-round-ai-review/",
      note: "Avis d'un tiers, une autre entreprise du secteur de la recherche d'emploi.",
    },
    {
      by: "OphyAI (2026)",
      title: "Final Round AI pricing 2026",
      url: "https://ophyai.com/blog/career-advice/final-round-ai-pricing",
      note: "Publié par un concurrent. Rapporte les prix relevés le 29 septembre 2026.",
    },
    {
      by: "Fortune (23 octobre 2024)",
      title: "Elon Musk's xAI cofounder calls out cheating interviewee, and now employers are outing the AI tools being abused by savvy job seekers",
      url: "https://fortune.com/2024/10/23/elon-musks-xai-cofounder-calls-out-cheating-interviewee-and-now-employers-are-outing-the-ai-tools-being-abused-by-savvy-job-seekers/",
    },
    {
      by: "Built In",
      title: "The AI job interview cheating debate",
      url: "https://builtin.com/articles/ai-job-interview-cheating-debate",
    },
    {
      by: "Final Round AI",
      title: "Is Final Round AI legit?",
      url: "https://www.finalroundai.com/blog/is-final-round-ai-legit",
      note: "La page de l'entreprise elle-même.",
    },
  ],
};

export default page;
