"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import LandingHeader from "@/components/LandingHeader";
import LandingFooter from "@/components/LandingFooter";

const AVATAR_GRADIENTS = [
  "bg-gradient-to-br from-[#4c1d95] to-[#be185d]",
  "bg-gradient-to-br from-[#0e7490] to-[#4338ca]",
  "bg-gradient-to-br from-[#065f46] to-[#0e7490]",
  "bg-gradient-to-br from-[#9a3412] to-[#be123c]",
  "bg-gradient-to-br from-[#1e3a8a] to-[#6d28d9]",
  "bg-gradient-to-br from-[#854d0e] to-[#be185d]",
];

const STEPS = [
  {
    n: "1",
    title: "Crea una sala",
    desc: "Privada con enlace o pública para todos.",
  },
  {
    n: "2",
    title: "Invita a tus amigos",
    desc: "Comparte el enlace y entran con un clic.",
  },
  {
    n: "3",
    title: "Miren juntos",
    desc: "Un solo navegador, mouse y chat en vivo.",
  },
];

const LATENCY_BARS = [
  "h-[30%]",
  "h-[52%]",
  "h-[38%]",
  "h-[64%]",
  "h-[44%]",
  "h-[78%]",
  "h-[50%]",
  "h-[36%]",
  "h-[60%]",
  "h-[42%]",
  "h-[28%]",
  "h-[46%]",
];

