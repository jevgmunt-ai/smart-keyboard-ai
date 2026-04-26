# Bezpečnostní politika — AI Klávesnice

Tento dokument popisuje, jak nahlásit bezpečnostní zranitelnosti v prototypu AI klávesnice (Capacitor + Lovable Cloud).

## Rozsah (Scope)

Bezpečnostní hlášení přijímáme pro tyto části projektu:

- **Mobilní aplikace** (Capacitor build pro iOS / Android)
- **Webové rozhraní** (React + Vite frontend)
- **Edge Functions** (`supabase/functions/ai-keyboard`) — gramatika, překlad, změna tónu
- **Konfigurace backendu** (Lovable Cloud / Supabase — RLS politiky, autentizace, secrets)

Mimo rozsah:
- Zranitelnosti v upstream knihovnách třetích stran (nahlaste je přímo daným projektům)
- Útoky vyžadující fyzický přístup k odemčenému zařízení uživatele
- Sociální inženýrství proti vývojářům nebo uživatelům

## Jak nahlásit zranitelnost

Pokud najdete bezpečnostní problém, **prosím nezveřejňujte ho** ve veřejných GitHub issues. Místo toho:

1. Kontaktujte správce projektu soukromě (e-mail v `package.json` nebo přes GitHub Security Advisory).
2. Uveďte:
   - Popis zranitelnosti a jejího dopadu
   - Kroky pro reprodukci (proof-of-concept, pokud možno)
   - Postižené komponenty (frontend / edge function / konfigurace)
   - Návrh opravy, máte-li ho

## Co můžete očekávat

- **Potvrzení přijetí:** do 72 hodin
- **První posouzení:** do 7 dnů
- **Oprava nebo plán řešení:** dle závažnosti (kritické do 14 dnů)
- **Veřejné oznámení:** po vydání opravy, s vaším svolením vás zmíníme jako reportéra

## Citlivé oblasti

Zvláštní pozornost věnujte:

- **`LOVABLE_API_KEY`** — nikdy nesmí opustit edge function (server-side only)
- **CORS** v edge functions — aktuálně otevřené (`*`) pro prototyp
- **Rate limiting** AI gateway volání — chrání před zneužitím kvót
- **Vstupní validace** textu předávaného do AI modelů

## Podporované verze

Toto je aktivně vyvíjený prototyp — bezpečnostní opravy aplikujeme pouze na nejnovější `main` větev.

| Verze    | Podporováno        |
| -------- | ------------------ |
| `main`   | :white_check_mark: |
| starší   | :x:                |
