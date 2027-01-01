import { useEffect, useState } from "react";
import { useSearchParams } from "@/lib/router-compat";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

// Minimal typed wrapper for the beta supabase.auth.oauth namespace.
type OAuthNs = {
  getAuthorizationDetails: (id: string) => Promise<{ data: any; error: any }>;
  approveAuthorization: (id: string) => Promise<{ data: any; error: any }>;
  denyAuthorization: (id: string) => Promise<{ data: any; error: any }>;
};
const oauth = (supabase.auth as unknown as { oauth: OAuthNs }).oauth;

export default function OAuthConsent() {
  const [params] = useSearchParams();
  const authorizationId = params.get("authorization_id") ?? "";
  const [details, setDetails] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      if (!authorizationId) return setError("Chybí authorization_id");
      const { data: sess } = await supabase.auth.getSession();
      if (!sess.session) {
        const next = window.location.pathname + window.location.search;
        window.location.href = "/auth?next=" + encodeURIComponent(next);
        return;
      }
      const { data, error } = await oauth.getAuthorizationDetails(authorizationId);
      if (!active) return;
      if (error) return setError(error.message);
      const immediate = data?.redirect_url ?? data?.redirect_to;
      if (immediate && !data?.client) {
        window.location.href = immediate;
        return;
      }
      setDetails(data);
    })();
    return () => {
      active = false;
    };
  }, [authorizationId]);

  async function decide(approve: boolean) {
    setBusy(true);
    const { data, error } = approve
      ? await oauth.approveAuthorization(authorizationId)
      : await oauth.denyAuthorization(authorizationId);
    if (error) {
      setBusy(false);
      return setError(error.message);
    }
    const target = data?.redirect_url ?? data?.redirect_to;
    if (!target) {
      setBusy(false);
      return setError("Autorizační server nevrátil redirect URL.");
    }
    window.location.href = target;
  }

  if (error)
    return (
      <main className="min-h-[100dvh] flex items-center justify-center px-4">
        <div className="max-w-sm text-sm text-destructive">{error}</div>
      </main>
    );
  if (!details)
    return (
      <main className="min-h-[100dvh] flex items-center justify-center">
        <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
      </main>
    );

  const clientName = details.client?.name ?? "aplikaci";

  return (
    <main className="min-h-[100dvh] flex items-center justify-center px-4 bg-background">
      <div className="w-full max-w-sm space-y-5">
        <div className="space-y-1">
          <h1 className="text-lg font-semibold">Připojit {clientName} k účtu</h1>
          <p className="text-sm text-muted-foreground">
            {clientName} bude moci volat nástroje SmartType jako vy.
          </p>
        </div>
        <div className="rounded-lg border p-3 text-xs text-muted-foreground space-y-1">
          <div>Sdílet základní profil a e-mail</div>
          <div>Volat povolené AI nástroje této aplikace</div>
        </div>
        <p className="text-xs text-muted-foreground">
          Toto neobchází zabezpečení a zásady této aplikace.
        </p>
        <div className="flex gap-2">
          <Button variant="outline" className="flex-1" onClick={() => decide(false)} disabled={busy}>
            Zamítnout
          </Button>
          <Button className="flex-1" onClick={() => decide(true)} disabled={busy}>
            {busy ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
            Povolit
          </Button>
        </div>
      </div>
    </main>
  );
}
