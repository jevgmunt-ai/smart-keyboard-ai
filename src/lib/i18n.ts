// Lightweight i18n for SmartType UI labels.
// Primary language is English; UI auto-translates based on the browser locale
// (navigator.language). Falls back to English for unknown locales.

export type UIStrings = {
  headerSubtitle: string;
  grammar: string;
  translate: string;
  toneLabel: string;
  formal: string;
  friendly: string;
  professional: string;
  languagePlaceholder: string;
  languageAriaLabel: string;
  textareaPlaceholder: string;
  textareaAriaLabel: string;
  processing: string;
  spaceKey: string;
  emptyTextTitle: string;
  emptyTextDesc: string;
  toastGrammar: string;
  toastTranslate: string;
  toastTone: string;
  toastSuccess: string;
  errRate: string;
  errRateDesc: string;
  errCredits: string;
  errCreditsDesc: string;
  errGeneric: string;
};

const EN: UIStrings = {
  headerSubtitle: "Grammar · Translation · Tone",
  grammar: "Grammar",
  translate: "Translate",
  toneLabel: "Tone:",
  formal: "Formal",
  friendly: "Friendly",
  professional: "Professional",
  languagePlaceholder: "Language",
  languageAriaLabel: "Select target language for translation",
  textareaPlaceholder: "Start typing or use the keyboard below...",
  textareaAriaLabel: "Text field for writing and AI edits",
  processing: "AI is processing...",
  spaceKey: "space",
  emptyTextTitle: "Empty text",
  emptyTextDesc: "Type some text before using an AI action.",
  toastGrammar: "✨ Grammar fixed",
  toastTranslate: "🌍 Text translated",
  toastTone: "✍️ Tone adjusted",
  toastSuccess: "Text processed successfully.",
  errRate: "Too many requests",
  errRateDesc: "Please try again in a moment.",
  errCredits: "Out of credits",
  errCreditsDesc: "Add credits in settings.",
  errGeneric: "AI error",
};

