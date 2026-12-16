import type { PageContent } from "../types";

const page: PageContent = {
  title: "Questions entretien d'embauche RH, débutants et confirmés",
  description:
    "Questions entretien d'embauche RH : 12 questions courantes, ce que le recruteur vérifie et un exemple de réponse. Avec salaire, préavis et trous de CV.",
  h1: "Questions entretien d'embauche RH et exemples de réponses",
  lead: "L'entretien RH porte sur la motivation, le comportement, la rémunération et les conditions d'arrivée. Voici 12 questions que vous avez toutes les chances de rencontrer, ce que le recruteur vérifie avec chacune, et un exemple de réponse à adapter.",
  closing:
    "Choisissez les questions RH qui vous posent le plus de difficultés et répondez-y à voix haute. L'intervieweur relance quand une réponse est vague.",
  blocks: [
    { t: "h2", text: "Pourquoi les questions sont si prévisibles" },
    {
      t: "p",
      text: "Beaucoup d'équipes RH posent volontairement les mêmes questions à tous les candidats. Une méta-analyse publiée en 2022 dans le Journal of Applied Psychology a classé l'entretien structuré, où chaque candidat reçoit les mêmes questions notées de la même façon, comme le meilleur prédicteur de la performance au travail parmi les méthodes de recrutement courantes.[^1][^2] Cette prévisibilité joue en votre faveur, car vous pouvez vous préparer à une liste connue.",
    },
    {
      t: "p",
      text: "Trois des questions ci-dessous sont aussi celles que les candidats redoutent le plus. Une enquête de Totaljobs auprès d'environ 6 000 demandeurs d'emploi a placé en tête « why should I hire you? » (pourquoi devrais-je vous embaucher ?), « tell me about yourself » (parlez-moi de vous) et « what is your biggest weakness? » (quel est votre plus grand défaut ?).[^3]",
    },

    { t: "h2", text: "Questions sur vous" },
    { t: "h3", text: "Tell me about yourself (parlez-moi de vous)" },
    {
      t: "p",
      text: "Ce que le recruteur vérifie : si vous savez vous résumer en une minute sans vous éloigner du poste. Présent, passé, avenir, en 60 à 90 secondes.",
    },
    {
      t: "answer",
      text: `"I'm a final-year commerce student at Christ University. I spent last summer interning in accounts payable at a retail company, where I reconciled about 200 vendor invoices a week. I'm applying here because I want to start in a finance team that trains analysts on live accounts."\n\n(Je suis en dernière année d'études de commerce à Christ University. L'été dernier, j'ai fait un stage en comptabilité fournisseurs dans une entreprise de distribution, où je rapprochais environ 200 factures fournisseurs par semaine. Je postule chez vous parce que je veux débuter dans une équipe finance qui forme ses analystes sur des comptes réels.)`,
    },
    { t: "h3", text: "What are your strengths? (quelles sont vos qualités ?)" },
    {
      t: "p",
      text: "Ce que le recruteur vérifie : si vous savez dans quoi vous êtes bon et si vous pouvez le prouver. Citez une ou deux qualités dont le poste a besoin, chacune avec un exemple.",
    },
    {
      t: "answer",
      text: `"I'm careful with detail. In my internship I found a duplicate payment of ₹1.8 lakh that had passed two earlier checks, because I matched invoice numbers against the bank file instead of the summary sheet."\n\n(Je suis attentif aux détails. Pendant mon stage, j'ai repéré un paiement en double de ₹1,8 lakh, soit 180 000 roupies indiennes, qui avait passé deux contrôles précédents, parce que je comparais les numéros de facture au fichier bancaire et non à la feuille de synthèse.)`,
    },
    { t: "h3", text: "What is your biggest weakness? (quel est votre plus grand défaut ?)" },
    {
      t: "p",
      text: "Ce que le recruteur vérifie : votre lucidité sur vous-même, et si vous tenez compte des retours qu'on vous fait. Choisissez un vrai défaut qui n'est pas central pour le poste, et dites ce que vous faites pour y remédier.",
    },
    {
      t: "answer",
      text: `"I used to take on tasks without asking how urgent they were, and then miss the ones that mattered. I now ask for a deadline every time and keep a single list ordered by date."\n\n(J'avais tendance à accepter des tâches sans demander leur degré d'urgence, puis à laisser passer celles qui comptaient. Désormais, je demande une échéance à chaque fois et je tiens une liste unique classée par date.)`,
    },
    {
      t: "p",
      text: "Un guide plus long est consacré à la première de ces questions : [comment répondre à « parlez-moi de vous »](/guides/tell-me-about-yourself).",
    },

    { t: "h2", text: "Questions sur la motivation" },
    {
      t: "h3",
      text: "Why do you want to work here? (pourquoi voulez-vous travailler chez nous ?)",
    },
    {
      t: "p",
      text: "Ce que le recruteur vérifie : si vous vous êtes renseigné sur l'entreprise ou si vous postulez partout. Donnez un fait précis sur l'entreprise et reliez-le à ce que vous voulez faire.",
    },
    {
      t: "answer",
      text: `"You moved your support team to regional languages last year. I speak Kannada and Hindi, and I'd like to work somewhere that treats that as part of the job."\n\n(L'an dernier, vous avez fait passer votre équipe de support aux langues régionales. Je parle kannada et hindi, et j'aimerais travailler dans une entreprise qui considère que cela fait partie du métier.)`,
    },
    { t: "h3", text: "Why should we hire you? (pourquoi devrions-nous vous embaucher ?)" },
    {
      t: "p",
      text: "Ce que le recruteur vérifie : si vous savez relier votre expérience à son besoin. Énoncez ce que le poste demande, puis ce que vous avez fait de plus proche.",
    },
    {
      t: "answer",
      text: `"The role needs someone who can handle a high volume of customer calls without losing accuracy. I handled about 60 calls a day in my last job with a quality score above 95% for six months."\n\n(Le poste demande quelqu'un capable de traiter un grand volume d'appels clients sans perdre en précision. Dans mon dernier emploi, je traitais environ 60 appels par jour, avec un score de qualité supérieur à 95 % pendant six mois.)`,
    },
    {
      t: "h3",
      text: "Where do you see yourself in five years? (où vous voyez-vous dans cinq ans ?)",
    },
    {
      t: "p",
      text: "Ce que le recruteur vérifie : si vous comptez rester et progresser dans ce métier. Décrivez les compétences et les responsabilités que vous visez, sans citer un intitulé de poste que vous ne pouvez pas promettre.",
    },
    {
      t: "answer",
      text: `"I'd like to be leading a small team in this function, having first become the person others come to for the difficult cases."\n\n(J'aimerais encadrer une petite équipe dans cette fonction, après être d'abord devenu la personne vers qui les autres se tournent pour les cas difficiles.)`,
    },

    { t: "h2", text: "Questions comportementales" },
    {
      t: "h3",
      text: "Tell me about a time you disagreed with a colleague (racontez-moi un désaccord avec un collègue)",
    },
    {
      t: "p",
      text: "Ce que le recruteur vérifie : votre comportement quand une relation de travail est sous tension. Situation, tâche, action, résultat. Consacrez l'essentiel du temps à ce que vous avez fait.",
    },
    {
      t: "answer",
      text: `"A teammate and I disagreed on whether to delay a release for a bug. I wrote down the cost of each option, we took both to our lead, and we shipped with the fix two days late. We still work together."\n\n(Un collègue et moi n'étions pas d'accord sur le fait de retarder une mise en production à cause d'un bug. J'ai mis par écrit le coût de chaque option, nous avons présenté les deux à notre responsable, et nous avons livré avec le correctif, avec deux jours de retard. Nous travaillons toujours ensemble.)`,
    },
    { t: "h3", text: "Describe a failure (décrivez un échec)" },
    {
      t: "p",
      text: "Ce que le recruteur vérifie : si vous assumez vos responsabilités et si vous en tirez des leçons. Choisissez un véritable échec dont la cause est claire, et terminez par ce que vous avez changé.",
    },
    {
      t: "answer",
      text: `"I missed a client deadline because I had not confirmed a dependency with another team. Since then I ask for written confirmation of every dependency in the first week."\n\n(J'ai manqué une échéance client parce que je n'avais pas fait confirmer une dépendance par une autre équipe. Depuis, je demande une confirmation écrite de chaque dépendance dès la première semaine.)`,
    },
    { t: "h3", text: "How do you handle pressure? (comment gérez-vous la pression ?)" },
    {
      t: "p",
      text: "Ce que le recruteur vérifie : votre méthode, puisque tout le monde affirme bien la gérer. Décrivez ce que vous faites dans la première heure quand le travail s'accumule.",
    },
    {
      t: "answer",
      text: `"I list everything, mark what is due today, and tell my manager early if two things cannot both be done. During quarter close I did that daily and we filed on time."\n\n(Je liste tout, je repère ce qui est à rendre aujourd'hui, et je préviens tôt mon responsable si deux choses ne peuvent pas être faites en même temps. Pendant la clôture trimestrielle, je l'ai fait chaque jour et nous avons déposé les comptes à temps.)`,
    },
    {
      t: "p",
      text: "Les questions qui commencent par « tell me about a time » (racontez-moi une fois où) sont des questions comportementales. Elles reposent sur l'idée que ce que vous avez fait par le passé annonce ce que vous ferez ensuite. La façon habituelle d'y répondre est la méthode STAR : situation, tâche, action, résultat. DDI indique avoir introduit ce format en 1974 dans le cadre de son système d'entretien Targeted Selection.[^4]",
    },

    { t: "h2", text: "Questions sur la rémunération et la prise de poste" },
    {
      t: "h3",
      text: "What are your salary expectations? (quelles sont vos prétentions salariales ?)",
    },
    {
      t: "p",
      text: "Ce que le recruteur vérifie : si votre chiffre entre dans son budget. Donnez une fourchette fondée sur les salaires du marché pour le poste et la ville. En Inde, précisez si vous parlez du salaire fixe ou du CTC total (cost to company, le coût total du salarié pour l'employeur, notion courante sur le marché indien).",
    },
    {
      t: "answer",
      text: `"Based on what I've seen for this role in Bengaluru, I'm looking at ₹9 to 11 lakh fixed. I'm open to discussing how the total package is structured."\n\n(D'après ce que j'ai vu pour ce poste à Bengaluru, je vise ₹9 à 11 lakh de fixe, soit 900 000 à 1 100 000 roupies indiennes. Je suis ouvert à la discussion sur la structure de la rémunération globale.)`,
    },
    { t: "h3", text: "What is your notice period? (quelle est la durée de votre préavis ?)" },
    {
      t: "p",
      text: "Ce que le recruteur vérifie : dans quel délai vous pouvez arriver. Indiquez ce que prévoit votre contrat, et si le préavis peut être raccourci ou racheté.",
    },
    {
      t: "answer",
      text: `"My notice period is 90 days. My manager has agreed to release me in 60 if the handover is complete."\n\n(Mon préavis est de 90 jours. Mon responsable a accepté de me libérer au bout de 60 jours si la passation est terminée.)`,
    },
    {
      t: "h3",
      text: "Can you explain this gap in your resume? (pouvez-vous expliquer ce trou dans votre CV ?)",
    },
    {
      t: "p",
      text: "Ce que le recruteur vérifie : si ce trou cache un problème. Une phrase sur la raison, une sur ce que vous avez fait pendant cette période, puis revenez au poste.",
    },
    {
      t: "answer",
      text: `"I took eight months off to care for a parent. In that time I finished an AWS certification, and I'm now ready to work full time."\n\n(J'ai pris huit mois pour m'occuper d'un parent. Pendant cette période, j'ai obtenu une certification AWS, et je suis maintenant prêt à travailler à temps plein.)`,
    },
    {
      t: "p",
      text: "La question du préavis pèse plus lourd en Inde que sur la plupart des marchés. TCS a fait passer son personnel en Inde à un préavis de 90 jours en 2016,[^6] et une analyse du secteur a relevé un préavis de 90 jours dans près d'un poste informatique sur trois en Inde.[^7] Si le vôtre est long, dites rapidement si un rachat ou une libération anticipée est possible.",
    },

    { t: "h2", text: "Une réponse vague et la relance qu'elle entraîne" },
    {
      t: "talk",
      lines: [
        {
          who: "i",
          text: "What are your strengths?\n\n(Quelles sont vos qualités ?)",
        },
        {
          who: "y",
          text: "I'm a hard worker and a good team player. I always give 100 percent.\n\n(Je suis travailleur et j'ai l'esprit d'équipe. Je me donne toujours à 100 %.)",
        },
        {
          who: "i",
          text: "Give me one example from the last six months.\n\n(Donnez-moi un exemple tiré des six derniers mois.)",
        },
      ],
      caption:
        "Chaque qualité doit s'appuyer sur un exemple. Préparez d'abord l'exemple, et l'affirmation viendra d'elle-même.",
    },

    { t: "h2", text: "Si vous êtes jeune diplômé" },
    {
      t: "p",
      text: "En Inde, l'India Skills Report 2026 a évalué l'employabilité des diplômés à 56,35 %, sur la base du Wheebox Global Employability Test.[^5] Sans parcours professionnel sur lequel vous appuyer, ce que vous maîtrisez dans l'entretien RH, c'est la clarté avec laquelle vous parlez de vos projets et le réalisme de vos attentes. Ayez un projet que vous pouvez expliquer en une minute, en précisant ce que vous avez construit vous-même.",
    },

    { t: "h2", text: "Comment se préparer" },
    {
      t: "ol",
      items: [
        "Rédigez un exemple pour chaque question comportementale. Trois exemples suffisent en général à toutes les couvrir.",
        "Renseignez-vous sur la fourchette de salaire du marché pour le poste et la ville avant l'appel.",
        "Vérifiez dans votre lettre d'embauche la durée du préavis et toute clause d'engagement de durée.",
        "Dites les réponses à voix haute. Une [simulation d'entretien à l'oral](/voice-mock-interview) vous posera ces questions et relancera.",
      ],
    },

    { t: "h2", text: "Questions fréquentes" },
    {
      t: "faq",
      items: [
        {
          q: "En quoi l'entretien RH diffère-t-il de l'entretien technique ?",
          a: "L'entretien technique vérifie que vous savez faire le travail. L'entretien RH vérifie que vous allez vous intégrer, rester et accepter les conditions. Il porte sur la motivation, le comportement, la rémunération et la date d'arrivée.",
        },
        {
          q: "Qu'est-ce qui change pour les jeunes diplômés ?",
          a: "On vous interrogera sur vos projets d'études, la mobilité géographique, les horaires décalés et tout engagement de durée, plutôt que sur le préavis et vos anciens employeurs. Prenez vos projets et vos stages comme exemples.",
        },
        {
          q: "Qu'est-ce qui change pour les candidats expérimentés ?",
          a: "Attendez-vous à davantage de questions sur les raisons de votre départ, votre rémunération actuelle, votre préavis et la façon dont vous avez géré des situations précises au travail.",
        },
        {
          q: "Dois-je poser des questions à la fin ?",
          a: "Oui. Deux suffisent. Demandez à quoi ressemblent les trois premiers mois dans le poste, et comment la performance est évaluée.",
        },
        {
          q: "Peut-on être écarté à l'entretien RH ?",
          a: "Oui. Les raisons courantes sont des prétentions salariales très au-dessus du budget, une date d'arrivée trop tardive, ou des réponses qui contredisent ce que vous avez dit lors des entretiens précédents.",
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
      by: "Society for Industrial and Organizational Psychology",
      title: "Is cognitive ability the best predictor of job performance?",
      url: "https://www.siop.org/tip-article/is-cognitive-ability-the-best-predictor-of-job-performance",
      note: "Résumé de la méta-analyse ci-dessus.",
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
      by: "Careers360 (2025)",
      title: "India Skills Report 2026: employability reaches 56.35%",
      url: "https://news.careers360.com/india-skills-report-2026-employability-56-35-pc-ai-tools-digital-gig-economy-workforce-global-talent-hub",
      note: "Article de presse sur le rapport Wheebox ETS.",
    },
    {
      by: "People Matters (2016)",
      title: "TCS extends notice period to three months",
      url: "https://www.peoplematters.in/amp/news/organisational-culture/tcs-extends-notice-period-three-months-13002",
    },
    {
      by: "Analytics India Magazine",
      title: "Report: notice periods in India IT",
      url: "https://analyticsindiamag.com/report-notice-periods-in-india-it/",
    },
  ],
};

export default page;
