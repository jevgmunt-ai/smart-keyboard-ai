import { useEffect, useRef, useState } from "react";
import { useNavigate } from "@/lib/router-compat";
import { supabase } from "@/integrations/supabase/client";
import { Loader2 } from "lucide-react";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<"loading" | "in" | "out">("loading");
  const navigate = useNavigate();

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setStatus(session ? "in" : "out");
    });
    supabase.auth.getSession().then(({ data }) => {
      setStatus(data.session ? "in" : "out");
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  // Redirect once from an effect: a <Navigate> element re-fires on every re-render the
  // navigation itself causes, which loops under the TanStack router. The target is read
  // from the address bar at that moment, so the pending navigation cannot change it.
  const redirected = useRef(false);
  useEffect(() => {
    if (status !== "out" || redirected.current) return;
    redirected.current = true;
    const next = window.location.pathname + window.location.search;
    navigate(`/auth?next=${encodeURIComponent(next)}`, { replace: true });
  }, [status, navigate]);

  if (status !== "in") {
    return (
      <main className="min-h-[100dvh] flex items-center justify-center">
        <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
      </main>
    );
  }
  return <>{children}</>;
}
