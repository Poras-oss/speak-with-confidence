import type { PageContent } from "../types";

const page: PageContent = {
  title: "Vérificateur de réponse STAR : gratuit, sans inscription",
  description:
    "Collez une réponse d'entretien : l'outil repère situation, tâche, action et résultat, la part de l'action et la durée à l'oral. Gratuit, dans votre navigateur.",
  h1: "Vérificateur de réponse STAR",
  lead: "Collez une réponse d'entretien rédigée en anglais. Le vérificateur indique quelles phrases relèvent de la situation, de la tâche (task), de l'action et du résultat (result), montre quelle part de la réponse est consacrée à l'action, et estime le temps qu'il faut pour la dire. Il est gratuit et ne demande pas de compte.",
  closing:
    "Le vérificateur lit la structure. Une simulation d'entretien vérifie si la réponse tient face à une relance.",
  blocks: [
    { t: "tool", id: "star-checker" },

    { t: "h2", text: "Comment l'utiliser" },
    {
      t: "ol",
      items: [
        "Rédigez votre réponse à une question comportementale, par exemple « tell me about a time you failed » (racontez-moi un échec).",
        "Collez-la. Chaque phrase reçoit l'étiquette de la partie à laquelle elle ressemble le plus.",
        "Corrigez ce que la liste de contrôle signale, puis vérifiez à nouveau.",
        "Dites la version finale à voix haute en vous chronométrant.",
      ],
    },

    { t: "h2", text: "Ce qu'il vérifie" },
    {
      t: "table",
      head: ["Vérification", "Ce qui est validé"],
      rows: [
        [
          "Les quatre parties",
          "Au moins une phrase pour chacune : situation, tâche, action et résultat.",
        ],
        ["Part de l'action", "Au moins la moitié des mots se trouvent dans des phrases d'action."],
        [
          "Un chiffre dans le résultat",
          "Le résultat contient une donnée chiffrée : un pourcentage, un montant ou une durée.",
        ],
        ["« I » plutôt que « we »", "Vous dites « I » (je) au moins aussi souvent que « we » (nous)."],
        ["Longueur", "Entre 150 et 300 mots, soit une à deux minutes à l'oral."],
      ],
    },
    {
      t: "p",
      text: "Ces repères suivent les recommandations habituelles pour les réponses STAR, expliquées dans le [guide de la méthode STAR](/guides/star-method).",
    },

    { t: "h2", text: "Ce qu'il ne peut pas faire" },
    {
      t: "p",
      text: "Le vérificateur fonctionne par repérage de mots et d'expressions. Il ne comprend pas votre réponse et ne peut pas dire si l'histoire est bonne, si le résultat est impressionnant, ni si elle répond à la question qu'on vous a posée. Une phrase peut recevoir une mauvaise étiquette, surtout si elle mêle deux parties. Prenez les étiquettes comme une invitation à relire, et fiez-vous à votre propre lecture quand vous n'êtes pas d'accord.",
    },
    {
      t: "p",
      text: "Pour un retour sur le fond, une [simulation d'entretien à l'oral](/voice-mock-interview) pose la question, relance sur votre réponse et rédige un rapport qui cite ce que vous avez dit.",
    },

    { t: "h2", text: "Questions fréquentes" },
    {
      t: "faq",
      items: [
        { q: "Est-ce gratuit ?", a: "Oui. Il n'y a ni compte ni limite." },
        {
          q: "Où va ma réponse ?",
          a: "Nulle part. La vérification se fait dans votre navigateur et cette page n'envoie pas ce que vous collez.",
        },
        {
          q: "Fonctionne-t-il dans d'autres langues ?",
          a: "Non. Il ne reconnaît que des mots et des expressions en anglais.",
        },
        {
          q: "Avec quelles questions le tester ?",
          a: "Toute question sur un événement passé. Le guide des [questions comportementales](/guides/behavioral-interview-questions) en propose 30.",
        },
      ],
    },
  ],
};

export default page;
