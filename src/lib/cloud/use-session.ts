"use client";

import type { Session } from "@supabase/supabase-js";
import { useEffect, useState } from "react";

import { supabase } from "@/integrations/supabase/client";

/** Session source of truth; the listener is registered before the initial restore. */
export function useSession() {
  const [session, setSession] = useState<Session | null | undefined>(undefined);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    supabase.auth
      .getSession()
      .then(({ data: current }) => setSession((previous) => (previous === undefined ? current.session : previous)))
      .catch(() => setSession(null));
    return () => data.subscription.unsubscribe();
  }, []);

  return session;
}
