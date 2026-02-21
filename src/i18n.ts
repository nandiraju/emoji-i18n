import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "select_language": "Select Language",
      "hello": "Hello, Namaste!",
      "select_desc": "Please select your preferred language to continue.",
      "welcome": "Welcome to Emotion Tracker",
      "choose_emotion": "How are you feeling today?",
      "notes_placeholder": "Add a little bit of notes about this emotion...",
      "date": "Date",
      "save": "Save",
      "history": "History",
      "track": "Track",
      "track_emotion": "Track Emotion",
      "saved_successfully": "Saved Successfully",
      "no_emotions": "No emotions recorded yet.",
      "delete": "Delete",
      "settings": "Settings",
      "theme": "Theme",
      "dark_mode": "Dark Mode",
      "light_mode": "Light Mode",
      "language": "Language",
      "emotions": {
        "Angel": "Angel",
        "Angry": "Angry",
        "Blushing": "Blushing",
        "Cool": "Cool",
        "Crying": "Crying",
        "Cussing": "Cussing",
        "Flushed": "Flushed",
        "Happy": "Happy",
        "Heart Eyes": "Heart Eyes",
        "Kiss": "Kiss",
        "Laughing Tears": "Laughing Tears",
        "Laughing": "Laughing",
        "Meh": "Meh",
        "Nose Steam": "Nose Steam",
        "Sad Tear": "Sad Tear",
        "Sad": "Sad",
        "Shocked": "Shocked",
        "Silly": "Silly",
        "Sleeping": "Sleeping",
        "Vomiting": "Vomiting"
      }
    }
  },
  te: {
    translation: {
      "select_language": "భాషను ఎంచుకోండి (Select Language)",
      "hello": "హలో, నమస్తే!",
      "select_desc": "దయచేసి కొనసాగించడానికి మీ ప్రాధాన్య భాషను ఎంచుకోండి.",
      "welcome": "ఎమోషన్ ట్రాకర్‌కు స్వాగతం",
      "choose_emotion": "ఈ రోజు మీరు ఎలా భావిస్తున్నారు?",
      "notes_placeholder": "ఈ భావోద్వేగం గురించి కొన్ని గమనికలను జోడించండి...",
      "date": "తేదీ",
      "save": "భద్రపరుచు (Save)",
      "history": "చరిత్ర (History)",
      "track": "ట్రాక్ చేయండి",
      "track_emotion": "కార్యాచరణ (Track Emotion)",
      "saved_successfully": "విజయవంతంగా సేవ్ చేయబడింది",
      "no_emotions": "ఇప్పటివరకు ఎటువంటి భావోద్వేగాలు నమోదు కాలేదు.",
      "delete": "తొలగించు",
      "settings": "సెట్టింగ్‌లు",
      "theme": "థీమ్",
      "dark_mode": "డార్క్ మోడ్",
      "light_mode": "లైట్ మోడ్",
      "language": "భాష",
      "emotions": {
        "Angel": "దేవదూత",
        "Angry": "కోపం",
        "Blushing": "సిగ్గు",
        "Cool": "కూల్",
        "Crying": "ఏడుపు",
        "Cussing": "తిట్టు",
        "Flushed": "ఆత్రుత",
        "Happy": "సంతోషం",
        "Heart Eyes": "ప్రేమ",
        "Kiss": "ముద్దు",
        "Laughing Tears": "నవ్వుతూ కన్నీళ్లు",
        "Laughing": "నవ్వు",
        "Meh": "పర్వాలేదు",
        "Nose Steam": "పొగలుగక్కడం",
        "Sad Tear": "బాధ కన్నీరు",
        "Sad": "బాధ",
        "Shocked": "ఆశ్చర్యం",
        "Silly": "వెర్రి",
        "Sleeping": "నిద్ర",
        "Vomiting": "వాంతి"
      }
    }
  },
  hi: {
    translation: {
      "select_language": "भाषा चुनें (Select Language)",
      "hello": "नमस्ते!",
      "select_desc": "कृपया जारी रखने के लिए अपनी पसंदीदा भाषा चुनें।",
      "welcome": "इमोशन ट्रैकर में आपका स्वागत है",
      "choose_emotion": "आज आप कैसा महसूस कर रहे हैं?",
      "notes_placeholder": "इस भावना के बारे में कुछ नोट्स डालें...",
      "date": "तारीख",
      "save": "सहेजें (Save)",
      "history": "इतिहास (History)",
      "track": "ट्रैक करें",
      "track_emotion": "भावना ट्रैक करें",
      "saved_successfully": "सफलतापूर्वक सहेजा गया",
      "no_emotions": "अभी तक कोई भावना दर्ज नहीं की गई है।",
      "delete": "हटाएं",
      "settings": "सेटिंग्स",
      "theme": "थीम",
      "dark_mode": "डार्क मोड",
      "light_mode": "लाइट मोड",
      "language": "भाषा",
      "emotions": {
        "Angel": "परी",
        "Angry": "गुस्सा",
        "Blushing": "शर्माना",
        "Cool": "कूल",
        "Crying": "रोना",
        "Cussing": "गाली",
        "Flushed": "तमतमाना",
        "Happy": "खुश",
        "Heart Eyes": "प्यार",
        "Kiss": "चुंबन",
        "Laughing Tears": "खुशी के आंसू",
        "Laughing": "हँसना",
        "Meh": "ठीक-ठाक",
        "Nose Steam": "गुस्से में भाप",
        "Sad Tear": "उदासी के आंसू",
        "Sad": "उदास",
        "Shocked": "हैरान",
        "Silly": "पागलपन",
        "Sleeping": "नींद",
        "Vomiting": "उल्टी"
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem('language') || '',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false 
    }
  });

export default i18n;