const DICT: Record<string, Partial<UIStrings>> = {
  cs: {
    headerSubtitle: "Gramatika · Překlad · Tón",
    grammar: "Gramatika",
    translate: "Přeložit",
    toneLabel: "Tón:",
    formal: "Formální",
    friendly: "Přátelský",
    professional: "Profesionální",
    languagePlaceholder: "Jazyk",
    languageAriaLabel: "Vybrat cílový jazyk pro překlad",
    textareaPlaceholder: "Začněte psát nebo použijte klávesnici níže...",
    textareaAriaLabel: "Textové pole pro psaní a úpravy pomocí AI",
    processing: "AI zpracovává...",
    spaceKey: "mezerník",
    emptyTextTitle: "Prázdný text",
    emptyTextDesc: "Napište nějaký text před použitím AI funkce.",
    toastGrammar: "✨ Gramatika opravena",
    toastTranslate: "🌍 Text přeložen",
    toastTone: "✍️ Tón upraven",
    toastSuccess: "Text byl úspěšně zpracován.",
    errRate: "Příliš mnoho požadavků",
    errRateDesc: "Zkuste to znovu za chvíli.",
    errCredits: "Nedostatek kreditů",
    errCreditsDesc: "Doplňte kredity v nastavení.",
    errGeneric: "Chyba AI",
  },
  sk: { headerSubtitle: "Gramatika · Preklad · Tón", grammar: "Gramatika", translate: "Preložiť", toneLabel: "Tón:", formal: "Formálny", friendly: "Priateľský", professional: "Profesionálny", languagePlaceholder: "Jazyk", spaceKey: "medzerník", processing: "AI spracováva..." },
  de: { headerSubtitle: "Grammatik · Übersetzung · Ton", grammar: "Grammatik", translate: "Übersetzen", toneLabel: "Ton:", formal: "Formell", friendly: "Freundlich", professional: "Professionell", languagePlaceholder: "Sprache", spaceKey: "Leertaste", processing: "KI verarbeitet..." },
  fr: { headerSubtitle: "Grammaire · Traduction · Ton", grammar: "Grammaire", translate: "Traduire", toneLabel: "Ton :", formal: "Formel", friendly: "Amical", professional: "Professionnel", languagePlaceholder: "Langue", spaceKey: "espace", processing: "L'IA traite..." },
  es: { headerSubtitle: "Gramática · Traducción · Tono", grammar: "Gramática", translate: "Traducir", toneLabel: "Tono:", formal: "Formal", friendly: "Amigable", professional: "Profesional", languagePlaceholder: "Idioma", spaceKey: "espacio", processing: "IA procesando..." },
  it: { headerSubtitle: "Grammatica · Traduzione · Tono", grammar: "Grammatica", translate: "Traduci", toneLabel: "Tono:", formal: "Formale", friendly: "Amichevole", professional: "Professionale", languagePlaceholder: "Lingua", spaceKey: "spazio", processing: "IA in elaborazione..." },
  pt: { headerSubtitle: "Gramática · Tradução · Tom", grammar: "Gramática", translate: "Traduzir", toneLabel: "Tom:", formal: "Formal", friendly: "Amigável", professional: "Profissional", languagePlaceholder: "Idioma", spaceKey: "espaço", processing: "IA processando..." },
  pl: { headerSubtitle: "Gramatyka · Tłumaczenie · Ton", grammar: "Gramatyka", translate: "Przetłumacz", toneLabel: "Ton:", formal: "Formalny", friendly: "Przyjazny", professional: "Profesjonalny", languagePlaceholder: "Język", spaceKey: "spacja", processing: "AI przetwarza..." },
  nl: { headerSubtitle: "Grammatica · Vertaling · Toon", grammar: "Grammatica", translate: "Vertalen", toneLabel: "Toon:", formal: "Formeel", friendly: "Vriendelijk", professional: "Professioneel", languagePlaceholder: "Taal", spaceKey: "spatie", processing: "AI verwerkt..." },
  sv: { headerSubtitle: "Grammatik · Översättning · Ton", grammar: "Grammatik", translate: "Översätt", toneLabel: "Ton:", formal: "Formell", friendly: "Vänlig", professional: "Professionell", languagePlaceholder: "Språk", spaceKey: "mellanslag", processing: "AI bearbetar..." },
  da: { headerSubtitle: "Grammatik · Oversættelse · Tone", grammar: "Grammatik", translate: "Oversæt", toneLabel: "Tone:", formal: "Formel", friendly: "Venlig", professional: "Professionel", languagePlaceholder: "Sprog", spaceKey: "mellemrum", processing: "AI behandler..." },
  fi: { headerSubtitle: "Kielioppi · Käännös · Sävy", grammar: "Kielioppi", translate: "Käännä", toneLabel: "Sävy:", formal: "Muodollinen", friendly: "Ystävällinen", professional: "Ammattimainen", languagePlaceholder: "Kieli", spaceKey: "väli", processing: "Tekoäly käsittelee..." },
  no: { headerSubtitle: "Grammatikk · Oversettelse · Tone", grammar: "Grammatikk", translate: "Oversett", toneLabel: "Tone:", formal: "Formell", friendly: "Vennlig", professional: "Profesjonell", languagePlaceholder: "Språk", spaceKey: "mellomrom", processing: "KI behandler..." },
  ru: { headerSubtitle: "Грамматика · Перевод · Тон", grammar: "Грамматика", translate: "Перевести", toneLabel: "Тон:", formal: "Формальный", friendly: "Дружеский", professional: "Профессиональный", languagePlaceholder: "Язык", spaceKey: "пробел", processing: "ИИ обрабатывает..." },
  uk: { headerSubtitle: "Граматика · Переклад · Тон", grammar: "Граматика", translate: "Перекласти", toneLabel: "Тон:", formal: "Формальний", friendly: "Дружній", professional: "Професійний", languagePlaceholder: "Мова", spaceKey: "пробіл", processing: "ШІ обробляє..." },
  tr: { headerSubtitle: "Dilbilgisi · Çeviri · Ton", grammar: "Dilbilgisi", translate: "Çevir", toneLabel: "Ton:", formal: "Resmi", friendly: "Samimi", professional: "Profesyonel", languagePlaceholder: "Dil", spaceKey: "boşluk", processing: "Yapay zeka işliyor..." },
  hu: { headerSubtitle: "Nyelvtan · Fordítás · Hangnem", grammar: "Nyelvtan", translate: "Fordítás", toneLabel: "Hangnem:", formal: "Hivatalos", friendly: "Barátságos", professional: "Szakmai", languagePlaceholder: "Nyelv", spaceKey: "szóköz", processing: "AI feldolgoz..." },
  ro: { headerSubtitle: "Gramatică · Traducere · Ton", grammar: "Gramatică", translate: "Traduce", toneLabel: "Ton:", formal: "Formal", friendly: "Prietenos", professional: "Profesional", languagePlaceholder: "Limbă", spaceKey: "spațiu", processing: "AI procesează..." },
  el: { headerSubtitle: "Γραμματική · Μετάφραση · Τόνος", grammar: "Γραμματική", translate: "Μετάφραση", toneLabel: "Τόνος:", formal: "Επίσημος", friendly: "Φιλικός", professional: "Επαγγελματικός", languagePlaceholder: "Γλώσσα", spaceKey: "διάστημα", processing: "Το AI επεξεργάζεται..." },
  ja: { headerSubtitle: "文法 · 翻訳 · トーン", grammar: "文法", translate: "翻訳", toneLabel: "トーン:", formal: "フォーマル", friendly: "フレンドリー", professional: "プロフェッショナル", languagePlaceholder: "言語", spaceKey: "スペース", processing: "AI処理中..." },
  ko: { headerSubtitle: "문법 · 번역 · 톤", grammar: "문법", translate: "번역", toneLabel: "톤:", formal: "격식", friendly: "친근", professional: "전문적", languagePlaceholder: "언어", spaceKey: "스페이스", processing: "AI 처리 중..." },
  zh: { headerSubtitle: "语法 · 翻译 · 语气", grammar: "语法", translate: "翻译", toneLabel: "语气:", formal: "正式", friendly: "友好", professional: "专业", languagePlaceholder: "语言", spaceKey: "空格", processing: "AI 处理中..." },
  ar: { headerSubtitle: "القواعد · الترجمة · النبرة", grammar: "القواعد", translate: "ترجم", toneLabel: "النبرة:", formal: "رسمي", friendly: "ودود", professional: "احترافي", languagePlaceholder: "اللغة", spaceKey: "مسافة", processing: "الذكاء الاصطناعي يعالج..." },
  he: { headerSubtitle: "דקדוק · תרגום · טון", grammar: "דקדוק", translate: "תרגם", toneLabel: "טון:", formal: "רשמי", friendly: "ידידותי", professional: "מקצועי", languagePlaceholder: "שפה", spaceKey: "רווח", processing: "ה-AI מעבד..." },
  hi: { headerSubtitle: "व्याकरण · अनुवाद · स्वर", grammar: "व्याकरण", translate: "अनुवाद", toneLabel: "स्वर:", formal: "औपचारिक", friendly: "मैत्रीपूर्ण", professional: "पेशेवर", languagePlaceholder: "भाषा", spaceKey: "स्पेस", processing: "AI संसाधित..." },
  vi: { headerSubtitle: "Ngữ pháp · Dịch · Giọng điệu", grammar: "Ngữ pháp", translate: "Dịch", toneLabel: "Giọng:", formal: "Trang trọng", friendly: "Thân thiện", professional: "Chuyên nghiệp", languagePlaceholder: "Ngôn ngữ", spaceKey: "khoảng trắng", processing: "AI đang xử lý..." },
  th: { headerSubtitle: "ไวยากรณ์ · แปล · โทน", grammar: "ไวยากรณ์", translate: "แปล", toneLabel: "โทน:", formal: "ทางการ", friendly: "เป็นกันเอง", professional: "มืออาชีพ", languagePlaceholder: "ภาษา", spaceKey: "เว้นวรรค", processing: "AI กำลังประมวลผล..." },
  id: { headerSubtitle: "Tata Bahasa · Terjemahan · Nada", grammar: "Tata Bahasa", translate: "Terjemahkan", toneLabel: "Nada:", formal: "Formal", friendly: "Ramah", professional: "Profesional", languagePlaceholder: "Bahasa", spaceKey: "spasi", processing: "AI memproses..." },
  bg: { headerSubtitle: "Граматика · Превод · Тон", grammar: "Граматика", translate: "Превод", toneLabel: "Тон:", formal: "Официален", friendly: "Приятелски", professional: "Професионален", languagePlaceholder: "Език", spaceKey: "интервал", processing: "ИИ обработва..." },
};

