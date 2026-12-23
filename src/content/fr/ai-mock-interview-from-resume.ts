import type { PageContent } from "../types";

const page: PageContent = {
  title: "Simulation d'entretien IA à partir de votre CV, gratuite",
  description:
    "Importez votre CV et collez l'offre. L'intervieweur IA vous interroge sur vos expériences, relance à l'oral et rédige un rapport qui vous cite.",
  h1: "Une simulation d'entretien d'embauche construite à partir de votre CV",
  lead: "Importez votre CV et collez l'offre d'emploi. L'intervieweur vous interroge sur les expériences que vous avez indiquées, vous répondez à voix haute, et il relance sur ce que vous dites. Le rapport reprend ensuite vos propres mots.",
  blocks: [
    { t: "h2", text: "Comment ça marche" },
    {
      t: "ol",
      items: [
        "Ajoutez votre CV au format PDF ou texte. Le fichier est lu dans votre navigateur.",
        "Indiquez le poste auquel vous postulez et collez l'offre d'emploi. Avant la première question, l'intervieweur prépare un court plan à partir du CV et de l'offre réunis.",
        "Choisissez une durée et un intervieweur. Une session compte 3, 5 ou 7 questions prévues, soit environ 10, 15 ou 25 minutes. Les questions de relance viennent en plus.",
        "Répondez à voix haute. À la fin de la session, vous recevez un rapport pour chaque réponse.",
      ],
    },

    { t: "h2", text: "À quoi ressemble une question tirée du CV" },
    {
      t: "p",
      text: `Supposons que votre CV indique : "Reduced API response time by 40% by adding Redis caching." (Temps de réponse de l'API réduit de 40 % grâce à l'ajout d'un cache Redis.) Une liste de questions vous demanderait de décrire une difficulté technique. Un intervieweur qui a lu votre CV vous interroge sur cette ligne.`,
    },
    {
      t: "talk",
      lines: [
        {
          who: "i",
          text: "You wrote that you cut API response time by 40 percent with Redis. What was slow before you started?\n\n(Vous écrivez avoir réduit le temps de réponse de l'API de 40 % avec Redis. Qu'est-ce qui était lent avant votre intervention ?)",
        },
        {
          who: "y",
          text: "We improved the pipeline a lot. The team added caching and it got faster.\n\n(Nous avons beaucoup amélioré le pipeline. L'équipe a ajouté du cache et c'est devenu plus rapide.)",
        },
        {
          who: "i",
          text: "That's the team's result. I asked about yours. What did you change, and how do you know it worked?\n\n(Ça, c'est le résultat de l'équipe. Je vous demandais le vôtre. Qu'avez-vous changé, et comment savez-vous que cela a fonctionné ?)",
        },
      ],
      caption:
        "Un exemple avec l'intervieweur Tough (exigeant). L'intervieweur Friendly (bienveillant) demande le même détail avec plus de douceur.",
    },
    {
      t: "p",
      text: "C'est la deuxième question qui met les candidats en difficulté. Elle n'existe que parce que la première réponse était vague, et vous ne pouvez donc pas vous y préparer en apprenant un texte par cœur.",
    },

    { t: "h2", text: "Pourquoi s'entraîner sur son propre CV" },
    {
      t: "p",
      text: "Chaque ligne d'un CV est une affirmation, et un vrai recruteur peut vous demander de justifier n'importe laquelle. La plupart des gens ont écrit « led » (dirigé), « improved » (amélioré) ou « owned » (pris en charge) à propos de quelque chose qu'ils auraient du mal à expliquer pendant deux minutes. Mieux vaut repérer ces lignes ici que pendant l'entretien.",
    },
    {
      t: "p",
      text: "L'offre d'emploi compte tout autant. Si le poste demande une expérience que votre CV montre à peine, attendez-vous à une question sur cet écart. C'est en collant l'offre que vous permettez à l'intervieweur de le repérer.",
    },

    { t: "h2", text: "Ce que le rapport vous apporte" },
    {
      t: "ul",
      items: [
        "Pour chaque réponse : une citation de ce que vous avez dit, ce qui y manquait, et une version plus solide construite avec les faits que vous avez donnés.",
        "Des chiffres mesurés sur l'enregistrement : débit en mots par minute, mots parasites, longues pauses et temps mis à commencer chaque réponse.",
        "Deux ou trois exercices courts qui ciblent ce qui n'a pas fonctionné, de 60 à 90 secondes chacun.",
      ],
    },
    {
      t: "p",
      text: "Comme chaque remarque est rattachée à une citation, vous pouvez la comparer à ce que vous avez dit et la contester quand elle est fausse.",
    },

    { t: "h2", text: "Préparez d'abord votre CV" },
    {
      t: "p",
      text: "Pour chaque ligne sur laquelle vous pensez être interrogé, ayez trois éléments prêts à dire à voix haute :",
    },
    {
      t: "ul",
      items: [
        "Un chiffre, et la façon dont il a été mesuré.",
        "La part que vous avez réalisée vous-même, distincte de ce qu'a fait l'équipe.",
        "Ce que vous feriez autrement aujourd'hui.",
      ],
    },
    {
      t: "p",
      text: "Si l'entretien est oral, l'entraînement doit l'être aussi. La page [simulation d'entretien à l'oral](/voice-mock-interview) explique ce qui change quand vous répondez à voix haute.",
    },

    { t: "h2", text: "Questions fréquentes" },
    {
      t: "faq",
      items: [
        {
          q: "Quels formats de CV sont acceptés ?",
          a: "PDF, texte brut et Markdown. Pour un PDF, les six premières pages sont lues. Un CV scanné qui n'est qu'une image ne contient aucun texte lisible : exportez-le plutôt depuis votre éditeur.",
        },
        {
          q: "Puis-je m'entraîner sans CV ?",
          a: "Oui. Indiquez le poste, et l'intervieweur préparera ses questions à partir de celui-ci et de l'offre d'emploi si vous en collez une. Les questions vous correspondent davantage une fois le CV ajouté.",
        },
        {
          q: "Que devient mon CV ?",
          a: "Le fichier est lu dans votre navigateur et le texte est conservé dans le stockage du navigateur pour vous éviter de l'importer à nouveau. Le texte est envoyé au modèle d'IA afin qu'il rédige vos questions. Vous pouvez le supprimer à tout moment depuis l'écran de configuration.",
        },
        {
          q: "Est-ce gratuit ?",
          a: "Il y a un quota quotidien gratuit, remis à zéro chaque jour, qui couvre des simulations d'entretien complètes. La formule Premium coûte {price} pour 30 jours, payés en une fois, et supprime la limite quotidienne.",
        },
        {
          q: "Est-ce que ça fonctionne pour les postes non techniques ?",
          a: "Oui. Les questions viennent de votre CV et de l'offre d'emploi : un CV de commercial, de designer ou de responsable des opérations donne lieu à des questions sur ce travail.",
        },
      ],
    },
  ],
};

export default page;
