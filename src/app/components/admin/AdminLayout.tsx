import { NavLink, Outlet, useNavigate } from "react-router";
import {
  FolderTree,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Settings,
  Store,
  X,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/app/context/AuthContext";
import { useStore } from "@/app/context/StoreContext";
import { cn } from "@/app/components/ui/utils";

const links = [
  { to: "/admin", label: "Visão geral", icon: LayoutDashboard, end: true },
  { to: "/admin/produtos", label: "Produtos", icon: Package },
  { to: "/admin/categorias", label: "Categorias", icon: FolderTree },
  { to: "/admin/configuracoes", label: "Configurações", icon: Settings },
];

export function AdminLayout() {
  const { settings } = useStore();
  const { logout, session } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const Sidebar = (
    <aside className="flex h-full flex-col bg-[#171717] p-5 text-white">
      <div className="flex items-center gap-3 border-b border-white/15 pb-6">
        {settings.logo ? (
          <img src={settings.logo} alt="" className="size-10 rounded-full object-cover" />
        ) : (
          <div className="grid size-10 place-items-center rounded-full bg-white/10 font-[Roboto_Slab] text-xs tracking-[0.1em]">
            ES
          </div>
        )}
        <div>
          <strong className="font-[Roboto_Slab] text-sm tracking-[0.1em]">
            {settings.storeName.toUpperCase()}
          </strong>
          <p className="font-[DM_Mono] text-[8px] uppercase tracking-[0.1em] text-white/45">
            administração
          </p>
        </div>
      </div>

      <nav className="mt-8 space-y-1 text-sm">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-lg px-3 py-3 transition",
                isActive ? "bg-white/10 text-white" : "text-white/65 hover:bg-white/5 hover:text-white",
              )
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto space-y-2 border-t border-white/15 pt-5">
        <button
          onClick={() => navigate("/")}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-white/65 transition hover:bg-white/5 hover:text-white"
        >
          <Store size={18} /> Ver loja
        </button>
        <button
          onClick={() => {
            logout();
            navigate("/admin/login");
          }}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-white/65 transition hover:bg-white/5 hover:text-white"
        >
          <LogOut size={18} /> Sair ({session?.username})
        </button>
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen bg-[#f8f8f6] font-[Manrope] text-foreground">
      <div className="grid min-h-screen lg:grid-cols-[250px_1fr]">
        <div className="hidden lg:block">{Sidebar}</div>
        <div className="min-w-0">
          <header className="flex h-[74px] items-center justify-between border-b border-border bg-white px-5 sm:px-8">
            <div className="flex items-center gap-3">
              <button
                className="grid size-10 place-items-center rounded-lg border border-border lg:hidden"
                onClick={() => setOpen(true)}
                aria-label="Abrir menu"
              >
                <Menu size={18} />
              </button>
              <div>
                <p className="font-[DM_Mono] text-[9px] uppercase tracking-[0.12em] text-muted-foreground">
                  Área administrativa
                </p>
                <h1 className="font-[Roboto_Slab] text-xl">Painel Elite</h1>
              </div>
            </div>
            <button
              onClick={() => navigate("/")}
              className="rounded-lg border border-border px-3 py-2 text-xs font-bold transition hover:bg-secondary"
            >
              Ver loja
            </button>
          </header>
          <div className="mx-auto max-w-[1280px] p-5 sm:p-8">
            <Outlet />
          </div>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-[280px]">
            <button
              className="absolute right-3 top-3 z-10 rounded-full bg-white/10 p-2 text-white"
              onClick={() => setOpen(false)}
            >
              <X size={16} />
            </button>
            {Sidebar}
          </div>
        </div>
      )}
    </div>
  );
}