const STORAGE_KEY = "smarttype.uiLocale";

export const SUPPORTED_UI_LOCALES: { code: string; label: string }[] = [
  { code: "auto", label: "Auto" },
  { code: "en", label: "English" },
  { code: "cs", label: "Čeština" },
  { code: "sk", label: "Slovenčina" },
  { code: "de", label: "Deutsch" },
  { code: "fr", label: "Français" },
  { code: "es", label: "Español" },
  { code: "it", label: "Italiano" },
  { code: "pt", label: "Português" },
  { code: "pl", label: "Polski" },
  { code: "nl", label: "Nederlands" },
  { code: "sv", label: "Svenska" },
  { code: "da", label: "Dansk" },
  { code: "fi", label: "Suomi" },
  { code: "no", label: "Norsk" },
  { code: "ru", label: "Русский" },
  { code: "uk", label: "Українська" },
  { code: "tr", label: "Türkçe" },
  { code: "hu", label: "Magyar" },
  { code: "ro", label: "Română" },
  { code: "el", label: "Ελληνικά" },
  { code: "ja", label: "日本語" },
  { code: "ko", label: "한국어" },
  { code: "zh", label: "中文" },
  { code: "ar", label: "العربية" },
  { code: "he", label: "עברית" },
  { code: "hi", label: "हिन्दी" },
  { code: "vi", label: "Tiếng Việt" },
  { code: "th", label: "ไทย" },
  { code: "id", label: "Bahasa Indonesia" },
  { code: "bg", label: "Български" },
];

