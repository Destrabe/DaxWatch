"use client";

export default function HamburgerButton({ isOpen, onClick, className = "" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
      aria-expanded={isOpen}
      className={`w-10 h-10 grid place-items-center rounded-xl text-ink hover:bg-white/10 transition cursor-pointer ${className}`}
    >
      <div className="relative w-6 h-[1.1rem]">
        {/* Línea superior */}
        <span
          className={`absolute left-0 w-full h-[0.15rem] rounded-full bg-current origin-center transition-all duration-300 ease-in-out ${
            isOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
          }`}
        />
        {/* Línea central */}
        <span
          className={`absolute left-0 top-1/2 -translate-y-1/2 w-full h-[0.15rem] rounded-full bg-current origin-center transition-all duration-300 ease-in-out ${
            isOpen ? "opacity-0" : "opacity-100"
          }`}
        />
        {/* Línea inferior */}
        <span
          className={`absolute left-0 w-full h-[0.15rem] rounded-full bg-current origin-center transition-all duration-300 ease-in-out ${
            isOpen
              ? "top-1/2 -translate-y-1/2 -rotate-45"
              : "top-full -translate-y-full"
          }`}
        />
      </div>
    </button>
  );
}
