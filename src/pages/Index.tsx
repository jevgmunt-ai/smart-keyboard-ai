import { Keyboard } from "lucide-react";
import TextEditor from "@/components/TextEditor";
import AIToolbar from "@/components/AIToolbar";
import KeyboardLayout from "@/components/KeyboardLayout";
import { useAIKeyboard } from "@/hooks/useAIKeyboard";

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

  return (
    <div className="flex flex-col h-[100dvh] bg-background safe-area-top">
      {/* Header */}
      <header className="flex items-center gap-2.5 px-4 py-3 border-b border-border bg-card">
        <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
          <Keyboard className="h-4 w-4 text-primary" />
        </div>
        <div>
          <h1 className="text-sm font-semibold tracking-tight">AI Klávesnice</h1>
          <p className="text-[10px] text-muted-foreground">Gramatika · Překlad · Tón</p>
        </div>
      </header>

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
    </div>
  );
};

export default Index;
