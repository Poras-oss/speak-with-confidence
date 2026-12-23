import type { PageContent } from "../types";

const page: PageContent = {
  title: "Simulation d'entretien d'embauche : définition et méthode",
  description:
    "La simulation d'entretien d'embauche (mock interview) est un entretien d'entraînement. Définition, principaux types, ce qu'en disent les études et méthode.",
  h1: "Qu'est-ce qu'une simulation d'entretien d'embauche ?",
  lead: "Une simulation d'entretien d'embauche, mock interview en anglais, est un entretien d'entraînement organisé avant le vrai. Quelqu'un joue le recruteur, pose des questions réalistes et vous fait un retour ensuite. Son but est de repérer les réponses faibles et de calmer le trac tant que rien ne dépend du résultat.",
  closing:
    "La simulation d'entretien avec une IA est la forme la plus rapide à essayer. Elle prend une dizaine de minutes et ne demande aucune réservation.",
  blocks: [
    { t: "h2", text: "Ce que signifie « mock interview »" },
    {
      t: "p",
      text: "En anglais, « mock » signifie ici imitation. Les questions, le minutage et la pression reproduisent un véritable entretien d'aussi près que possible, à cette différence qu'on vous explique ensuite ce qui n'a pas marché. Un vrai recruteur explique rarement un refus : l'entraînement est donc le seul cadre où vous pouvez obtenir cette information.",
    },

    { t: "h2", text: "Les types de simulation d'entretien" },
    {
      t: "table",
      head: ["Type", "Qui vous fait passer l'entretien", "À savoir"],
      rows: [
        [
          "Entre pairs",
          "Un ami ou un camarade de promotion pose les questions",
          "Gratuit et facile à organiser. Le retour est bienveillant, mais souvent vague",
        ],
        [
          "Service carrières ou mentor",
          "Un conseiller, un aîné ou un ancien élève le mène",
          "Un retour d'expérience. Les créneaux sont limités",
        ],
        [
          "Coach payant",
          "Un recruteur professionnel, souvent issu de votre secteur",
          "Un retour détaillé. Chaque séance est payante",
        ],
        [
          "Jury",
          "Deux personnes ou plus vous interrogent ensemble",
          "Le plus proche d'un entretien final. Difficile à organiser",
        ],
        [
          "Technique",
          "Questions de code, de conception de systèmes ou études de cas",
          "Évalue le travail lui-même. Demande un recruteur qui connaît le domaine",
        ],
        [
          "RH ou comportemental",
          "Motivation, comportement, rémunération et adéquation",
          "Le plus facile à travailler seul, car les questions sont prévisibles",
        ],
        [
          "IA",
          "Un logiciel pose les questions et rédige le retour",
          "Disponible à toute heure et répétable. Il ne peut pas juger le langage corporel",
        ],
      ],
    },

    { t: "h2", text: "Est-ce efficace ? Ce qu'ont montré les études" },
    {
      t: "p",
      text: "L'effet le plus net concerne le trac. Dans une étude menée auprès d'étudiants des professions de santé qui ont chacun passé une simulation d'entretien à distance, la confiance et le sentiment d'être préparé ont augmenté de façon significative, et l'anxiété a baissé de façon significative. L'étude était de petite taille, avec 19 étudiants et sans groupe de comparaison.[^1]",
    },
    {
      t: "p",
      text: "Le trac compte parce qu'il coûte des points. Une méta-analyse de 2018 a montré que les candidats qui déclaraient plus d'anxiété en entretien recevaient de moins bonnes évaluations, avec une corrélation d'environ −0,19.[^2] Ce lien est modeste, et il ne prouve pas que l'anxiété en soit la cause.",
    },
    {
      t: "p",
      text: "Sur la performance elle-même, les meilleures données viennent de la recherche sur le coaching. Dans une étude portant sur des entretiens structurés, les candidats qui avaient reçu un coaching plus poussé étaient mieux notés, et une partie du gain venait d'une meilleure connaissance de ce que l'entretien cherchait à évaluer.[^3]",
    },
    {
      t: "p",
      text: "Tous les résultats ne sont pas positifs. Une évaluation menée à la Northwestern University a constaté que les étudiants gagnaient en confiance grâce aux simulations d'entretien, mais elle a trouvé peu d'éléments montrant que les supports de préparation amélioraient la performance une fois les connaissances préalables prises en compte.[^4] Un résumé honnête serait que les simulations d'entretien vous rendent de façon fiable plus calme et mieux informé, et qu'elles améliorent probablement votre performance.",
    },

    { t: "h2", text: "Comment faire une simulation d'entretien" },
    {
      t: "ol",
      items: [
        "Choisissez le poste. Entraînez-vous sur une vraie offre d'emploi, car une séance générale donne un retour général.",
        "Choisissez les questions. Prenez-en cinq à sept dans la liste de [questions d'entretien d'embauche](/guides/mock-interview-questions) et ajoutez-en deux tirées de l'offre.",
        "Choisissez la personne qui vous interroge, et demandez-lui de relancer sur tout ce qui est vague. C'est la relance qui distingue une simulation d'entretien d'une répétition en solitaire.",
        "Fixez les conditions. Reprenez le format du véritable entretien : visioconférence, téléphone ou présentiel. Respectez la durée.",
        "Enregistrez la séance, avec l'accord de l'autre personne. Vous ne vous souviendrez pas de ce que vous avez dit.",
        "Demandez un retour séparé sur le fond et sur la forme. Le fond, c'est ce que vous avez dit. La forme, c'est le débit, les mots parasites et les pauses.",
        "Refaites votre réponse la plus faible le jour même.",
      ],
    },
    {
      t: "p",
      text: "Beaucoup de vrais entretiens suivent une trame. Les entretiens structurés, où chaque candidat reçoit les mêmes questions, ont été classés comme le meilleur prédicteur de la performance au travail dans une méta-analyse de 2022.[^5] Plus votre entraînement se rapproche de ce format, plus il vous servira le jour venu.",
    },

    { t: "h2", text: "Que dire au début d'une simulation d'entretien" },
    {
      t: "p",
      text: `Saluez le recruteur comme vous le ferez le jour J et attendez la première question. C'est souvent [« tell me about yourself » (parlez-moi de vous)](/guides/tell-me-about-yourself) : ayez donc cette réponse prête. Si vous avez un trou sur une question, dites "let me think for a moment" (laissez-moi réfléchir un instant) et prenez cette pause.`,
    },

    { t: "h2", text: "La simulation d'entretien avec une IA" },
    {
      t: "p",
      text: "Un intervieweur IA convient aux premières séances d'entraînement, quand vous avez davantage besoin de répétitions que d'un avis d'expert. Le nôtre pose les questions à voix haute, les construit à partir de votre CV et de l'offre d'emploi, relance sur vos réponses et rédige un rapport qui cite ce que vous avez dit. Découvrez comment se déroule une [simulation d'entretien à l'oral](/voice-mock-interview), ou comment elle exploite [votre CV](/ai-mock-interview-from-resume). Pour une dernière vérification avant un entretien important, il vaut toujours la peine de trouver une personne qui connaît votre secteur.",
    },

    { t: "h2", text: "Questions fréquentes" },
    {
      t: "faq",
      items: [
        {
          q: "Que signifie « mock interview » ?",
          a: "Un mock interview est une simulation d'entretien, c'est-à-dire un entretien d'entraînement. Quelqu'un joue le recruteur et vous pose le type de questions que posera le vrai, puis vous dit comment vous vous en êtes sorti. Rien ne dépend du résultat.",
        },
        {
          q: "À quoi sert une simulation d'entretien ?",
          a: "À repérer vos réponses faibles tant que vous pouvez encore les donner sans risque, à vous habituer à parler sous une légère pression, et à entendre un retour que vous n'obtiendriez jamais d'un vrai recruteur.",
        },
        {
          q: "Les simulations d'entretien sont-elles utiles ?",
          a: "Les études montrent qu'elles réduisent l'anxiété et renforcent la confiance. Les preuves qu'elles améliorent les notes en entretien sont plus minces, même si les études sur le coaching vont dans le même sens.",
        },
        {
          q: "Combien coûte une simulation d'entretien ?",
          a: "S'entraîner avec un ami est gratuit, et les services carrières des établissements ne font en général pas payer leurs propres étudiants. Les coachs professionnels facturent à la séance. Nos simulations d'entretien avec IA comportent un quota quotidien gratuit, et {price} pour 30 jours suppriment la limite.",
        },
        {
          q: "Que faire pendant une simulation d'entretien ?",
          a: "Faites comme si c'était le vrai. Habillez-vous comme vous le ferez le jour J, répondez à voix haute par des phrases complètes, ne recommencez pas une réponse qui tourne mal, et prenez des notes sur le retour ensuite.",
        },
        {
          q: "Combien de simulations d'entretien faut-il faire ?",
          a: "Aucun chiffre n'a été établi par la recherche. Faites-en au moins une, puis une deuxième après avoir travaillé sur le retour de la première.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Journal of Nursing Education (2023), via PubMed",
      title:
        "Evaluating the effectiveness of a virtual mock interview for health professions students",
      url: "https://pubmed.ncbi.nlm.nih.gov/37561904/",
      note: "Évalué par les pairs. 19 étudiants, questionnaires avant et après, pas de groupe témoin.",
    },
    {
      by: "Powell et Bonaccio, CERIC",
      title: "Understanding interview anxiety: causes, coping and consequences",
      url: "https://cannexus.ceric.ca/download/378/en/2735/deborah-powell-silvia-bonaccio-understanding-interview-anxiety-causes-coping-and-consequences.pdf",
      note: "Présentation des chercheuses. La corrélation vient de la méta-analyse de Powell, Stanley et Brown publiée en 2018.",
    },
    {
      by: "Tross et Maurer (2008), Journal of Occupational and Organizational Psychology 81",
      title:
        "The effect of coaching interviewees on subsequent interview performance in structured experience-based interviews",
      url: "https://doi.org/10.1348/096317907X248653",
      note: "Évalué par les pairs.",
    },
    {
      by: "Northwestern University Student Affairs Assessment (2014)",
      title: "Mock interview learning assessment 2013-2014",
      url: "https://www.northwestern.edu/studentaffairs/assessment/images/mock-interview-learning-assessment2013-2014.pdf",
      note: "Rapport interne de l'université, non évalué par les pairs.",
    },
    {
      by: "Sackett, Zhang, Berry et Lievens (2022), Journal of Applied Psychology 107(11)",
      title: "Revisiting meta-analytic estimates of validity in personnel selection",
      url: "https://doi.org/10.1037/apl0000994",
      note: "Méta-analyse évaluée par les pairs.",
    },
  ],
};

export default page;
