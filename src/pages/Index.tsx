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
      {/* Header */}
      <header className="flex items-center gap-2.5 px-4 py-3 border-b border-border bg-card">
        <img
          src={logo}
          alt="AI SmartType logo"
          width={32}
          height={32}
          className="h-8 w-8 rounded-lg object-contain"
        />
        <div className="flex-1">
          <h1 className="text-sm font-semibold tracking-tight">
            SmartType AI Keyboard
          </h1>
          <p className="text-[10px] text-muted-foreground">{t.headerSubtitle}</p>
        </div>
        <Select value={getStoredUILocale()} onValueChange={(v) => setStoredUILocale(v)}>
          <SelectTrigger aria-label="UI language" className="w-[120px] h-8 text-xs bg-card border-border">
            <Globe className="h-3.5 w-3.5 mr-1" />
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
