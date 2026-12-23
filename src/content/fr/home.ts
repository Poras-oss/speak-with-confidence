import type { PageContent } from "../types";

// English: supplies the title and description of "/", which renders the landing
// page component. Other languages render this content as their home page.
const page: PageContent = {
  title: "Simulation d'entretien d'embauche gratuite avec IA, à l'oral",
  description:
    "Simulation d'entretien d'embauche à l'oral avec une IA : questions tirées de votre CV et de l'offre, relances, et un rapport qui montre quoi améliorer.",
  h1: "Simulation d'entretien d'embauche à voix haute, avec un intervieweur IA",
  lead: "Répondez à voix haute à un intervieweur IA qui pose de vraies questions de relance. Il construit ses questions à partir de votre CV et de l'offre d'emploi, puis le rapport cite ce que vous avez dit et montre comment mieux le formuler.",
  blocks: [
    { t: "h2", text: "Comment ça marche" },
    {
      t: "ol",
      items: [
        "Indiquez le poste visé. Ajoutez votre CV et collez l'offre d'emploi si vous les avez.",
        "Choisissez un intervieweur : Friendly (bienveillant), Neutral (neutre) ou Tough (exigeant). Choisissez 3, 5 ou 7 questions.",
        "Répondez à voix haute. L'intervieweur écoute et relance sur ce que vous dites.",
        "Lisez le rapport. Il est prêt dès la fin de la session.",
      ],
    },
    {
      t: "p",
      text: "Découvrez comment se déroule une [simulation d'entretien à l'oral](/voice-mock-interview), ou comment l'intervieweur utilise [votre CV](/ai-mock-interview-from-resume).",
    },

    { t: "h2", text: "Ce que montre le rapport" },
    {
      t: "ul",
      items: [
        "Pour chaque réponse : une citation de ce que vous avez dit, ce qui manquait, et une version plus solide construite avec vos propres faits.",
        "Votre débit en mots par minute, vos mots parasites, vos longues pauses et le temps que vous avez mis à commencer chaque réponse.",
        "Deux ou trois exercices courts qui ciblent ce qui n'a pas fonctionné.",
      ],
    },

    { t: "h2", text: "Ce que vous pouvez travailler" },
    {
      t: "table",
      head: ["Situation", "Ce que vous obtenez"],
      rows: [
        [
          "Un entretien d'embauche",
          "Une session complète avec relances et un rapport réponse par réponse.",
        ],
        [
          "La conversation de tous les jours",
          "Une discussion détendue, avec des remarques sur la grammaire, le choix des mots et le débit.",
        ],
        [
          "Présenter une idée",
          "Un interlocuteur sceptique qui soulève des objections au fil de votre présentation.",
        ],
        [
          "Être pris au dépourvu",
          "Un sujet au hasard et soixante secondes. Le point de départ le plus simple.",
        ],
        [
          "Expliquer votre travail",
          "Revues de code, conception de systèmes et débogage, expliqués à voix haute.",
        ],
        [
          "Raconter une histoire",
          "Une consigne et quatre-vingt-dix secondes pour retenir l'attention de quelqu'un.",
        ],
      ],
    },

    { t: "h2", text: "Tarifs" },
    {
      t: "table",
      head: ["Formule", "Prix", "Ce qui est inclus"],
      rows: [
        [
          "Gratuit",
          "{free}",
          "Tous les modes d'entraînement et le rapport complet, avec un quota quotidien remis à zéro chaque jour.",
        ],
        [
          "Premium",
          "{price} pour 30 jours",
          "Pas de limite quotidienne. Vous payez une fois, sans renouvellement automatique.",
        ],
      ],
    },

    { t: "h2", text: "Guides et outils gratuits" },
    {
      t: "ul",
      items: [
        "[Comment répondre à « parlez-moi de vous » (tell me about yourself)](/guides/tell-me-about-yourself)",
        "[Questions d'entretien RH et réponses](/guides/hr-interview-questions)",
        "[Questions d'entretien d'embauche pour s'entraîner](/guides/mock-interview-questions)",
        "[Ce qu'est une simulation d'entretien](/guides/what-is-a-mock-interview)",
        "[Mots parasites : définition et liste](/guides/filler-words)",
        "[Comment arrêter de dire « euh »](/guides/how-to-stop-saying-um)",
        "[Compteur de mots parasites gratuit](/tools/filler-word-counter)",
        "[Alternative à Google Interview Warmup](/alternatives/google-interview-warmup)",
      ],
    },

    { t: "h2", text: "Questions fréquentes" },
    {
      t: "faq",
      items: [
        {
          q: "De quoi ai-je besoin pour commencer ?",
          a: "D'un microphone et d'un navigateur récent sur ordinateur. Chrome et Edge sont ceux qui fonctionnent le mieux. Un casque est utile, car il évite que la voix de l'intervieweur soit captée comme la vôtre.",
        },
        {
          q: "Je suis très anxieux. Est-ce que ça va être brutal ?",
          a: "Seulement si vous le demandez. L'intervieweur Friendly est patient et vous laisse le temps de réfléchir. Vous pouvez aussi laisser les entretiens de côté et commencer par un sujet d'une minute ou une conversation détendue.",
        },
        {
          q: "D'où viennent les questions ?",
          a: "Du poste que vous indiquez, de l'offre d'emploi que vous collez et du CV que vous importez. L'intervieweur en tire un court plan, puis relance sur ce que vous dites réellement.",
        },
        {
          q: "Qui entend mes enregistrements ?",
          a: "Votre voix est envoyée pour être transcrite, et le texte est transmis au modèle d'IA pour rédiger les répliques et le rapport. Les enregistrements que vous pouvez réécouter restent dans la mémoire de votre navigateur et disparaissent quand vous fermez l'onglet.",
        },
      ],
    },
  ],
};

export default page;
