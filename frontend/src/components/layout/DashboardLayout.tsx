import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

const NAV_ITEMS = [
  { to: "/", label: "Painel", icon: "◆" },
  { to: "/fichas", label: "Minhas fichas", icon: "▤" },
  { to: "/treinos-prontos", label: "Treinos prontos", icon: "★" },
  { to: "/exercicios", label: "Exercícios", icon: "●" },
  { to: "/historico", label: "Histórico", icon: "⟲" },
];

export function DashboardLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="flex min-h-screen bg-graphite-950">
      <aside className="hidden w-60 shrink-0 flex-col border-r border-graphite-800 bg-graphite-900 md:flex">
        <div className="px-6 py-6">
          <p className="font-display text-xl leading-none text-graphite-100">
            GYM<span className="text-ember-500">.</span>TRACKER
          </p>
          <p className="mt-1 text-xs text-graphite-500">Suas fichas, seu ritmo.</p>
        </div>

        <nav className="flex-1 space-y-1 px-3">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-ember-500/15 text-ember-400"
                    : "text-graphite-400 hover:bg-graphite-800 hover:text-graphite-100"
                }`
              }
            >
              <span className="text-base leading-none">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-graphite-800 px-4 py-4">
          <p className="truncate text-sm font-medium text-graphite-200">{user?.name}</p>
          <p className="truncate text-xs text-graphite-500">{user?.email}</p>
          <button
            onClick={logout}
            className="mt-3 w-full rounded-md border border-graphite-700 px-3 py-2 text-left text-xs font-semibold text-graphite-400 hover:bg-graphite-800 hover:text-graphite-100"
          >
            Sair da conta
          </button>
        </div>
      </aside>

      <div className="flex min-h-screen flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-graphite-800 bg-graphite-900 px-4 py-3 md:hidden">
          <p className="font-display text-lg text-graphite-100">
            GYM<span className="text-ember-500">.</span>TRACKER
          </p>
          <button onClick={logout} className="text-xs text-graphite-400">
            Sair
          </button>
        </header>

        <main className="flex-1 px-4 py-8 md:px-10">
          <div className="mx-auto w-full max-w-6xl">
            <Outlet />
          </div>
        </main>

        <nav className="flex justify-around border-t border-graphite-800 bg-graphite-900 py-2 md:hidden">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) => `text-xl ${isActive ? "text-ember-400" : "text-graphite-500"}`}
            >
              {item.icon}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
}
