

# AI Klávesnice Prototyp — Capacitor Native App

## Co postavíme
Interaktivní prototyp AI klávesnice jako nativní mobilní aplikaci (Capacitor). Aplikace bude simulovat klávesnici s AI funkcemi: gramatická kontrola, překlad a změna tónu textu.

## Hlavní funkce
1. **Textový editor** — oblast pro psaní textu
2. **Simulovaná klávesnice** — vizuální klávesnice s QWERTY rozložením
3. **AI gramatická kontrola** — tlačítko pro opravu chyb v textu
4. **AI překlad** — překlad textu do vybraného jazyka (50+ jazyků)
5. **Změna tónu** — přepínání mezi formálním/přátelským/profesionálním stylem
6. **Jazykový selektor** — výběr cílového jazyka pro překlad

## Technická architektura

```text
┌─────────────────────────────┐
│   React UI (Capacitor)      │
│  ┌───────────────────────┐  │
│  │  Text Editor Area     │  │
│  ├───────────────────────┤  │
│  │  AI Toolbar           │  │
│  │  [Grammar][Translate] │  │
│  │  [Tone: Formal/...]   │  │
│  ├───────────────────────┤  │
│  │  Virtual Keyboard     │  │
│  └───────────────────────┘  │
└──────────┬──────────────────┘
           │ Supabase Edge Function
           ▼
    Lovable AI Gateway
    (Gemini 3 Flash)
```

## Kroky implementace

### 1. Nastavit Lovable Cloud + AI Gateway
- Aktivovat Lovable Cloud pro edge functions
- Vytvořit edge function `ai-keyboard` pro gramatiku, překlad a tón

### 2. Vytvořit UI komponenty
- `KeyboardLayout` — vizuální QWERTY klávesnice (mobilní vzhled)
- `TextEditor` — vstupní oblast s zobrazením oprav
- `AIToolbar` — tlačítka pro AI funkce + jazykový selektor
- `LanguageSelector` — dropdown se seznamem jazyků

### 3. Edge function pro AI
- Jeden endpoint s parametrem `action` (grammar/translate/tone)
- Použije Lovable AI Gateway (Gemini 3 Flash)
- Vrací opravený/přeložený/přestylovaný text

### 4. Nastavit Capacitor
- Instalace `@capacitor/core`, `@capacitor/cli`, `@capacitor/ios`, `@capacitor/android`
- `npx cap init` s appId `app.lovable.f0c0ba7cfd584cd09a474d8fc399496a`
- Konfigurace server URL pro hot-reload z sandboxu

### 5. Mobilní optimalizace
- Plně responzivní design optimalizovaný pro mobily
- Touch-friendly klávesnice s haptic feedback stylem
- Safe area insets pro notch/home indicator

## Po implementaci — kroky pro vás
1. Export projektu na GitHub (tlačítko "Export to Github")
2. `git pull` + `npm install`
3. `npx cap add ios` a/nebo `npx cap add android`
4. `npx cap update ios/android`
5. `npm run build && npx cap sync`
6. `npx cap run ios` (Mac + Xcode) nebo `npx cap run android` (Android Studio)

Více info: [Lovable Capacitor blog post](https://lovable.dev/blog)

