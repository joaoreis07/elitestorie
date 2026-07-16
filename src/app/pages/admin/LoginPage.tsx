import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router";
import { LockKeyhole } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/app/context/AuthContext";
import { useStore } from "@/app/context/StoreContext";

export function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const { settings } = useStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const from = (location.state as { from?: string } | null)?.from ?? "/admin";

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    const result = login(username, password);
    setLoading(false);
    if (!result.ok) {
      toast.error(result.error ?? "Falha no login");
      return;
    }
    toast.success("Login realizado com sucesso");
    navigate(from, { replace: true });
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#151515] px-5 py-10 font-[Manrope]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(37,211,102,0.18),transparent_35%),radial-gradient(circle_at_80%_70%,rgba(255,255,255,0.06),transparent_40%)]" />
      <form
        onSubmit={onSubmit}
        className="relative z-[1] w-full max-w-md rounded-[28px] border border-white/10 bg-white p-8 shadow-2xl"
      >
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 grid size-14 place-items-center rounded-2xl bg-[#e5f8eb] text-[#176c37]">
            <LockKeyhole size={24} />
          </div>
          <p className="font-[DM_Mono] text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            Acesso restrito
          </p>
          <h1 className="mt-2 font-[Roboto_Slab] text-3xl tracking-[-0.03em]">
            {settings.storeName}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Entre com suas credenciais administrativas.
          </p>
        </div>

        <label className="mb-4 block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
            Usuário
          </span>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full rounded-xl border border-border bg-[#fafafa] px-4 py-3 text-sm outline-none transition focus:border-[#25D366]/50 focus:ring-2 focus:ring-[#25D366]/20"
            placeholder="elite"
            autoComplete="username"
            required
          />
        </label>

        <label className="mb-6 block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
            Senha
          </span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl border border-border bg-[#fafafa] px-4 py-3 text-sm outline-none transition focus:border-[#25D366]/50 focus:ring-2 focus:ring-[#25D366]/20"
            placeholder="••••••••"
            autoComplete="current-password"
            required
          />
        </label>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-[#151515] py-3.5 text-sm font-bold text-white transition hover:bg-[#25D366] hover:text-[#10381b] disabled:opacity-60"
        >
          {loading ? "Entrando..." : "Entrar no painel"}
        </button>
      </form>
    </main>
  );
}
