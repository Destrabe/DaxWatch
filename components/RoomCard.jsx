import Link from "next/link";

export default function RoomCard({
  id,
  title,
  subtitle,
  icon = "icon-play",
  variant = "primary",
  badgeText,
  isLive = false,
  onlineCount,
}) {
  const isCommunity = variant === "community";

  return (
    <Link
      href={`/room/${id}`}
      className={`bg-[#1E1E1E] border border-gray-800 rounded-xl p-5 transition-colors cursor-pointer group block ${
        isCommunity ? "hover:border-blue-500/50" : "hover:border-[#61c4a5]"
      }`}
    >
      <div
        className={`bg-black rounded-lg ${
          isCommunity ? "h-40" : "h-32"
        } mb-4 flex items-center justify-center text-gray-600 relative overflow-hidden`}
      >
        <span className="z-10 group-hover:scale-110 transition-transform duration-300">
          <svg
            className={`${isCommunity ? "w-12 h-12 text-blue-400" : "w-10 h-10"} ${
              !isCommunity && icon === "icon-lock"
                ? "text-gray-500"
                : !isCommunity
                  ? "text-[#61c4a5]"
                  : ""
            }`}
          >
            <use href={`/sprite.svg#${icon}`} />
          </svg>
        </span>

        {isCommunity && (
          <div className="absolute inset-0 bg-linear-to-t from-[#121212] to-transparent opacity-60" />
        )}

        {isLive && (
          <div className="absolute top-3 left-3 bg-red-500/20 text-red-500 border border-red-500/30 px-2 py-1 rounded text-xs font-bold flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
            EN VIVO
          </div>
        )}

        {badgeText && (
          <div
            className={`absolute top-3 right-3 bg-[#121212] px-2 py-1 rounded text-xs font-bold flex items-center gap-1 border ${
              badgeText === "Pública"
                ? "text-[#61c4a5] border-[#61c4a5]/30"
                : "text-gray-400 border-gray-800"
            }`}
          >
            {badgeText}
          </div>
        )}
      </div>

      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-bold text-lg text-white">{title}</h3>
          <p className="text-sm text-gray-400 mt-1">{subtitle}</p>
        </div>

        {onlineCount !== undefined && (
          <div
            className={`bg-[#2A2A2A] px-3 py-1 rounded-full text-xs font-bold flex items-center gap-2 ${
              isCommunity ? "text-blue-400" : "text-[#61c4a5]"
            }`}
          >
            {!isCommunity && (
              <span className="w-2 h-2 bg-[#61c4a5] rounded-full animate-pulse" />
            )}
            {onlineCount} online
          </div>
        )}
      </div>
    </Link>
  );
}
