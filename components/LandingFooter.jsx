import BrandLogo from "@/components/BrandLogo";

export default function LandingFooter() {
  return (
    <footer className="relative max-w-5xl mx-auto px-6 mt-20 py-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
      <BrandLogo size="sm" />
      <p className="text-xs text-mute">
        © {new Date().getFullYear()} DaxWatch. Todos los derechos reservados.
      </p>
    </footer>
  );
}
