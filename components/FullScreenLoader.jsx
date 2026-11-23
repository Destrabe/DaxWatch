import BrandLogo from "./BrandLogo";

export default function FullScreenLoader() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#121212] text-white gap-4">
      <div className="animate-pulse">
        <BrandLogo size="md" />
      </div>
      <span className="text-sm text-gray-400">Cargando...</span>
    </div>
  );
}
