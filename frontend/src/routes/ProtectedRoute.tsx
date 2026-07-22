import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

// Guarda de rota: bloqueia acesso ao dashboard e demais páginas privadas
// enquanto não houver um usuário autenticado. Enquanto a sessão ainda está
// sendo restaurada (loading), evita um "flash" de redirecionamento indevido.
export function ProtectedRoute() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-graphite-950">
        <p className="text-graphite-400 font-mono text-sm">Carregando sessão...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
