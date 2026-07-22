import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { authApi } from "@/api/auth";
import { getErrorMessage } from "@/api/client";

export function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [devLink, setDevLink] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await authApi.forgotPassword(email);
      setMessage(result.message);
      setDevLink(result.resetLinkDev ?? "");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout title="Recuperar senha" subtitle="Informe seu e-mail para receber o link de redefinição.">
      {message ? (
        <div className="flex flex-col gap-4">
          <p className="text-sm text-graphite-300">{message}</p>
          {devLink ? (
            <div className="surface p-3">
              <p className="mb-1 text-xs font-semibold uppercase text-graphite-500">Ambiente de desenvolvimento</p>
              <Link to={devLink.replace(window.location.origin, "")} className="break-all text-xs text-steel-400 underline">
                {devLink}
              </Link>
            </div>
          ) : null}
          <Link to="/login" className="text-sm text-ember-400 hover:text-ember-300">
            ← Voltar para o login
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            label="E-mail"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="voce@email.com"
          />
          {error ? <p className="text-sm text-ember-400">{error}</p> : null}
          <Button type="submit" loading={loading} className="w-full">
            Enviar link de recuperação
          </Button>
          <Link to="/login" className="text-center text-sm text-graphite-400 hover:text-graphite-200">
            ← Voltar para o login
          </Link>
        </form>
      )}
    </AuthLayout>
  );
}
