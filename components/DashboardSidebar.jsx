"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Tus Salas", icon: "icon-grid" },
  { href: "/dashboard/public", label: "Salas Públicas", icon: "icon-explore" },
  {
    href: "/dashboard/friends",
    label: "Friends",
    icon: "icon-friends",
    badge: 3,
  },
  {
    href: "/dashboard/settings",
    label: "Configuración",
    icon: "icon-settings",
  },
];

export default function DashboardSidebar({ isOpen, onClose }) {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const profileRef = useRef(null);

  const displayName =
    user?.displayName || user?.email?.split("@")[0] || "Usuario";
  const initial = displayName[0]?.toUpperCase() || "U";

  useEffect(() => {
    if (!profileMenuOpen) return;

    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileMenuOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setProfileMenuOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [profileMenuOpen]);

  const handleLogout = async () => {
    try {
      setProfileMenuOpen(false);
      await logout();
      router.push("/login");
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  const renderAvatar = (showStatusDot = false) => (
    <div className="relative shrink-0">
      {user?.photoURL ? (
        <img
          src={user.photoURL}
          alt={displayName}
          className="w-9 h-9 rounded-full object-cover"
        />
      ) : (
        <div className="w-9 h-9 rounded-full bg-linear-to-br from-[#4c1d95] to-[#be185d] grid place-items-center text-sm font-bold text-white">
          {initial}
        </div>
      )}
      {showStatusDot && (
        <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-mint border-2 border-s1" />
      )}
    </div>
  );

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 top-16 z-20 bg-black/60 backdrop-blur-xs md:hidden"
        />
      )}

      <aside
        className={`fixed md:sticky top-16 left-0 z-30 h-[calc(100dvh-4rem)] shrink-0 bg-s1 border-r border-line flex flex-col justify-between transition-all duration-300 ease-in-out ${
          isOpen
            ? "w-60 translate-x-0"
            : "w-60 -translate-x-full md:translate-x-0 md:w-16"
        }`}
      >
        <nav
          className={`space-y-1.5 overflow-hidden ${
            isOpen ? "p-3" : "p-3 md:px-2.5 md:py-3"
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                title={!isOpen ? item.label : undefined}
                onClick={() => {
                  if (window.innerWidth < 768) onClose();
                }}
                className={`relative flex items-center rounded-xl text-sm font-semibold transition whitespace-nowrap ${
                  isOpen
                    ? "gap-3 px-3.5 py-2.5"
                    : "gap-3 px-3.5 py-2.5 md:justify-center md:px-0 md:w-11 md:h-11 md:mx-auto"
                } ${
                  isActive
                    ? "bg-acc/20 text-ink border border-acc/30"
                    : "text-mute hover:text-ink hover:bg-white/5 border border-transparent"
                }`}
              >
                <svg
                  className={`w-4.5 h-4.5 shrink-0 ${
                    isActive ? "text-acc2" : "text-mute"
                  }`}
                >
                  <use href={`/sprite.svg#${item.icon}`} />
                </svg>

                <span
                  className={`flex-1 truncate ${
                    isOpen ? "inline" : "inline md:hidden"
                  }`}
                >
                  {item.label}
                </span>

                {item.badge && (
                  <>
                    <span
                      className={`min-w-5 h-5 px-1.5 rounded-full bg-rose text-white text-[11px] font-bold place-items-center ${
                        isOpen ? "grid" : "grid md:hidden"
                      }`}
                    >
                      {item.badge}
                    </span>

                    {!isOpen && (
                      <span className="hidden md:block absolute top-2 right-2 w-2 h-2 rounded-full bg-rose ring-2 ring-s1" />
                    )}
                  </>
                )}
              </Link>
            );
          })}
        </nav>

        <div
          ref={profileRef}
          className={`relative border-t border-line ${
            isOpen ? "p-3" : "p-3 md:px-2 md:py-3"
          }`}
        >
          {profileMenuOpen && (
            <div
              className={`absolute z-50 rounded-2xl bg-s1 border border-line shadow-2xl shadow-black/70 overflow-hidden ${
                isOpen
                  ? "bottom-full left-3 right-3 mb-2"
                  : "bottom-full left-3 right-3 mb-2 md:bottom-2 md:left-full md:right-auto md:mb-0 md:ml-2 md:w-56"
              }`}
            >
              <div className="flex items-center gap-2.5 p-3 border-b border-line">
                {renderAvatar(false)}
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-ink truncate">
                    {displayName}
                  </p>
                  <p className="text-[11px] text-mute truncate">
                    {user?.email || "Sin correo"}
                  </p>
                </div>
              </div>

              <div className="p-1.5 space-y-0.5">
                <Link
                  href="/dashboard/settings"
                  onClick={() => {
                    setProfileMenuOpen(false);
                    if (window.innerWidth < 768) onClose();
                  }}
                  className="flex items-center gap-2.5 w-full px-3 py-2 rounded-xl text-sm font-medium text-ink hover:bg-white/5 transition"
                >
                  <svg className="w-4 h-4 text-mute shrink-0">
                    <use href="/sprite.svg#icon-settings" />
                  </svg>
                  <span>Configuración</span>
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex items-center gap-2.5 w-full px-3 py-2 rounded-xl text-sm font-medium text-rose hover:bg-rose/10 transition cursor-pointer"
                >
                  <svg className="w-4 h-4 shrink-0">
                    <use href="/sprite.svg#icon-logout" />
                  </svg>
                  <span>Cerrar sesión</span>
                </button>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => setProfileMenuOpen((prev) => !prev)}
            aria-expanded={profileMenuOpen}
            aria-label="Menú de cuenta"
            title={
              !isOpen ? `${displayName} (${user?.email || ""})` : undefined
            }
            className={`flex items-center rounded-xl transition cursor-pointer text-left ${
              isOpen
                ? "w-full gap-2.5 p-2 bg-s2/60 hover:bg-s2 border border-white/5"
                : "w-full gap-2.5 p-2 bg-s2/60 hover:bg-s2 border border-white/5 md:w-11 md:h-11 md:p-0 md:justify-center md:mx-auto md:bg-transparent md:border-transparent md:hover:bg-white/5"
            }`}
          >
            {renderAvatar(true)}

            <div
              className={`min-w-0 flex-1 ${
                isOpen ? "block" : "block md:hidden"
              }`}
            >
              <p className="text-xs font-bold text-ink truncate">
                {displayName}
              </p>
              <p className="text-[11px] text-mute truncate">
                {user?.email || "Sin correo"}
              </p>
            </div>

            <svg
              className={`w-4 h-4 text-mute shrink-0 ${
                isOpen ? "block" : "block md:hidden"
              }`}
            >
              <use href="/sprite.svg#icon-chevrons" />
            </svg>
          </button>
        </div>
      </aside>
    </>
  );
}
