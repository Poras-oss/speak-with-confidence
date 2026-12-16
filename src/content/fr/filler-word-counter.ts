import type { PageContent } from "../types";

const page: PageContent = {
  title: "Compteur de mots parasites : gratuit, sans inscription",
  description:
    "Collez une transcription ou parlez dans votre micro pour compter chaque um, like et you know en anglais. Gratuit, dans votre navigateur, sans compte.",
  h1: "Compteur de mots parasites",
  lead: "Collez une transcription, ou appuyez sur Parler et parlez. Le compteur repère chaque um et uh (« euh »), chaque like (« genre ») et chaque you know (« tu vois »), et vous indique combien vous en avez utilisé pour 100 mots. Il est gratuit et ne demande aucun compte.",
  closing:
    "Le compteur montre combien de mots parasites vous avez utilisés. Une simulation d'entretien montre quelles questions les font apparaître.",
  blocks: [
    { t: "tool", id: "filler-counter" },

    { t: "h2", text: "Comment l'utiliser" },
    {
      t: "ol",
      items: [
        "Choisissez une question d'entretien à laquelle vous vous attendez, par exemple « tell me about yourself » (parlez-moi de vous), et appuyez sur Parler. Répondez pendant une minute environ, puis appuyez sur Arrêter.",
        "Lisez le texte annoté. Les mots surlignés sont des mots parasites. Les mots soulignés sont à vérifier par vous-même.",
        "Répondez de nouveau à la même question et comparez les deux décomptes.",
      ],
    },
    {
      t: "p",
      text: "Si vous avez déjà la transcription d'un enregistrement de réunion ou d'une session d'entraînement, collez-la.",
    },

    { t: "h2", text: "Ce qui compte comme mot parasite" },
    {
      t: "p",
      text: "Un mot parasite est un son ou un mot qui occupe la place pendant que vous cherchez la suite de votre phrase. Le compteur les classe en deux groupes.",
    },
    {
      t: "ul",
      items: [
        "Comptés à chaque fois : um, uh, er, hmm, you know, I mean (« je veux dire »), basically (« en gros »), literally (« littéralement ») et actually (« en fait »).",
        `Signalés pour vérification : like, so (« donc »), right (« hein »), well (« eh bien »), just (« juste »), kind of et sort of (« un peu », « en quelque sorte »). Ce sont le plus souvent des mots ordinaires. "I like the role" (le poste me plaît) ne contient aucun mot parasite, alors que "it was, like, really hard" (c'était, genre, vraiment dur) en contient un.`,
      ],
    },
    {
      t: "p",
      text: "Le second groupe est exclu du décompte principal pour que le chiffre ne soit pas gonflé par des phrases normales.",
    },

    { t: "h2", text: "Comment en utiliser moins" },
    {
      t: "p",
      text: "Les mots parasites sortent quand la bouche va plus vite que la pensée. Ralentir le début de chaque réponse fait l'essentiel du travail.",
    },
    {
      t: "ul",
      items: [
        "Faites une pause là où le mot parasite viendrait. Une seconde de silence vous paraît longue, mais elle semble normale à la personne qui écoute.",
        "Décidez de votre première phrase avant d'ouvrir la bouche. Beaucoup de réponses commencent par « so, um » (« donc, euh ») uniquement parce que la personne s'est lancée avant d'avoir choisi une direction.",
        "Trouvez votre habitude principale. La liste ci-dessus montre en général qu'un seul mot fait la plupart des dégâts, et ce mot est plus facile à abandonner que les mots parasites en général.",
        "Entraînez-vous sur les réponses que vous allez donner. Les mots parasites se concentrent autour des questions auxquelles vous n'avez encore jamais répondu à voix haute.",
      ],
    },
    {
      t: "p",
      text: "Une [simulation d'entretien à l'oral](/voice-mock-interview) compte les mots parasites pour chaque réponse et les rapporte à la minute, avec votre débit et vos pauses, ce qui vous permet de voir quelles questions les provoquent.",
    },

    { t: "h2", text: "Questions fréquentes" },
    {
      t: "faq",
      items: [
        {
          q: "Le compteur est-il gratuit ?",
          a: "Oui. Il n'y a ni compte ni limite.",
        },
        {
          q: "Où va mon texte ?",
          a: "Le comptage se fait dans votre navigateur, et cette page n'envoie pas ce que vous tapez ou collez. Si vous appuyez sur Parler, c'est la reconnaissance vocale de votre navigateur qui transforme le son en texte, et dans Chrome cette étape passe par les serveurs de Google.",
        },
        {
          q: "Pourquoi certains de mes um n'ont-ils pas été comptés ?",
          a: "La reconnaissance vocale laisse souvent de côté les um et les uh, parce qu'elle est conçue pour produire un texte propre. Les mots parasites qui sont de vrais mots, comme like, you know et basically, sont transcrits de façon fiable. Pour un décompte exact des um et des uh, collez une transcription tapée mot pour mot.",
        },
        {
          q: "À partir de combien de mots parasites est-ce trop ?",
          a: "Il n'existe pas de chiffre qui fasse consensus. Quelques-uns dans une réponse de deux minutes passent inaperçus. Ce que les auditeurs remarquent, c'est un mot parasite au début de chaque phrase, ou le même qui revient sans cesse. Comparez votre décompte à celui de votre tentative précédente.",
        },
        {
          q: "Fonctionne-t-il dans d'autres langues ?",
          a: "Il ne connaît que les mots parasites de l'anglais.",
        },
      ],
    },
  ],
};

export default page;
