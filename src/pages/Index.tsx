import TextEditor from "@/components/TextEditor";
import AIToolbar from "@/components/AIToolbar";
import KeyboardLayout from "@/components/KeyboardLayout";
import { useAIKeyboard } from "@/hooks/useAIKeyboard";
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

  return (
    <div className="flex flex-col h-[100dvh] bg-background safe-area-top">
      {/* Header */}
      <header className="flex items-center justify-between gap-3 px-4 py-3 border-b border-border bg-card">
        <img
          src={logo}
          alt="AI SmartType logo"
          width={200}
          height={64}
          className="h-9 w-auto object-contain"
        />
        <p className="text-[10px] text-muted-foreground text-right">Gramatika · Překlad · Tón</p>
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
