import TextEditor from "@/components/TextEditor";
import AIToolbar from "@/components/AIToolbar";
import KeyboardLayout from "@/components/KeyboardLayout";
import { useAIKeyboard } from "@/hooks/useAIKeyboard";
import { useI18n, SUPPORTED_UI_LOCALES, getStoredUILocale, setStoredUILocale } from "@/lib/i18n";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LogOut, Globe } from "lucide-react";
import logo from "@/assets/logo.png";


const Index = () => {
  const {
    text,
    setText,
    correctedText,
    isLoading,
    loadingAction,
    selectedLanguage,
    setSelectedLanguage,
    selectedTone,
    setSelectedTone,
    handleKeyPress,
    handleAIAction,
  } = useAIKeyboard();
  const t = useI18n();

  return (
    <div className="flex flex-col h-[100dvh] bg-background safe-area-top">
      {/* Header — cyber-minimal */}
      <header className="flex items-center gap-3 px-4 py-3 bg-accent/10 backdrop-blur-xl border-b border-border">
        <div
          className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center rotate-3 shrink-0"
          style={{ boxShadow: "4px 4px 0 hsl(var(--secondary))" }}
        >
          <span className="text-primary-foreground font-extrabold text-xl leading-none">S</span>
        </div>
        <h1 className="flex-1 text-[11px] font-extrabold tracking-tight leading-tight uppercase text-foreground">
          SmartType<br />
          <span className="text-primary">AI Keyboard</span>
        </h1>
        <Select value={getStoredUILocale()} onValueChange={(v) => setStoredUILocale(v)}>
          <SelectTrigger
            aria-label="UI language"
            className="w-auto min-w-[74px] h-7 px-3 gap-1 rounded-full text-[10px] font-bold uppercase bg-secondary/20 border border-secondary/40 text-secondary hover:bg-secondary/30"
          >
            <Globe className="h-3 w-3" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="max-h-[300px]">
            {SUPPORTED_UI_LOCALES.map((l) => (
              <SelectItem key={l.code} value={l.code} className="text-xs">
                {l.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Sign out"
          className="h-8 w-8 rounded-full text-muted-foreground hover:bg-white/10 hover:text-foreground"
          onClick={() => supabase.auth.signOut()}
        >
          <LogOut className="h-4 w-4" />
        </Button>
      </header>

      <main className="flex-1 flex flex-col min-h-0">
        {/* Text editor area */}
        <TextEditor
          text={text}
          onChange={setText}
          correctedText={correctedText}
          isProcessing={isLoading}
        />

        {/* AI Toolbar */}
        <AIToolbar
          onAction={handleAIAction}
          isLoading={isLoading}
          loadingAction={loadingAction}
          selectedLanguage={selectedLanguage}
          onLanguageChange={setSelectedLanguage}
          selectedTone={selectedTone}
          onToneChange={setSelectedTone}
        />

        {/* Virtual Keyboard */}
        <KeyboardLayout onKeyPress={handleKeyPress} />
      </main>
    </div>
  );
};

export default Index;
