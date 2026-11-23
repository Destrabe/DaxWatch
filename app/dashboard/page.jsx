import Link from "next/link";
import RoomCard from "@/components/RoomCard";

const MY_ROOMS = [
  {
    id: "privada-1",
    title: "Cine con Amigos",
    subtitle: "Acceso solo con enlace",
    icon: "icon-lock",
    badgeText: "Privada",
  },
  {
    id: "publica-1",
    title: "Maratón de Terror",
    subtitle: "Visible en la comunidad",
    icon: "icon-play",
    badgeText: "Pública",
    onlineCount: 2,
  },
];

const PUBLIC_ROOMS = [
  {
    id: "comunidad-1",
    title: "Noche de Anime Clásico",
    subtitle: "Host: @OtakuDax",
    isLive: true,
    onlineCount: 128,
  },
  {
    id: "comunidad-2",
    title: "Música Lofi & Chill",
    subtitle: "Host: @LofiGirl",
    onlineCount: 45,
  },
];

export default function DashboardPage() {
  return (
    <div className="p-8 lg:p-12">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Salas de DaxWatch
          </h1>
          <p className="text-gray-400 mt-1">
            Gestiona tus espacios o únete a transmisiones públicas.
          </p>
        </div>

        <Link
          href="/room/nueva"
          className="bg-[#61c4a5] text-black font-extrabold py-3 px-6 rounded-lg hover:bg-[#4eb394] transition-colors shadow-lg flex items-center gap-2"
        >
          <svg className="w-5 h-5">
            <use href="/sprite.svg#icon-plus" />
          </svg>
          Crear Nueva Sala
        </Link>
      </header>

      <section className="mb-14">
        <h2 className="text-xl font-semibold mb-6 text-gray-200 flex items-center gap-2">
          <svg className="w-6 h-6 text-[#61c4a5]">
            <use href="/sprite.svg#icon-my-rooms" />
          </svg>
          Mis Salas
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {MY_ROOMS.map((room) => (
            <RoomCard key={room.id} variant="primary" {...room} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-6 text-gray-200 flex items-center gap-2">
          <svg className="w-6 h-6 text-blue-400">
            <use href="/sprite.svg#icon-explore" />
          </svg>
          Explorar Salas Públicas
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {PUBLIC_ROOMS.map((room) => (
            <RoomCard key={room.id} variant="community" {...room} />
          ))}
        </div>
      </section>
    </div>
  );
}
