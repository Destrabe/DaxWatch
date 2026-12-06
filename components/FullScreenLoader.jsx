import BrandLogo from "./BrandLogo";

export default function FullScreenLoader({ message = "Cargando..." }) {
  return (
    <div className="fixed inset-0 z-50 min-h-dvh flex flex-col items-center justify-center bg-bg text-ink gap-4">
      <div className="animate-pulse">
        <BrandLogo size="md" />
      </div>
      <span className="text-sm text-mute">{message}</span>
    </div>
  );
}
