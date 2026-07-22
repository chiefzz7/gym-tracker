import { FormEvent, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { authApi } from "@/api/auth";
import { getErrorMessage } from "@/api/client";

export function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get("token") ?? "";
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await authApi.resetPassword({ token, password });
      setDone(true);
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setError(getErrorMessage(err, "Não foi possível redefinir a senha. O link pode ter expirado."));
    } finally {
      setLoading(false);
    }
  }

  if (!token) {
    return (
      <AuthLayout title="Link inválido" subtitle="">
        <p className="text-sm text-graphite-300">
          Este link de recuperação está incompleto. Solicite um novo link na tela de recuperação de senha.
        </p>
        <Link to="/esqueci-a-senha" className="mt-4 inline-block text-sm text-ember-400 hover:text-ember-300">
          Solicitar novo link
        </Link>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="Redefinir senha" subtitle="Escolha uma nova senha para sua conta.">
      {done ? (
        <p className="text-sm text-graphite-300">Senha atualizada! Redirecionando para o login...</p>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            label="Nova senha"
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Mínimo de 6 caracteres"
          />
          {error ? <p className="text-sm text-ember-400">{error}</p> : null}
          <Button type="submit" loading={loading} className="w-full">
            Salvar nova senha
          </Button>
        </form>
      )}
    </AuthLayout>
  );
}
