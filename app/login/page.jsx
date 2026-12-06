"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useSocialProviders } from "@/hooks/useSocialProviders";
import BrandLogo from "@/components/BrandLogo";
import FormErrorAlert from "@/components/FormErrorAlert";

export default function LoginPage() {
  const { user, loading, loginWithEmail, resetPassword } = useAuth();
  const { providers, error, setError, isProcessing, executeAuth } =
    useSocialProviders({ includeMail: false });
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [forgotMode, setForgotMode] = useState(false);
  const [resetSent, setResetSent] = useState(false);

  useEffect(() => {
    if (!loading && user) router.push("/dashboard");
  }, [user, loading, router]);

  if (loading || user) {
    return <main className="min-h-dvh bg-bg" />;
  }

  const clearError = () => {
    if (error) setError("");
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (isProcessing) return;

    if (!/.+@.+\..+/.test(email)) {
      return setError("Ingresa un correo electrónico válido.");
    }
    if (password.length < 6) {
      return setError("La contraseña debe tener al menos 6 caracteres.");
    }
    await executeAuth(
      () => loginWithEmail(email.trim(), password),
      "tu cuenta",
    );
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (isProcessing) return;

    if (!/.+@.+\..+/.test(email)) {
      return setError("Ingresa un correo electrónico válido.");
    }
    const ok = await executeAuth(
      () => resetPassword(email.trim()),
      "recuperación de contraseña",
    );
    if (ok) setResetSent(true);
  };

  const enterForgotMode = () => {
    setForgotMode(true);
    setResetSent(false);
    setError("");
  };

  const exitForgotMode = () => {
    setForgotMode(false);
    setResetSent(false);
    setError("");
  };

  return (
    <main className="min-h-dvh flex items-center justify-center p-4 bg-bg bg-[radial-gradient(800px_460px_at_50%_-8%,rgba(124,92,255,0.32),transparent)] text-ink">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-5">
          <Link
            href="/"
            aria-label="Ir al inicio"
            className="hover:opacity-85 transition"
          >
            <BrandLogo size="sm" />
          </Link>
        </div>

        <div className="rounded-2xl bg-s1 border border-line p-6 shadow-2xl">
          {forgotMode ? (
            <div>
              <button
                type="button"
                disabled={isProcessing}
                onClick={exitForgotMode}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-mute hover:text-ink transition mb-4 disabled:opacity-50 cursor-pointer"
              >
                <svg className="w-4 h-4">
                  <use href="/sprite.svg#icon-back" />
                </svg>
                Volver a Iniciar sesión
              </button>

              <h1 className="text-xl font-extrabold tracking-tight">
                Recuperar contraseña
              </h1>
              <p className="text-sm text-mute mt-0.5 mb-5">
                Ingresa tu correo y te enviaremos un enlace para restablecerla.
              </p>

              {resetSent ? (
                <div className="rounded-xl border border-mint/30 bg-mint/10 p-3.5 text-sm">
                  <p className="font-bold text-mint">
                    ¡Listo! Revisa tu bandeja de entrada
                  </p>
                  <p className="text-xs text-mute mt-1">
                    Enviamos el enlace a{" "}
                    <span className="text-ink font-medium">{email}</span>. Si no
                    lo ves, revisa tu carpeta de spam.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleResetPassword}
                  noValidate
                  className="space-y-4"
                >
                  <FormErrorAlert message={error} />

                  <div>
                    <label
                      htmlFor="reset-email"
                      className="text-xs font-semibold text-mute"
                    >
                      Correo electrónico
                    </label>
                    <input
                      id="reset-email"
                      type="email"
                      autoFocus
                      disabled={isProcessing}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        clearError();
                      }}
                      placeholder="tu@correo.com"
                      className="w-full mt-1.5 rounded-xl bg-s2 border border-line px-3.5 py-2.5 text-sm text-ink outline-none focus:border-acc placeholder:text-mute disabled:opacity-60 transition"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white bg-acc hover:bg-[#8f73ff] shadow-lg shadow-acc/30 transition active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {isProcessing ? "Enviando..." : "Enviar enlace"}
                  </button>
                </form>
              )}
            </div>
          ) : (
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-mute hover:text-ink transition mb-4"
              >
                <svg className="w-4 h-4">
                  <use href="/sprite.svg#icon-back" />
                </svg>
                Volver al inicio
              </Link>

              <h1 className="text-xl font-extrabold tracking-tight">
                Inicia sesión
              </h1>
              <p className="text-sm text-mute mt-0.5 mb-5">
                Bienvenido de vuelta a DaxWatch.
              </p>

              <form onSubmit={handleLogin} noValidate className="space-y-3.5">
                <FormErrorAlert message={error} />

                <div>
                  <label
                    htmlFor="login-email"
                    className="text-xs font-semibold text-mute"
                  >
                    Correo electrónico
                  </label>
                  <input
                    id="login-email"
                    type="email"
                    disabled={isProcessing}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      clearError();
                    }}
                    placeholder="tu@correo.com"
                    className="w-full mt-1 rounded-xl bg-s2 border border-line px-3.5 py-2 text-sm text-ink outline-none focus:border-acc placeholder:text-mute disabled:opacity-60 transition"
                  />
                </div>

                <div>
                  <label
                    htmlFor="login-password"
                    className="text-xs font-semibold text-mute"
                  >
                    Contraseña
                  </label>
                  <input
                    id="login-password"
                    type="password"
                    disabled={isProcessing}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      clearError();
                    }}
                    placeholder="Mínimo 6 caracteres"
                    className="w-full mt-1 rounded-xl bg-s2 border border-line px-3.5 py-2 text-sm text-ink outline-none focus:border-acc placeholder:text-mute disabled:opacity-60 transition"
                  />
                  <div className="flex justify-end mt-1.5">
                    <button
                      type="button"
                      disabled={isProcessing}
                      onClick={enterForgotMode}
                      className="text-xs font-semibold text-acc2 hover:underline disabled:opacity-50 cursor-pointer"
                    >
                      ¿Olvidaste tu contraseña?
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full mt-1 inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-bold text-white bg-acc hover:bg-[#8f73ff] shadow-lg shadow-acc/30 transition active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isProcessing ? "Verificando..." : "Iniciar sesión"}
                </button>
              </form>

              <div className="flex items-center gap-3 my-4 text-xs text-mute">
                <span className="flex-1 h-px bg-line" />
                O continúa con
                <span className="flex-1 h-px bg-line" />
              </div>

              <div className="grid grid-cols-3 gap-3">
                {providers.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    disabled={isProcessing}
                    onClick={option.onClick}
                    aria-label={`Continuar con ${option.provider}`}
                    title={option.provider}
                    className="inline-flex items-center justify-center rounded-xl py-2.5 bg-s2 border border-line text-ink hover:border-acc/60 transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <svg className="w-5 h-5">
                      <use href={`/sprite.svg#${option.icon}`} />
                    </svg>
                  </button>
                ))}
              </div>

              <p className="text-sm text-mute text-center mt-5">
                ¿No tienes cuenta?{" "}
                <Link
                  href="/register"
                  className="text-acc2 font-semibold hover:underline"
                >
                  Regístrate
                </Link>
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
