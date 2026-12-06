"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import BrandLogo from "@/components/BrandLogo";
import HamburgerButton from "@/components/HamburgerButton";

const NAV_LINKS = [
  { id: "como", label: "Cómo funciona" },
  { id: "funciones", label: "Funciones" },
  { id: "comunidad", label: "Comunidad" },
];

export default function LandingHeader() {
  const { user, loading } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const targetRoute = user ? "/dashboard" : "/login";

  useEffect(() => {
    if (!menuOpen) return;

    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const scrollToSection = (id) => {
    setMenuOpen(false);
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToTop = () => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="fixed top-4 inset-x-0 z-40 px-4">
      <div ref={headerRef} className="max-w-4xl mx-auto">
        <nav className="w-full flex items-center justify-between gap-3 rounded-full border border-white/10 bg-bg/70 backdrop-blur-md pl-4 pr-2 py-2 shadow-lg shadow-black/30">
          <button
            onClick={scrollToTop}
            aria-label="Inicio"
            className="cursor-pointer shrink-0"
          >
            <BrandLogo size="sm" />
          </button>

          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="px-3 py-1.5 rounded-full text-sm font-medium text-mute hover:text-ink hover:bg-white/5 transition cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            {!loading && user ? (
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-bold text-white bg-acc hover:bg-[#8f73ff] shadow-lg shadow-acc/30 transition active:scale-95"
              >
                Ir al Dashboard
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="hidden sm:inline-block px-3 py-1.5 text-sm font-medium text-mute hover:text-ink transition"
                >
                  Iniciar sesión
                </Link>
                <Link
                  href={targetRoute}
                  className="inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-bold text-white bg-acc hover:bg-[#8f73ff] shadow-lg shadow-acc/30 transition active:scale-95"
                >
                  Empezar
                </Link>
              </>
            )}

            <HamburgerButton
              isOpen={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="md:hidden w-9! h-9! rounded-full!"
            />
          </div>
        </nav>

        {menuOpen && (
          <div className="md:hidden mt-2 rounded-2xl border border-white/10 bg-s1/95 backdrop-blur-md p-2 shadow-2xl shadow-black/60 flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium text-ink hover:bg-white/5 transition cursor-pointer"
              >
                {item.label}
              </button>
            ))}

            {!loading && !user && (
              <>
                <div className="h-px bg-white/10 my-1" />
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold text-acc2 hover:bg-white/5 transition"
                >
                  Iniciar sesión
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
