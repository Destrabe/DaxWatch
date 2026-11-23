export default function SocialAuthButton({
  provider,
  icon,
  onClick,
  variant = "circle",
}) {
  if (variant === "full") {
    return (
      <button
        onClick={onClick}
        className="w-full flex justify-center items-center py-3 bg-[#2b2b2b] hover:bg-[#3b3b3b] text-white rounded-lg transition-colors border border-gray-700"
      >
        <div className="flex items-center gap-3 justify-start w-[240px]">
          <svg className="w-5 h-5 shrink-0">
            <use href={`/sprite.svg#${icon}`} />
          </svg>
          <span className="font-semibold text-base whitespace-nowrap">
            Registrarse con {provider}
          </span>
        </div>
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      className="w-12 h-12 flex items-center justify-center bg-[#2b2b2b] border border-gray-700 rounded-full hover:bg-[#3b3b3b] hover:border-gray-500 transition-all group"
      aria-label={`Iniciar sesión con ${provider}`}
    >
      <svg className="w-6 h-6 opacity-80 group-hover:opacity-100 transition-opacity">
        <use href={`/sprite.svg#${icon}`} />
      </svg>
    </button>
  );
}