function Avatar({ name, size = "sm", dotClass }) {
  const hash = [...name].reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const bgClass = AVATAR_GRADIENTS[hash % AVATAR_GRADIENTS.length];
  const sizeClass = size === "md" ? "w-7 h-7 text-xs" : "w-6 h-6 text-[10px]";

  return (
    <span className="relative inline-flex shrink-0">
      <span
        className={`rounded-full grid place-items-center font-bold text-white ${sizeClass} ${bgClass}`}
      >
        {name[0].toUpperCase()}
      </span>
      {dotClass && (
        <span
          className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-s1 ${dotClass}`}
        />
      )}
    </span>
  );
}

function BentoCard({ className = "", children }) {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-s1/70 ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(280px_circle_at_var(--x,50%)_var(--y,50%),rgba(124,92,255,0.22),transparent_70%)]" />
      {children}
    </div>
  );
}

function RoamingCursor({ name }) {
  return (
    <div className="absolute z-10 animate-roam pointer-events-none select-none">
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        className="fill-mint stroke-bg"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m4 4 7.07 17 2.51-7.39L21 11.07z" />
      </svg>
      <span className="ml-3.5 -mt-1 inline-block rounded-md px-2 py-0.5 text-[11px] font-bold text-bg bg-mint">
        {name}
      </span>
    </div>
  );
}

function GlowCTA({ href, loading }) {
  return (
    <div className="relative inline-block group">
      <div className="absolute -inset-1 rounded-2xl bg-linear-to-r from-acc to-mint opacity-50 blur-lg group-hover:opacity-90 transition duration-300" />
      <Link
        href={href}
        className="relative inline-flex items-center justify-center gap-2 rounded-xl px-8 py-3.5 text-base font-bold text-white bg-acc hover:bg-[#8f73ff] shadow-lg shadow-acc/30 transition group-hover:-translate-y-0.5 active:scale-95"
      >
        <span>{loading ? "Cargando..." : "Empieza ahora"}</span>
        {!loading && (
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        )}
      </Link>
    </div>
  );
}

export default function LandingPage() {
  const { user, loading } = useAuth();
  const targetRoute = user ? "/dashboard" : "/login";

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#07070c] text-ink selection:bg-acc/40">
      <div className="absolute inset-x-0 top-0 h-190 pointer-events-none bg-[linear-gradient(rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.055)_1px,transparent_1px)] bg-size-[56px_56px] mask-[radial-gradient(ellipse_70%_62%_at_50%_0%,#000_25%,transparent_75%)]" />
      <div className="absolute left-1/2 -translate-x-1/2 -top-28 w-175 max-w-full h-95 rounded-full bg-acc/30 blur-[110px] pointer-events-none" />
      <div className="absolute left-[62%] top-56 w-90 h-65 rounded-full bg-mint/10 blur-[110px] pointer-events-none" />

      <LandingHeader />

      <section className="relative max-w-6xl mx-auto px-6 pt-36 sm:pt-44 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-mute">
          <span className="w-1.5 h-1.5 rounded-full bg-mint animate-pulse" />
          Navegador compartido en tiempo real
        </span>

        <h1 className="mt-6 text-5xl sm:text-7xl font-extrabold tracking-tighter leading-[1.02] text-ink">
          Mira todo,
          <br />
          <span className="bg-linear-to-r from-[#c4b5fd] via-acc to-mint bg-clip-text text-transparent">
            juntos y en vivo
          </span>
        </h1>

        <p className="mt-5 max-w-2xl mx-auto text-mute text-base sm:text-lg">
          Un navegador en la nube para todos. Crea una sala, invita a tus amigos
          y vean videos, películas o cualquier sitio, con mouse y teclado en
          tiempo real.
        </p>

        <div className="mt-9">
          <GlowCTA href={targetRoute} loading={loading} />
        </div>

        <div className="relative mt-16 mx-auto max-w-5xl text-left">
          <div className="absolute -inset-x-6 -inset-y-4 rounded-4xl bg-linear-to-b from-acc/30 to-mint/10 blur-3xl opacity-60 pointer-events-none" />

          <div className="relative rounded-2xl border border-white/10 bg-s1 p-1.5 shadow-2xl shadow-black/60">
            <div className="rounded-xl overflow-hidden bg-bg border border-white/5">
              <div className="flex items-center gap-2 px-3 py-2.5 border-b border-white/5 bg-s1">
                <div className="hidden sm:flex gap-1.5 pr-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ffc857]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-mint" />
                </div>

                <div className="flex gap-1 text-mute">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m12 19-7-7 7-7" />
                    <path d="M19 12H5" />
                  </svg>
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
                    <path d="M21 3v5h-5" />
                  </svg>
                </div>

                <div className="flex-1 min-w-0 flex items-center gap-2 rounded-full bg-s2 px-3 py-1 text-xs text-mute">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-mint shrink-0"
                  >
                    <rect width="18" height="11" x="3" y="11" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  <span className="truncate">
                    youtube.com/watch?v=noche-de-pelis
                  </span>
                </div>

                <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-mint/15 text-mint px-2.5 py-1 text-[11px] font-bold">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="m4 4 7.07 17 2.51-7.39L21 11.07z" />
                  </svg>
                  Jass tiene el control
                </span>

                <div className="flex -space-x-2">
                  <Avatar name="Jass" />
                  <Avatar name="Nico" />
                  <Avatar name="Luna" />
                </div>
              </div>

              <div className="flex flex-col md:flex-row">
                <div className="relative w-full h-60 sm:h-85 md:h-100 shrink-0 md:flex-1 overflow-hidden bg-linear-to-br from-[#1e3a8a] to-[#6d28d9]">
                  <div className="absolute inset-0 bg-black/40" />

                  <div className="absolute top-0 inset-x-0 h-9 bg-black/40 flex items-center gap-3 px-4 text-xs text-white/80">
                    <b className="text-white">youtube</b>
                    <span className="flex-1 max-w-xs h-5 rounded-full bg-white/10" />
                  </div>

                  <div className="absolute inset-0 grid place-items-center">
                    <span className="w-16 h-16 rounded-full bg-white/20 backdrop-blur grid place-items-center">
                      <svg
                        width="26"
                        height="26"
                        viewBox="0 0 24 24"
                        fill="white"
                      >
                        <rect x="6" y="4" width="4" height="16" rx="1" />
                        <rect x="14" y="4" width="4" height="16" rx="1" />
                      </svg>
                    </span>
                  </div>

                  <div className="absolute bottom-0 inset-x-0 p-4 bg-linear-to-t from-black/75 to-transparent">
                    <p className="text-sm font-bold mb-2">
                      Noche de Pelis · Estreno
                    </p>
                    <div className="h-1.5 rounded-full bg-white/25 overflow-hidden">
                      <div className="animate-prog h-full rounded-full bg-mint" />
                    </div>
                    <p className="text-[11px] text-white/70 mt-1.5">
                      Reproduciendo · 4 espectadores
                    </p>
                  </div>

                  <RoamingCursor name="Jass" />
                </div>

                <div className="flex w-full md:w-64 shrink-0 flex-col border-t md:border-t-0 md:border-l border-white/5 bg-s1">
                  <div className="px-4 py-3 border-b border-white/5 text-sm font-bold flex items-center gap-2">
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="text-acc2"
                    >
                      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                    </svg>
                    Chat en vivo
                  </div>

                  <div className="flex-1 p-3.5 md:p-4 space-y-2.5 md:space-y-3">
                    <div>
                      <p className="text-[10px] text-mute mb-0.5">Jass</p>
                      <span className="inline-block text-left text-xs px-2.5 py-1.5 rounded-xl bg-s2">
                        ¡Pausa, mira esa escena! 😮
                      </span>
                    </div>
                    <div>
                      <p className="text-[10px] text-mute mb-0.5">Nico</p>
                      <span className="inline-block text-left text-xs px-2.5 py-1.5 rounded-xl bg-s2">
                        Ya voy con las palomitas 🍿
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-mute mb-0.5">Tú</p>
                      <span className="inline-block text-left text-xs px-2.5 py-1.5 rounded-xl bg-acc text-white">
                        Dale play cuando estén listos
                      </span>
                    </div>
                  </div>

                  <div className="p-3 border-t border-white/5">
                    <div className="rounded-lg bg-s2 px-3 py-2 text-xs text-mute">
                      Escribe un mensaje…
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="como"
        className="relative max-w-5xl mx-auto px-6 mt-20 scroll-mt-28"
      >
        <div className="grid sm:grid-cols-3 gap-4">
          {STEPS.map((s) => (
            <div
              key={s.n}
              className="rounded-2xl border border-white/10 bg-s1/60 p-5"
            >
              <span className="text-xs font-bold text-acc2">PASO {s.n}</span>
              <h3 className="font-bold mt-1">{s.title}</h3>
              <p className="text-sm text-mute mt-1">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="funciones"
        className="relative max-w-5xl mx-auto px-6 mt-28 scroll-mt-28"
      >
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-acc2">
            Funciones
          </span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight">
            Todo lo necesario para ver juntos
          </h2>
        </div>

        <div className="grid md:grid-cols-6 gap-4">
          <BentoCard className="md:col-span-4 p-6 min-h-70">
            <div className="relative z-10 max-w-xs">
              <span className="w-9 h-9 rounded-lg bg-acc/15 text-acc2 grid place-items-center mb-3">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="m4 4 7.07 17 2.51-7.39L21 11.07z" />
                </svg>
              </span>
              <h3 className="text-lg font-bold">
                Navegador interactivo en tiempo real
              </h3>
              <p className="text-sm text-mute mt-1.5">
                Controla mouse y teclado: escribe, busca y navega. Todos ven lo
                mismo al instante.
              </p>
            </div>

            <div className="absolute right-6 bottom-6 hidden sm:block w-[46%] rounded-xl border border-white/10 bg-bg/80 p-3">
              <div className="flex items-center gap-2 rounded-lg bg-s2 px-3 py-1.5 text-xs text-mute">
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                trailer estreno
                <span className="w-px h-3.5 bg-acc2 animate-pulse" />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="h-14 rounded-lg bg-s2" />
                <div className="h-14 rounded-lg bg-s2" />
              </div>
              <div className="mt-2 h-2 w-3/4 rounded bg-s2" />
              <div className="absolute right-8 top-10">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  className="fill-mint stroke-bg"
                  strokeWidth="2"
                >
                  <path d="m4 4 7.07 17 2.51-7.39L21 11.07z" />
                </svg>
              </div>
            </div>
          </BentoCard>

          <BentoCard className="md:col-span-2 p-6">
            <span className="w-9 h-9 rounded-lg bg-acc/15 text-acc2 grid place-items-center mb-3">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect width="18" height="11" x="3" y="11" rx="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </span>
            <h3 className="text-lg font-bold">Salas privadas o públicas</h3>
            <p className="text-sm text-mute mt-1.5">
              Invita con un enlace o abre tu sala a todos.
            </p>
            <div className="relative z-10 mt-4 space-y-2.5">
              <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-bg/70 px-3 py-2 text-xs">
                <span className="truncate text-mute">
                  daxwatch.app/r/noche-de-pelis
                </span>
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="ml-auto text-mute shrink-0"
                >
                  <rect width="14" height="14" x="8" y="8" rx="2" />
                  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                </svg>
              </div>
              <div className="flex flex-wrap gap-2 text-[11px] font-bold">
                <span className="inline-flex items-center gap-1 rounded-full bg-acc/20 text-acc2 px-2.5 py-1">
                  Privada
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-mint/15 text-mint px-2.5 py-1">
                  Pública
                </span>
              </div>
            </div>
          </BentoCard>

          <BentoCard className="md:col-span-2 p-6">
            <span className="w-9 h-9 rounded-lg bg-acc/15 text-acc2 grid place-items-center mb-3">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </span>
            <h3 className="text-lg font-bold">Amigos y un clic</h3>
            <p className="text-sm text-mute mt-1.5">
              Mira dónde están y únete al instante.
            </p>
            <div className="relative z-10 mt-4 space-y-2">
              {[
                { name: "Luna", status: "En línea", dotClass: "bg-mint" },
                {
                  name: "Nico",
                  status: "En Maratón Anime",
                  dotClass: "bg-acc2",
                  join: true,
                },
              ].map((f) => (
                <div
                  key={f.name}
                  className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-bg/70 p-2"
                >
                  <Avatar name={f.name} size="md" dotClass={f.dotClass} />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold">{f.name}</p>
                    <p className="text-[10px] text-mute truncate">{f.status}</p>
                  </div>
                  {f.join && (
                    <Link
                      href={targetRoute}
                      className="rounded-md bg-acc px-2 py-1 text-[10px] font-bold text-white hover:bg-[#8f73ff] transition"
                    >
                      Unirse
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </BentoCard>

          <BentoCard className="md:col-span-4 p-6 min-h-60">
            <div className="relative z-10 max-w-xs">
              <span className="w-9 h-9 rounded-lg bg-acc/15 text-acc2 grid place-items-center mb-3">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polygon points="6 3 20 12 6 21 6 3" />
                </svg>
              </span>
              <h3 className="text-lg font-bold">
                Baja latencia, sin instalaciones
              </h3>
              <p className="text-sm text-mute mt-1.5">
                Todo corre en el navegador: sin descargas ni extensiones.
              </p>
              <div className="flex flex-wrap gap-2 mt-4 text-[11px] font-semibold text-mute">
                {["Sin descargas", "HD fluido", "Cualquier dispositivo"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 px-2.5 py-1"
                    >
                      {tag}
                    </span>
                  ),
                )}
              </div>
            </div>

            <div className="absolute right-6 bottom-6 hidden sm:block text-right">
              <p className="text-5xl font-extrabold tracking-tight text-mint">
                &lt;50<span className="text-xl text-mute"> ms</span>
              </p>
              <div className="flex items-end gap-1 h-12 mt-3 justify-end">
                {LATENCY_BARS.map((heightClass, i) => (
                  <span
                    key={i}
                    className={`w-2 rounded-sm bg-mint/60 ${heightClass}`}
                  />
                ))}
              </div>
            </div>
          </BentoCard>
        </div>
      </section>

      <section
        id="comunidad"
        className="relative max-w-5xl mx-auto px-6 mt-28 scroll-mt-28"
      >
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-s1/70 px-6 py-14 text-center">
          <div className="absolute left-1/2 -translate-x-1/2 -top-24 w-130 max-w-full h-60 rounded-full bg-acc/30 blur-[90px] pointer-events-none" />
          <div className="relative">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Crea tu primera sala en segundos
            </h2>
            <p className="mt-3 text-mute">
              Gratis, sin descargas y listo para compartir con tus amigos.
            </p>
            <div className="mt-8">
              <GlowCTA href={targetRoute} loading={loading} />
            </div>
          </div>
        </div>
      </section>

      <LandingFooter />
    </div>
  );
}
