import Image from "next/image";

export default function BrandLogo({ size = "md" }) {
  const sizes = {
    sm: { img: 32, text: "text-xl", gap: "gap-2" },
    base: { img: 40, text: "text-2xl", gap: "gap-3" },
    md: { img: 48, text: "text-3xl", gap: "gap-3" },
    lg: { img: 72, text: "text-4xl", gap: "gap-4" },
  };

  const current = sizes[size] || sizes.md;

  return (
    <div className={`flex items-center ${current.gap} select-none`}>
      <Image
        src="/logo.webp"
        alt="DaxWatch Logo"
        width={current.img}
        height={current.img}
        priority
        className="object-contain"
      />
      <span className={`${current.text} font-black tracking-tight text-white`}>
        Dax<span className="text-[#61c4a5]">Watch</span>
      </span>
    </div>
  );
}
