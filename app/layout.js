import "./globals.css";
import { AuthProvider } from "../context/AuthContext";
import { Plus_Jakarta_Sans } from "next/font/google";

export const metadata = {
  title: "DaxWatch",
  description: "Sincroniza y mira videos con amigos",
};

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body
        className={`min-h-screen bg-[#121212] text-white ${jakarta.className}`}
      >
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
