import type { UiStrings } from "../types";

const ui: UiStrings = {
  languageName: "Français",
  startShort: "Commencer gratuitement",
  startLong: "Commencer à s'entraîner gratuitement",
  home: "Accueil",
  published: "Publié",
  updated: "mis à jour",
  sourcesHeading: "Sources",
  sampleAnswer: "Exemple de réponse",
  interviewer: "Recruteur",
  you: "Vous",
  closeTitle: "Essayez une session à voix haute",
  closeDefault:
    "Une courte simulation d'entretien prend une dizaine de minutes, et le rapport arrive juste après.",
  otherLanguages: "Cette page dans d'autres langues",
  practiceNotice:
    "L'entraînement démarre en anglais, idéal pour préparer un entretien en anglais. Vous pouvez passer au français dans les paramètres de l'application (Settings). En français, les questions du recruteur s'affichent à l'écran, sans voix.",
  labels: {
    home: "Accueil",
    "ai-mock-interview-from-resume": "Simulation d'entretien à partir de votre CV",
    "voice-mock-interview": "Simulation d'entretien à l'oral",
    "google-interview-warmup": "Alternative à Google Interview Warmup",
    "filler-word-counter": "Compteur de mots parasites",
    "tell-me-about-yourself": "Parlez-moi de vous",
    "hr-interview-questions": "Questions d'entretien RH",
    "filler-words": "Mots parasites",
    "how-to-stop-saying-um": "Arrêter de dire « euh »",
    "mock-interview-questions": "Questions d'entretien d'embauche",
    "what-is-a-mock-interview": "Qu'est-ce qu'une simulation d'entretien",
  },
  counter: {
    label: "Texte à analyser pour repérer les mots parasites",
    placeholder:
      "Collez une transcription ici, ou appuyez sur Parler et répondez à une question à voix haute.",
    speak: "Parler",
    stop: "Arrêter",
    clear: "Effacer",
    listening: "Écoute en cours. Vos mots s'affichent quand vous faites une pause.",
    idle: "Cette page n'envoie rien de ce que vous saisissez.",
    noSpeech:
      "Votre navigateur n'a pas de reconnaissance vocale intégrée. Collez plutôt votre texte.",
    micBlocked:
      "L'accès au microphone a été bloqué. Autorisez-le dans votre navigateur et réessayez.",
    micStopped: "Le microphone s'est arrêté. Réessayez, ou collez plutôt votre texte.",
    words: "Mots",
    fillers: "Mots parasites",
    per100: "Pour 100 mots",
    perMinute: "Par minute",
    maybe: "À vérifier",
    found: "Ce qui a été trouvé",
    marked: "Votre texte, annoté",
  },
};

export default ui;