function detectLocale(): string {
  if (typeof navigator === "undefined") return "en";
  const raw = (navigator.language || "en").toLowerCase();
  const base = raw.split("-")[0] ?? "en";
  return DICT[base] ? base : "en";
}

export function getStoredUILocale(): string {
  if (typeof localStorage === "undefined") return "auto";
  return localStorage.getItem(STORAGE_KEY) || "auto";
}

export function setStoredUILocale(code: string) {
  if (typeof localStorage === "undefined") return;
  localStorage.setItem(STORAGE_KEY, code);
  window.dispatchEvent(new Event("ui-locale-change"));
}

export function getStrings(locale?: string): UIStrings {
  const key = locale ?? detectLocale();
  return { ...EN, ...(DICT[key] ?? {}) };
}

import { useSyncExternalStore } from "react";

export function useI18n(): UIStrings {
  const stored = useSyncExternalStore(
    (cb) => {
      window.addEventListener("ui-locale-change", cb);
      window.addEventListener("storage", cb);
      return () => {
        window.removeEventListener("ui-locale-change", cb);
        window.removeEventListener("storage", cb);
      };
    },
    () => getStoredUILocale(),
    () => "auto"
  );
  const locale = stored === "auto" ? detectLocale() : stored;
  return getStrings(locale);
}

