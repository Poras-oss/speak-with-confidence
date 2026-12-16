import type { PageContent } from "../types";

const page: PageContent = {
  title: "Mots parasites en anglais : définition, liste, exemples",
  description:
    "Ce que sont les mots parasites (filler words), la liste des plus courants en anglais avec exemples, pourquoi on les emploie et ce qu'en dit la recherche.",
  h1: "Mots parasites (filler words) : définition, liste et exemples",
  lead: "Les mots parasites, filler words en anglais, sont des sons et des mots courts, comme um et uh (« euh »), like (« genre ») et you know (« tu vois »), qui comblent un vide pendant que la personne prépare la suite. Tout le monde en utilise. Dans une conversation ordinaire, environ 6 mots sur 100 comportent une disfluence d'une forme ou d'une autre.",
  closing:
    "Une simulation d'entretien compte vos mots parasites réponse par réponse, ce qui vous permet de voir quelles questions les font apparaître.",
  blocks: [
    { t: "h2", text: "Ce que sont les mots parasites" },
    {
      t: "p",
      text: "Les linguistes parlent de disfluences. Une étude portant sur des conversations enregistrées entre deux personnes a mesuré leur fréquence, et les synthèses ultérieures qui s'y appuient donnent un taux d'environ 6 pour 100 mots.[^1] La même étude a constaté que les gens étaient plus disfluents quand c'étaient eux qui donnaient des indications et quand ils décrivaient des formes abstraites, c'est-à-dire dans les tâches les plus difficiles.",
    },

    { t: "h2", text: "Deux types de mots parasites" },
    {
      t: "p",
      text: "Les chercheurs distinguent les pauses remplies des marqueurs de discours. Les pauses remplies sont les sons : um et uh. Les marqueurs de discours sont de vrais mots employés comme remplissage : like, you know et I mean (« je veux dire »).",
    },
    {
      t: "p",
      text: "Une analyse de 263 transcriptions issues de cinq études a montré que les deux catégories ne se comportent pas de la même façon. Les pauses remplies étaient employées à des fréquences similaires par les hommes et par les femmes. Les marqueurs de discours étaient plus fréquents chez les femmes, chez les locuteurs plus jeunes et chez les personnes qui obtenaient un score plus élevé en caractère consciencieux.[^2] Pour ce dernier résultat, l'explication des auteurs est que les personnes consciencieuses vérifient de plus près si leur interlocuteur suit.",
    },

    { t: "h2", text: "Liste de mots parasites avec exemples" },
    {
      t: "table",
      head: ["Mot parasite", "Type", "Exemple"],
      rows: [
        [
          "um, uh, er, hmm (euh, heu, hum)",
          "Pause remplie",
          `"I worked on, um, the payments team." (J'ai travaillé dans, euh, l'équipe paiements.)`,
        ],
        [
          "like (genre)",
          "Marqueur de discours",
          `"It was, like, a really tight deadline." (C'était, genre, un délai vraiment serré.)`,
        ],
        [
          "you know (tu vois)",
          "Marqueur de discours",
          `"We had to, you know, start again." (On a dû, tu vois, tout recommencer.)`,
        ],
        [
          "I mean (je veux dire)",
          "Marqueur de discours",
          `"I mean, it worked in the end." (Je veux dire, ça a fini par marcher.)`,
        ],
        [
          "so (donc)",
          "Amorce de phrase",
          `"So, I joined in 2023." (Donc, je suis arrivé en 2023.)`,
        ],
        [
          "basically (en gros)",
          "Remplissage",
          `"Basically, I built the dashboard." (En gros, j'ai construit le tableau de bord.)`,
        ],
        [
          "actually (en fait)",
          "Remplissage",
          `"I actually led that project." (En fait, j'ai dirigé ce projet.)`,
        ],
        [
          "literally (littéralement)",
          "Remplissage",
          `"We literally had two days." (On avait littéralement deux jours.)`,
        ],
        [
          "kind of, sort of (un peu, en quelque sorte)",
          "Atténuateur",
          `"I kind of managed the team." (J'ai un peu géré l'équipe.)`,
        ],
        [
          "right? okay? (hein ? d'accord ?)",
          "Question de fin de phrase",
          `"We shipped it on Friday, right?" (On l'a livré vendredi, hein ?)`,
        ],
        ["well (eh bien)", "Amorce de phrase", `"Well, that depends." (Eh bien, ça dépend.)`],
        [
          "just (juste)",
          "Atténuateur",
          `"I just wanted to add one point." (Je voulais juste ajouter un point.)`,
        ],
      ],
    },
    {
      t: "p",
      text: "La plupart des mots des dernières lignes sont, le plus souvent, des mots ordinaires. Le test consiste à vérifier si la phrase garde le même sens une fois le mot retiré.",
    },

    { t: "h2", text: "Pourquoi on dit um" },
    {
      t: "p",
      text: "L'explication la plus connue vient de Herbert Clark et Jean Fox Tree. À partir d'un vaste corpus de conversations britanniques enregistrées, ils ont soutenu que uh et um sont des mots que les locuteurs choisissent : uh annonce un court délai et um un délai plus long.[^3] Dans cette optique, um dit à l'interlocuteur : « je n'ai pas fini, attendez-moi ».",
    },
    {
      t: "p",
      text: "Tout le monde n'accepte pas cette thèse. Une étude de 2005, consacrée aux interviews d'une seule personnalité publique, a constaté que les pauses après uh et après um avaient à peu près la même durée, et en a conclu que les deux ne signalent pas des délais différents.[^4] Dans un cas comme dans l'autre, les mots parasites apparaissent surtout là où la personne prépare ce qui vient ensuite.",
    },

    { t: "h2", text: "Les mots parasites sont-ils un défaut ?" },
    { t: "p", text: "Les données vont dans deux directions." },
    {
      t: "p",
      text: "Pour la mémoire de l'auditeur, les mots parasites pourraient aider. Dans une expérience, les participants se souvenaient mieux des passages d'une histoire quand ceux-ci suivaient un um ou un uh que lorsque le discours était fluide, alors qu'une toux au même endroit dégradait le rappel.[^5] Une tentative ultérieure de reproduire ce résultat n'a pas retrouvé cet avantage : considérez donc la question comme ouverte.",
    },
    {
      t: "p",
      text: "Pour l'image que donne la personne qui parle, les mots parasites sont pénalisants. Une expérience menée sur de la parole non préparée a montré que les pauses remplies faisaient baisser les notes attribuées par les auditeurs à la préparation et à l'assurance de l'orateur, même quand celui-ci était un expert.[^6]",
    },
    {
      t: "p",
      text: "Le chiffre le plus souvent cité vient de Quantified Communications, une société d'analyse de la parole : un orateur moyen utilise environ cinq mots parasites par minute, et l'optimum est d'environ un.[^7] Ce sont les données d'une entreprise, pas une étude évaluée par les pairs, mais elles donnent un objectif exploitable.",
    },

    { t: "h2", text: "Les mots parasites en entretien" },
    {
      t: "p",
      text: "C'est en entretien qu'il coûte le plus cher d'être jugé moins préparé et moins sûr de soi. L'objectif est d'avoir moins de mots parasites aux moments qui comptent : la première phrase de chaque réponse et l'instant où vous annoncez un résultat. Un mot parasite au milieu d'une longue réponse passera inaperçu.",
    },
    {
      t: "ul",
      items: [
        "Comptez les vôtres avec le [compteur de mots parasites](/tools/filler-word-counter).",
        "Lisez ensuite [comment arrêter de dire « euh »](/guides/how-to-stop-saying-um).",
      ],
    },

    { t: "h2", text: "Questions fréquentes" },
    {
      t: "faq",
      items: [
        {
          q: "Que veut dire « mot parasite » ?",
          a: "Un mot parasite est un son ou un mot qui comble un vide dans le discours pendant que la personne décide de ce qu'elle va dire. Il n'ajoute aucun sens à la phrase. Um, uh, like et you know sont les exemples les plus connus en anglais.",
        },
        {
          q: "« Like » est-il toujours un mot parasite ?",
          a: `Non. Dans "I like this role" (ce poste me plaît), c'est un verbe, et dans "it works like a queue" (cela fonctionne comme une file d'attente), c'est une comparaison. C'est un mot parasite quand la phrase garde le même sens sans lui.`,
        },
        {
          q: "Les mots parasites font-ils peu professionnel ?",
          a: "Quelques-uns sont normaux, et les auditeurs les remarquent rarement. Les expériences montrent que des pauses remplies fréquentes donnent l'impression d'une personne moins préparée et moins sûre d'elle, ce qui compte en entretien.",
        },
        {
          q: "Les autres langues ont-elles des mots parasites ?",
          a: "Oui, même si les sons varient d'une langue à l'autre. Ce guide et notre compteur ne couvrent que l'anglais.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Bortfeld, Leon, Bloom, Schober et Brennan (2001), Language and Speech 44(2)",
      title:
        "Disfluency rates in conversation: effects of age, relationship, topic, role, and gender",
      url: "https://researchconnect.stonybrook.edu/en/publications/disfluency-rates-in-conversation-effects-of-age-relationship-topi/",
      note: "Évalué par les pairs. Le taux d'environ 6 pour 100 mots est le chiffre que les synthèses ultérieures tirent de cette étude et d'études voisines.",
    },
    {
      by: "Laserna, Seih et Pennebaker (2014), Journal of Language and Social Psychology, résumé par la British Psychological Society",
      title: "Links between use of speech fillers and personality",
      url: "https://www.bps.org.uk/research-digest/i-mean-you-know-im-conscientious-person-links-between-use-speech-fillers-and",
      note: "Le résumé précise que le lien avec la personnalité pourrait être dû au hasard.",
    },
    {
      by: "Clark et Fox Tree (2002), Cognition 84",
      title: "Using uh and um in spontaneous speaking",
      url: "https://gwern.net/doc/psychology/linguistics/2002-clark-2.pdf",
      note: "Évalué par les pairs. Contesté par la suite par O'Connell et Kowal (2005).",
    },
    {
      by: "Language Log, University of Pennsylvania",
      title: "On thee-yuh fillers uh and um",
      url: "https://languagelog.ldc.upenn.edu/nll/?p=15718",
      note: "Discussion des arguments pour et contre la thèse du délai.",
    },
    {
      by: "Fraundorf et Watson (2011), Journal of Memory and Language 65(2), résumé par le Beckman Institute",
      title: "Speech fillers and listener recall",
      url: "https://beckman.illinois.edu/news/2012/01/watsonspeechfillers",
      note: "Une réplication partielle menée en 2021 par Muhlack et ses collègues n'a pas retrouvé cet avantage.",
    },
    {
      by: "University of California eScholarship",
      title: "Filled pauses and perceived speaker readiness and certainty",
      url: "https://escholarship.org/uc/item/8579j2fh",
    },
    {
      by: "Noah Zandan, Harvard Business Review (2018)",
      title: 'How to stop saying "um," "ah," and "you know"',
      url: "https://hbr.org/2018/08/how-to-stop-saying-um-ah-and-you-know",
      note: "Les chiffres viennent de Quantified Communications, une société d'analyse de la parole, et n'ont pas été évalués par les pairs.",
    },
  ],
};

export default page;
