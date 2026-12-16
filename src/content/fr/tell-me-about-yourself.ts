import type { PageContent } from "../types";

const page: PageContent = {
  title: "Parlez-moi de vous : comment répondre, avec exemples",
  description:
    "Une structure de 60 à 90 secondes pour répondre à « parlez-moi de vous » (tell me about yourself), avec des exemples de réponses et les relances à prévoir.",
  h1: "Comment répondre à « parlez-moi de vous » (tell me about yourself)",
  lead: "À la question « tell me about yourself » (parlez-moi de vous), donnez une réponse de 60 à 90 secondes en trois parties : ce que vous faites aujourd'hui, l'expérience passée qui compte pour ce poste, et la raison pour laquelle vous voulez ce poste. Vous trouverez ci-dessous des exemples de réponses pour un jeune diplômé, un profil expérimenté et une personne en reconversion, avec la question de relance que chacune appelle.",
  closing:
    "Dites votre réponse à un intervieweur qui pose des relances. Le rapport indique votre débit et cite les passages restés vagues.",
  blocks: [
    { t: "h2", text: "Pourquoi cette question inquiète" },
    {
      t: "p",
      text: "C'est en général la première question, et elle n'a pas de bonne réponse évidente. Dans une enquête de Totaljobs auprès d'environ 6 000 demandeurs d'emploi, « tell me about yourself » arrivait au deuxième rang des questions d'entretien les plus redoutées, derrière « why should I hire you? » (pourquoi devrais-je vous embaucher ?).[^1]",
    },
    {
      t: "p",
      text: "Le début ne décide pourtant pas de l'entretien. Une étude menée auprès de 166 recruteurs et 691 candidats a montré que seules 4,9 % des décisions d'embauche étaient prises dans la première minute, et 25,5 % dans les cinq premières. Environ 60 % l'étaient au bout de quinze minutes.[^2][^3] Une première réponse claire aide, et une première réponse hésitante peut se rattraper.",
    },

    { t: "h2", text: "La structure en trois parties" },
    {
      t: "p",
      text: "Beaucoup de services carrières d'universités enseignent la même structure : présent, passé, avenir. Elle vient des conseils de Lily Zhang pour The Muse.[^4]",
    },
    {
      t: "ol",
      items: [
        "Présent. Votre poste ou votre formation actuels, et une chose récente que vous y avez faite.",
        "Passé. La ou les deux expériences antérieures qui comptent le plus pour ce poste. Laissez le reste sur le CV.",
        "Avenir. Pourquoi vous voulez ce poste dans cette entreprise.",
      ],
    },
    {
      t: "p",
      text: "L'ordre peut changer. Si votre passé est plus solide que votre présent, ce qui est souvent le cas pour un étudiant ou pour une personne entre deux emplois, commencez par là.[^5]",
    },

    { t: "h2", text: "Exemples de réponses" },
    {
      t: "p",
      text: "Ces exemples servent à montrer la forme. Votre réponse doit s'appuyer sur vos propres faits.",
    },

    { t: "h3", text: "Jeune diplômé" },
    {
      t: "answer",
      text: `"I'm in my final year of computer science at Pune University. This semester I built a placement tracker for our department that about 300 students now use to follow their applications. I wrote the backend in Node and learned more from the bugs than from any course. Before that I interned for two months at a logistics startup, where I fixed issues in their order API. I'm applying here because your graduate programme puts new engineers on a product team from the first month, and I want to keep working on software that real users depend on."\n\n(Je suis en dernière année d'informatique à l'université de Pune. Ce semestre, j'ai développé pour notre département un outil de suivi des candidatures qu'environ 300 étudiants utilisent aujourd'hui. J'ai écrit le backend en Node, et les bugs m'ont plus appris que n'importe quel cours. Avant cela, j'ai fait un stage de deux mois dans une startup de logistique, où j'ai corrigé des anomalies dans leur API de commandes. Je postule chez vous parce que votre programme jeunes diplômés intègre les nouveaux ingénieurs dans une équipe produit dès le premier mois, et que je veux continuer à travailler sur des logiciels dont de vrais utilisateurs dépendent.)`,
    },

    { t: "h3", text: "Profil expérimenté" },
    {
      t: "answer",
      text: `"I'm a backend engineer with four years in payments. At my current company I own the refunds service, and last year I cut its failure rate from about 2% to under 0.3% by adding idempotency keys and a retry queue. Before that I spent two years at a services firm building APIs for a bank, which is where I learned to work with compliance teams. I'm looking for a role with more system design in it, and this team is rebuilding its ledger, which is the problem I most want to work on."\n\n(Je suis ingénieur backend, avec quatre ans d'expérience dans les paiements. Dans mon entreprise actuelle, je suis responsable du service de remboursements, et l'an dernier j'ai fait passer son taux d'échec d'environ 2 % à moins de 0,3 % en ajoutant des clés d'idempotence et une file de nouvelles tentatives. Auparavant, j'ai passé deux ans dans une société de services à développer des API pour une banque, et c'est là que j'ai appris à travailler avec les équipes conformité. Je cherche un poste qui comporte davantage de conception de systèmes, et cette équipe reconstruit son grand livre, le problème sur lequel j'ai le plus envie de travailler.)`,
    },

    { t: "h3", text: "Reconversion professionnelle" },
    {
      t: "answer",
      text: `"I taught secondary school maths for six years. In the last two I also ran our school's move to online assessment, which meant analysing results for 900 students each term in spreadsheets and then in SQL. I found I liked that work more than the teaching, so I completed a data analytics certificate last year and built two projects on public education data. I'm applying for this analyst role because it combines that analysis with explaining results to non-specialists, which is what I did every day in a classroom."\n\n(J'ai enseigné les mathématiques dans le secondaire pendant six ans. Les deux dernières années, j'ai aussi piloté le passage de notre établissement à l'évaluation en ligne, ce qui impliquait d'analyser chaque trimestre les résultats de 900 élèves dans des tableurs, puis en SQL. J'ai constaté que ce travail me plaisait plus que l'enseignement. J'ai donc obtenu l'an dernier un certificat en analyse de données et réalisé deux projets à partir de données publiques sur l'éducation. Je postule à ce poste d'analyste parce qu'il associe cette analyse à l'explication des résultats à des non-spécialistes, ce que je faisais chaque jour en classe.)`,
    },

    { t: "h2", text: "Une réponse faible et la relance qu'elle entraîne" },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "I'm a hardworking and passionate person. I was born in Nagpur, did my schooling there, and then I did my B.Tech. I'm a quick learner and a team player.\n\n(Je suis quelqu'un de travailleur et de passionné. Je suis né à Nagpur, j'y ai fait ma scolarité, puis j'ai fait mon B.Tech. J'apprends vite et j'ai l'esprit d'équipe.)",
        },
        {
          who: "i",
          text: "What is one thing you have built or done that shows that?\n\n(Citez une chose que vous avez construite ou réalisée et qui le montre.)",
        },
      ],
      caption:
        "La relance réclame la preuve que la première réponse a laissée de côté. Une bonne première réponse la contient déjà.",
    },
    {
      t: "p",
      text: "Des mots comme « hardworking » (travailleur) et « passionate » (passionné) sont des affirmations. Un chiffre, un projet ou un résultat est une preuve, et c'est ce que le recruteur note.",
    },

    { t: "h2", text: "Erreurs fréquentes" },
    {
      t: "ul",
      items: [
        "Lire le CV ligne par ligne. Le recruteur l'a déjà sous les yeux.",
        "Commencer par votre enfance ou votre milieu familial.",
        "Dépasser deux minutes. Si vous en êtes encore à votre deuxième emploi, coupez.",
        "Terminer sans dire pourquoi vous voulez ce poste.",
        "Combler les blancs avec des « um » (euh) et des « so basically » (donc en gros). Le [compteur de mots parasites](/tools/filler-word-counter) vous montrera à quelle fréquence vous le faites.",
      ],
    },

    { t: "h2", text: "Entraînez-vous à voix haute" },
    {
      t: "p",
      text: "Notez les trois points sur une feuille, puis dites la réponse à voix haute en vous chronométrant. Faites-le trois fois sans lire. Si vous voulez des questions à la suite, une [simulation d'entretien à l'oral](/voice-mock-interview) pose des relances en fonction de ce que vous dites.",
    },

    { t: "h2", text: "Questions fréquentes" },
    {
      t: "faq",
      items: [
        {
          q: "Quelle doit être la durée de la réponse ?",
          a: "Entre 60 et 90 secondes. Les guides des services carrières universitaires fixent la limite haute à deux minutes. À un débit normal, 90 secondes représentent environ 200 mots.",
        },
        {
          q: "« Walk me through your resume » (présentez-moi votre CV), est-ce la même question ?",
          a: "Presque. Reprenez les trois mêmes parties, mais consacrez plus de temps au passé et parcourez-le dans l'ordre chronologique, puisque le recruteur a demandé votre historique.",
        },
        {
          q: "Dois-je parler de mes loisirs ou de ma famille ?",
          a: "Seulement si l'un d'eux explique pourquoi vous voulez ce poste. La question porte sur vous en tant que candidat. Votre lieu de naissance et la profession de vos parents peuvent être laissés de côté.",
        },
        {
          q: "Et si je n'ai aucune expérience professionnelle ?",
          a: "Appuyez-vous sur votre diplôme, un projet et une activité menée en dehors des cours, comme un stage, un concours ou une responsabilité dans une association. L'exemple du jeune diplômé ci-dessus suit ce modèle.",
        },
        {
          q: "Dois-je apprendre ma réponse par cœur ?",
          a: "Retenez les trois points et formulez-les avec des mots nouveaux à chaque fois. Un texte récité mot pour mot s'entend, et une seule phrase oubliée peut bloquer toute la réponse.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "World Economic Forum (2017)",
      title: "The 3 interview questions job seekers are most scared of being asked",
      url: "https://www.weforum.org/stories/jobs-and-the-future-of-work/the-3-interview-questions-job-seekers-are-most-scared-of-being-asked/",
      note: "Rend compte d'une enquête de Totaljobs auprès d'environ 6 000 demandeurs d'emploi.",
    },
    {
      by: "Frieder, Van Iddekinge et Raymark (2016), Journal of Occupational and Organizational Psychology 89",
      title: "How quickly do interviewers reach decisions?",
      url: "https://doi.org/10.1111/joop.12118",
      note: "Évalué par les pairs. Les chiffres reposent sur ce que les recruteurs déclarent eux-mêmes du moment où ils ont décidé.",
    },
    {
      by: "British Psychological Society Research Digest",
      title: "Do interviewers really make a hiring decision in the first four minutes?",
      url: "https://bps.org.uk/research-digest/do-interviewers-really-make-hiring-decision-first-four-minutes",
      note: "Résumé accessible de l'étude ci-dessus.",
    },
    {
      by: "Lily Zhang, The Muse, repris dans Time (2015)",
      title: 'A simple formula for answering "tell me about yourself"',
      url: "https://time.com/3654475/tell-me-about-yourself-formula",
    },
    {
      by: "Brandeis University, Graduate School of Arts and Sciences",
      title: 'How to answer "tell me about yourself"',
      url: "https://www.brandeis.edu/graduate-affairs/career-professional/tell-about-yourself.html",
    },
  ],
};

export default page;
