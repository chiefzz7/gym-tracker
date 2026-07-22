import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Card, Badge, EmptyState } from "@/components/ui";
import { Button } from "@/components/ui/Button";
import { workoutSheetsApi } from "@/api/workoutSheets";
import { historyApi } from "@/api/history";
import { useAuth } from "@/context/AuthContext";
import type { WorkoutSheet, TrainingHistory } from "@/types";
import { OBJECTIVE_LABELS, LEVEL_LABELS } from "@/types";

export function DashboardPage() {
  const { user } = useAuth();
  const [mySheets, setMySheets] = useState<WorkoutSheet[]>([]);
  const [systemSheets, setSystemSheets] = useState<WorkoutSheet[]>([]);
  const [history, setHistory] = useState<TrainingHistory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([workoutSheetsApi.listMine(), workoutSheetsApi.listSystem(), historyApi.list()])
      .then(([mine, system, hist]) => {
        setMySheets(mine);
        setSystemSheets(system);
        setHistory(hist);
      })
      .finally(() => setLoading(false));
  }, []);

  const totalWorkoutDays = mySheets.reduce((sum, s) => sum + s.days.length, 0);
  const recentHistory = history.slice(0, 5);

  if (loading) {
    return <p className="text-graphite-400">Carregando painel...</p>;
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <p className="text-sm text-graphite-400">Olá, {user?.name.split(" ")[0]} 👋</p>
        <h1 className="font-display text-3xl text-graphite-100">Seu painel</h1>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard label="Fichas criadas" value={mySheets.length} />
        <StatCard label="Dias de treino" value={totalWorkoutDays} />
        <StatCard label="Treinos prontos" value={systemSheets.length} tone="steel" />
        <StatCard label="Treinos registrados" value={history.length} />
      </div>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg text-graphite-200">Fichas recentes</h2>
          <Link to="/fichas" className="text-xs font-semibold text-ember-400 hover:text-ember-300">
            Ver todas →
          </Link>
        </div>

        {mySheets.length === 0 ? (
          <EmptyState
            title="Você ainda não tem fichas"
            description="Crie sua primeira ficha de treino personalizada ou copie um treino pronto para começar."
            action={
              <Link to="/fichas">
                <Button>Criar ficha de treino</Button>
              </Link>
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {mySheets.slice(0, 3).map((sheet) => (
              <Link key={sheet.id} to={`/fichas/${sheet.id}`}>
                <Card className="h-full transition-colors hover:border-ember-500/50">
                  <p className="font-display text-base text-graphite-100">{sheet.name}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <Badge tone="ember">{OBJECTIVE_LABELS[sheet.objective]}</Badge>
                    <Badge>{LEVEL_LABELS[sheet.level]}</Badge>
                  </div>
                  <p className="mt-3 text-xs text-graphite-500">{sheet.days.length} dia(s) configurado(s)</p>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg text-graphite-200">Treinos realizados recentemente</h2>
          <Link to="/historico" className="text-xs font-semibold text-ember-400 hover:text-ember-300">
            Ver histórico →
          </Link>
        </div>

        {recentHistory.length === 0 ? (
          <EmptyState title="Nenhum treino registrado ainda" description="Registre seu primeiro treino na área de Histórico." />
        ) : (
          <Card className="divide-y divide-graphite-700 p-0">
            {recentHistory.map((h) => (
              <div key={h.id} className="flex items-center justify-between px-5 py-3">
                <div>
                  <p className="text-sm font-medium text-graphite-100">
                    {h.workoutDay?.label ?? h.workoutSheet?.name ?? "Treino livre"}
                  </p>
                  <p className="text-xs text-graphite-500">{new Date(h.performedAt).toLocaleDateString("pt-BR")}</p>
                </div>
                <Badge>{h.exercises.length} exercício(s)</Badge>
              </div>
            ))}
          </Card>
        )}
      </section>
    </div>
  );
}

function StatCard({ label, value, tone = "ember" }: { label: string; value: number; tone?: "ember" | "steel" }) {
  return (
    <Card>
      <p className="text-xs font-semibold uppercase tracking-wide text-graphite-500">{label}</p>
      <p className={`mt-1 font-display text-3xl ${tone === "ember" ? "text-ember-400" : "text-steel-400"}`}>{value}</p>
    </Card>
  );
}
