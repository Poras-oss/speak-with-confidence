import type { PageContent } from "../types";

const page: PageContent = {
  title: "Simulation d'entretien à l'oral : répondez à voix haute",
  description:
    "Une simulation d'entretien où vous parlez au lieu de taper. L'intervieweur parle, écoute et relance. Le rapport affiche débit, mots parasites et pauses.",
  h1: "Simulation d'entretien d'embauche à l'oral : dites vos réponses à voix haute",
  lead: "Une simulation d'entretien à l'oral est un entretien d'entraînement où vous parlez au lieu de taper. Ici, l'intervieweur parle, écoute votre réponse et pose une question de relance fondée sur ce que vous avez dit. Le rapport affiche votre débit, vos mots parasites et vos pauses à côté de la transcription.",
  blocks: [
    { t: "h2", text: "Le déroulement d'une session" },
    {
      t: "ol",
      items: [
        "Vous indiquez le poste, et vous ajoutez votre CV et l'offre d'emploi si vous les avez.",
        "L'intervieweur pose la première question à voix haute.",
        "Vous répondez dans votre microphone. Il n'y a rien à presser entre les tours de parole : il entend quand vous vous arrêtez.",
        "Il relance sur votre réponse ou passe à la question prévue suivante. Une session compte 3, 5 ou 7 questions prévues.",
        "Le rapport est prêt dès la fin de la session.",
      ],
    },

    { t: "h2", text: "Ce que l'oral révèle et que l'écrit cache" },
    {
      t: "p",
      text: "Une réponse tapée peut être retouchée jusqu'à ce qu'elle se lise bien. Une réponse orale ne sort qu'une fois, à la vitesse à laquelle vous parlez quand vous avez le trac.",
    },
    {
      t: "p",
      text: "Le débit est la première chose que l'écrit cache. Il est courant d'accélérer sous la pression sans s'en rendre compte, et une transcription horodatée le montre. Les mots parasites sont la deuxième, puisque personne ne tape « um » (euh). Le [compteur de mots parasites](/tools/filler-word-counter) les comptera dans n'importe quelle transcription. L'oral montre aussi comment vous démarrez : le temps que vous mettez à commencer, et si votre première phrase répond à la question ou tourne autour.",
    },
    {
      t: "p",
      text: "Une réponse que vous avez dite une fois à voix haute est aussi plus facile à redire. Lire des réponses modèles ne vous apporte pas cela.",
    },

    { t: "h2", text: "Ce qui est mesuré" },
    {
      t: "p",
      text: "Ces mesures viennent du minutage de l'enregistrement et sont donc les mêmes à chaque fois :",
    },
    {
      t: "table",
      head: ["Mesure", "Ce que c'est"],
      rows: [
        [
          "Débit",
          "Le nombre de mots par minute pendant que vous parlez, pour chaque réponse et au total.",
        ],
        [
          "Mots parasites",
          "Un décompte pour chaque réponse, et le nombre de mots parasites par minute sur l'ensemble de la session.",
        ],
        ["Hésitations", "Les pauses de 1,5 seconde ou plus au milieu d'une réponse."],
        [
          "Délai de démarrage",
          "Le temps que vous avez mis à commencer après la fin de la question.",
        ],
        [
          "Clarté",
          "Le degré de certitude de la reconnaissance vocale sur vos mots. Un score faible sur une réponse signifie en général que vous avez marmonné ou qu'il y avait du bruit de fond.",
        ],
      ],
    },
    {
      t: "p",
      text: "Le retour écrit vient s'ajouter à ces mesures. Pour chaque réponse, il cite ce que vous avez dit, indique ce qui manquait et propose une version plus solide à partir de vos propres faits.",
    },

    { t: "h2", text: "Trois intervieweurs" },
    {
      t: "p",
      text: "La même réponse vague reçoit une réaction différente de chacun d'eux.",
    },
    {
      t: "ul",
      items: [
        "Friendly (bienveillant). Chaleureux et patient. Adapté à un premier essai ou pour calmer le trac.",
        "Neutral (neutre). Professionnel et posé. Le plus proche d'un véritable entretien classique.",
        "Tough (exigeant). Sceptique et rapide. Il interrompt les réponses qui s'éternisent et conteste vos affirmations.",
      ],
    },

    { t: "h2", text: "Tirer davantage de chaque session" },
    {
      t: "ul",
      items: [
        "Tenez-vous debout, ou asseyez-vous comme vous le serez le jour du véritable entretien.",
        "Refaites tout de suite une réponse faible au lieu de lancer une nouvelle session. C'est à la deuxième tentative que le progrès se voit.",
        "Quand vous vous surprenez sur le point de dire « um », arrêtez-vous et ne dites rien. Une pause d'une seconde paraît tout à fait normale à la personne qui écoute.",
        "Utilisez votre vrai CV. La [simulation d'entretien à partir du CV](/ai-mock-interview-from-resume) vous interroge sur les expériences que vous y avez indiquées.",
      ],
    },

    { t: "h2", text: "Questions fréquentes" },
    {
      t: "faq",
      items: [
        {
          q: "De quoi ai-je besoin ?",
          a: "D'un microphone et d'un navigateur récent sur ordinateur. Chrome et Edge sont ceux qui fonctionnent le mieux. Un casque est utile, car il évite que la voix de l'intervieweur soit captée comme la vôtre.",
        },
        {
          q: "L'intervieweur va-t-il m'interrompre ?",
          a: "L'intervieweur Tough coupe la parole quand une réponse s'éternise. Les intervieweurs Friendly et Neutral attendent que vous ayez terminé.",
        },
        {
          q: "Quelles langues comprend-il ?",
          a: "L'anglais, le hindi, le japonais, le coréen, le portugais, l'espagnol, l'allemand et le français. Les questions ne sont lues à voix haute qu'en anglais. Dans les autres langues, elles s'affichent à l'écran et vous répondez à voix haute.",
        },
        {
          q: "Qui entend mes enregistrements ?",
          a: "Votre voix est envoyée pour être transcrite, et le texte est transmis au modèle d'IA pour rédiger les répliques et le rapport. Les enregistrements que vous pouvez réécouter restent dans la mémoire de votre navigateur et disparaissent quand vous fermez l'onglet.",
        },
        {
          q: "Parler me rend très nerveux. Par où commencer ?",
          a: "Choisissez l'intervieweur Friendly et la session courte de trois questions. Si c'est encore trop, l'application propose un exercice de soixante secondes sur un sujet, sans aucun intervieweur.",
        },
      ],
    },
  ],
};

export default page;
