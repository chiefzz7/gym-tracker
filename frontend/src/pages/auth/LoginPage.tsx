import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";
import { getErrorMessage } from "@/api/client";

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError(getErrorMessage(err, "Não foi possível entrar. Verifique suas credenciais."));
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout title="Entrar" subtitle="Acesse suas fichas de treino.">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          label="E-mail"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="voce@email.com"
        />
        <Input
          label="Senha"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
        />

        {error ? <p className="text-sm text-ember-400">{error}</p> : null}

        <div className="flex items-center justify-between text-xs">
          <Link to="/esqueci-a-senha" className="text-steel-400 hover:text-steel-300">
            Esqueci minha senha
          </Link>
        </div>

        <Button type="submit" loading={loading} className="mt-2 w-full">
          Entrar
        </Button>

        <p className="text-center text-sm text-graphite-400">
          Não tem conta?{" "}
          <Link to="/cadastro" className="font-medium text-ember-400 hover:text-ember-300">
            Cadastre-se
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
