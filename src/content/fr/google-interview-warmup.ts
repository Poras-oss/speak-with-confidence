import type { PageContent } from "../types";

const page: PageContent = {
  title: "Alternative à Google Interview Warmup après sa fermeture",
  description:
    "Google a fermé Interview Warmup en avril 2026. Ce que faisait l'outil, ses points forts, et une solution gratuite pour continuer à s'entraîner à l'oral.",
  h1: "Alternative à Google Interview Warmup",
  lead: "Google a fermé Interview Warmup en avril 2026. Si vous vous en serviez pour répéter vos réponses d'entretien à voix haute, cette page explique ce que faisait l'outil, ce qu'il faisait mieux que nous, et comment continuer à vous entraîner gratuitement.",
  closing:
    "Aucune inscription n'est nécessaire pour la première session. Elle prend une dizaine de minutes.",
  blocks: [
    { t: "h2", text: "Ce qu'est devenu Interview Warmup" },
    {
      t: "p",
      text: "Interview Warmup a été lancé en 2022 dans le cadre de Grow with Google. L'outil était gratuit, fonctionnait dans le navigateur et ne demandait aucune connexion. Google l'a fermé en avril 2026 sans vraiment l'annoncer, et son adresse redirige depuis vers un article de conseils pour les entretiens.",
    },
    {
      t: "p",
      text: "Vous choisissiez un domaine, l'outil affichait une question, et vous répondiez en parlant ou en tapant. Il transcrivait la réponse et faisait ressortir des tendances : les termes liés au métier que vous aviez employés, les mots que vous répétiez le plus et les points que vous aviez abordés. Il ne vous notait pas, et il ne posait pas de seconde question sur votre réponse.",
    },

    { t: "h2", text: "Interview Warmup et {brand} côte à côte" },
    {
      t: "table",
      head: ["", "Interview Warmup", "{brand}"],
      rows: [
        ["Statut", "Fermé en avril 2026", "Disponible"],
        [
          "Prix",
          "Gratuit, sans limite",
          "Quota quotidien gratuit. {price} pour 30 jours supprime la limite",
        ],
        ["Compte", "Aucun compte nécessaire", "Aucun compte nécessaire pour commencer"],
        ["Mode de réponse", "À l'oral ou au clavier", "À l'oral"],
        [
          "Origine des questions",
          "Une série fixe pour chaque domaine",
          "Votre CV, l'offre d'emploi et le poste que vous indiquez",
        ],
        ["Questions de relance", "Non", "Oui, selon ce que vous avez dit"],
        [
          "Retour",
          "Tendances de votre transcription : termes liés au métier, mots répétés, points abordés",
          "Une citation de chaque réponse, ce qui manquait, et une version plus solide",
        ],
        [
          "Expression orale",
          "Non mesurée",
          "Débit, mots parasites, pauses et temps avant de commencer",
        ],
        [
          "Intervieweur",
          "Questions affichées à l'écran",
          "Une voix, en trois styles, du bienveillant à l'exigeant",
        ],
      ],
    },
    {
      t: "p",
      text: "La colonne Interview Warmup décrit l'outil tel qu'il était avant sa fermeture. Vérifié le 16 décembre 2026.",
    },

    { t: "h2", text: "Là où Interview Warmup était meilleur" },
    {
      t: "ul",
      items: [
        "Il n'avait aucune limite d'utilisation et rien n'était payant, à aucun moment.",
        "On pouvait taper ses réponses. C'était pratique pour s'entraîner dans une pièce partagée ou au travail.",
        "Il était calme. Sans questions de relance ni note, c'était une première étape facile pour quelqu'un qui ne s'était jamais entraîné à voix haute.",
        "Ses séries de questions correspondaient aux domaines des Google Career Certificates, ce qui aidait les personnes qui terminaient l'une de ces formations.",
      ],
    },

    { t: "h2", text: "Ce que vous trouvez ici et qu'il n'avait pas" },
    {
      t: "p",
      text: "La principale différence, c'est la relance. Interview Warmup passait à la suite après chaque réponse. Un vrai recruteur ne le fait pas, et cet intervieweur non plus : donnez une réponse vague, et la question suivante vous demande le détail que vous avez laissé de côté.",
    },
    {
      t: "p",
      text: "Les questions viennent aussi de vos propres documents. Ajoutez votre CV et l'offre d'emploi, et l'intervieweur vous interroge sur les expériences que vous avez indiquées. La page [simulation d'entretien à partir du CV](/ai-mock-interview-from-resume) en montre un exemple.",
    },
    {
      t: "p",
      text: "Le rapport va plus loin que les tendances de vocabulaire. Il cite chaque réponse, indique ce qui manquait et mesure votre façon de parler. Voyez [ce qui est mesuré](/voice-mock-interview) dans une session à l'oral.",
    },

    { t: "h2", text: "Passer d'Interview Warmup à notre outil" },
    {
      t: "ol",
      items: [
        "Ouvrez l'application et choisissez une simulation d'entretien. Vous n'avez pas besoin de compte pour commencer.",
        "Indiquez le poste. Si vous utilisiez les questions générales de Warmup, commencez par l'intervieweur Friendly (bienveillant) et la session de trois questions, ce qui se rapproche le plus de ce que vous connaissez.",
        "Autorisez le microphone et répondez à voix haute.",
        "Lisez le rapport, puis refaites votre réponse la plus faible.",
      ],
    },

    { t: "h2", text: "Quand une autre solution convient mieux" },
    {
      t: "p",
      text: "Si vous voulez taper vos réponses, utilisez un assistant conversationnel généraliste et demandez-lui de vous faire passer un entretien. Si vous voulez une personne en face de vous, des sites d'entraînement entre pairs vous mettent en relation avec un autre candidat. Cet outil s'adresse à ceux qui veulent parler, être poussés dans leurs réponses et voir le résultat par écrit.",
    },

    { t: "h2", text: "Questions fréquentes" },
    {
      t: "faq",
      items: [
        {
          q: "Google Interview Warmup va-t-il revenir ?",
          a: "Google ne l'a pas annoncé. Depuis la fermeture, l'ancienne adresse de l'outil mène à un article général de conseils pour les entretiens.",
        },
        {
          q: "Interview Warmup était-il gratuit ?",
          a: "Oui. Il était gratuit, fonctionnait dans le navigateur et ne demandait pas de se connecter.",
        },
        {
          q: "Qu'a proposé Google à la place ?",
          a: "D'après les articles consacrés à la fermeture, Google a orienté les utilisateurs vers Gemini. Gemini peut vous poser des questions d'entretien si vous le lui demandez, mais vous devez préparer l'exercice vous-même à chaque fois.",
        },
        {
          q: "{brand} est-il gratuit comme l'était Interview Warmup ?",
          a: "Il propose un quota quotidien gratuit qui couvre des simulations d'entretien complètes et qui est remis à zéro chaque jour. Interview Warmup n'avait aucune limite : sur le seul critère du prix, c'était donc la meilleure offre.",
        },
        {
          q: "Puis-je taper mes réponses ?",
          a: "Non. Ici, les réponses se donnent à l'oral. Si c'est la saisie au clavier qui vous plaisait dans Interview Warmup, un assistant conversationnel généraliste est le remplaçant le plus proche.",
        },
      ],
    },
  ],
};

export default page;
