"use client";

import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import HamburgerButton from "@/components/HamburgerButton";

export default function DashboardHeader({ isSidebarOpen, onToggleSidebar }) {
  return (
    <header className="sticky top-0 z-30 h-16 w-full flex items-center gap-3 px-4 border-b border-line bg-s1/90 backdrop-blur-md">
      <HamburgerButton
        isOpen={isSidebarOpen}
        onClick={onToggleSidebar}
        className="w-9 h-9"
      />

      <Link
        href="/dashboard"
        aria-label="Ir al Dashboard"
        className="hover:opacity-85 transition"
      >
        <BrandLogo size="sm" />
      </Link>
    </header>
  );
}
