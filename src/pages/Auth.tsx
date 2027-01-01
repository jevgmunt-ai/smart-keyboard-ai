import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "@/lib/router-compat";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import logo from "@/assets/logo.png";

function safeNext(raw: string | null): string {
  if (!raw) return "/";
  try {
    // must be same-origin relative path
    if (raw.startsWith("/") && !raw.startsWith("//")) return raw;
  } catch {}
  return "/";
}

export default function Auth() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const next = safeNext(params.get("next"));

  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  // Leave once: this page stays mounted while the navigation it started is pending, and by
  // then the address no longer carries `next`, so a second run would send the visitor to "/".
  const redirected = useRef(false);
  useEffect(() => {
    const leave = () => {
      if (redirected.current) return;
      redirected.current = true;
      navigate(next, { replace: true });
    };
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      if (session) leave();
    });
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) leave();
    });
    return () => sub.subscription.unsubscribe();
  }, [navigate, next]);

  async function handleEmail(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth?next=${encodeURIComponent(next)}`,
          },
        });
        if (error) throw error;
        toast({ title: "Zkontrolujte e-mail", description: "Potvrďte účet z odkazu v e-mailu." });
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
    } catch (err: any) {
      toast({ title: "Chyba", description: err?.message ?? "Neznámá chyba", variant: "destructive" });
    } finally {
      setBusy(false);
    }
  }

  async function handleGoogle() {
    setBusy(true);
    try {
      const result = await lovable.auth.signInWithOAuth("google", {
        redirect_uri: `${window.location.origin}/auth?next=${encodeURIComponent(next)}`,
      });
      if (result.error) throw result.error;
    } catch (err: any) {
      toast({ title: "Chyba", description: err?.message ?? "Neznámá chyba", variant: "destructive" });
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="min-h-[100dvh] flex items-center justify-center px-4 bg-background">
      <div className="w-full max-w-sm space-y-6">
        <div className="flex flex-col items-center gap-2">
          <img src={logo} alt="Logo SmartType AI Keyboard" width={48} height={48} className="h-12 w-12 rounded-lg" />
          <h1 className="text-lg font-semibold">SmartType AI Keyboard</h1>
          <p className="text-xs text-muted-foreground">
            {mode === "signin" ? "Přihlaste se pro pokračování" : "Vytvořte si účet"}
          </p>
        </div>

        <Button variant="outline" className="w-full" onClick={handleGoogle} disabled={busy}>
          {busy ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
          Pokračovat s Google
        </Button>

        <div className="relative">
          <div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">nebo</span>
          </div>
        </div>

        <form onSubmit={handleEmail} className="space-y-3">
          <div className="space-y-1">
            <Label htmlFor="email">E-mail</Label>
            <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="space-y-1">
            <Label htmlFor="password">Heslo</Label>
            <Input id="password" type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <Button type="submit" className="w-full" disabled={busy}>
            {busy ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
            {mode === "signin" ? "Přihlásit se" : "Vytvořit účet"}
          </Button>
        </form>

        <button
          type="button"
          className="w-full text-xs text-muted-foreground hover:text-foreground"
          onClick={() => setMode((m) => (m === "signin" ? "signup" : "signin"))}
        >
          {mode === "signin" ? "Nemáte účet? Registrujte se" : "Už máte účet? Přihlaste se"}
        </button>
      </div>
    </main>
  );
}
