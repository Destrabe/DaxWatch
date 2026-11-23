"use client";

import Link from "next/link";
import { useAuth } from "../../context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import BrandLogo from "@/components/BrandLogo";
import SocialAuthButton from "@/components/SocialAuthButton";
import { useSocialProviders } from "@/hooks/useSocialProviders";

export default function RegisterPage() {
  const { user, loading } = useAuth();
  const { providers, error } = useSocialProviders({ includeMail: true });
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.push("/dashboard");
    }
  }, [user, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#121212] text-white">
        Cargando...
      </div>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#121212] text-white p-4">
      <div className="bg-[#1E1E1E] p-8 rounded-xl shadow-2xl w-full max-w-md text-center border border-gray-800">
        <div className="flex justify-center mb-6">
          <BrandLogo size="lg" />
        </div>

        <p className="text-gray-400 mb-6 text-sm">
          Crea una cuenta para sincronizar y ver videos con tus amigos
        </p>

        {error && (
          <div className="mb-6 p-3 bg-red-500/10 border border-red-500/50 rounded-lg text-red-500 text-sm font-medium transition-all">
            {error}
          </div>
        )}

        <div className="flex flex-col gap-3 w-full max-w-sm mx-auto mt-2">
          {providers.map((option) => (
            <SocialAuthButton
              key={option.id}
              variant="full"
              provider={option.provider}
              icon={option.icon}
              onClick={option.onClick}
            />
          ))}
        </div>

        <div className="mt-8 flex justify-center items-center gap-1 text-sm text-gray-400">
          <span>¿Ya tienes una cuenta?</span>
          <Link
            href="/login"
            className="text-white hover:underline font-semibold transition-all"
          >
            Inicia Sesión
          </Link>
        </div>
      </div>
    </main>
  );
}
