import { useMemo } from "react";
import { useAuth } from "@/context/AuthContext";
import { useAuthAction } from "./useAuthAction";

export function useSocialProviders({ includeMail = false } = {}) {
  const { loginWithGoogle, loginWithGithub, loginWithTwitter } = useAuth();
  const { error, setError, isProcessing, executeAuth } = useAuthAction();

  const providers = useMemo(() => {
    const list = [
      {
        id: "google",
        provider: "Google",
        icon: "icon-google",
        onClick: () => executeAuth(loginWithGoogle, "Google"),
      },
      {
        id: "github",
        provider: "GitHub",
        icon: "icon-github",
        onClick: () => executeAuth(loginWithGithub, "GitHub"),
      },
      {
        id: "twitter",
        provider: "Twitter",
        icon: "icon-twitter",
        onClick: () => executeAuth(loginWithTwitter, "Twitter"),
      },
    ];

    if (includeMail) {
      return [{ id: "mail", provider: "Correo", icon: "icon-mail" }, ...list];
    }

    return list;
  }, [
    loginWithGoogle,
    loginWithGithub,
    loginWithTwitter,
    executeAuth,
    includeMail,
  ]);

  return { providers, error, setError, isProcessing, executeAuth };
}
