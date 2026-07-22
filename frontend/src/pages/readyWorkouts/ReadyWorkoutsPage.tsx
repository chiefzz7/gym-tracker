import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, Badge, EmptyState } from "@/components/ui";
import { Button } from "@/components/ui/Button";
import { workoutSheetsApi } from "@/api/workoutSheets";
import type { WorkoutSheet } from "@/types";
import { OBJECTIVE_LABELS, LEVEL_LABELS } from "@/types";

export function ReadyWorkoutsPage() {
  const navigate = useNavigate();
  const [sheets, setSheets] = useState<WorkoutSheet[]>([]);
  const [loading, setLoading] = useState(true);
  const [copyingId, setCopyingId] = useState<string | null>(null);

  useEffect(() => {
    workoutSheetsApi
      .listSystem()
      .then(setSheets)
      .finally(() => setLoading(false));
  }, []);

  async function handleCopy(id: string) {
    setCopyingId(id);
    try {
      const copy = await workoutSheetsApi.copy(id);
      navigate(`/fichas/${copy.id}`);
    } finally {
      setCopyingId(null);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-3xl text-graphite-100">Treinos prontos</h1>
        <p className="text-sm text-graphite-400">
          Modelos criados pelo sistema. Copie para sua conta para poder editar séries, cargas e exercícios.
        </p>
      </div>

      {loading ? (
        <p className="text-graphite-400">Carregando treinos prontos...</p>
      ) : sheets.length === 0 ? (
        <EmptyState title="Nenhum treino pronto disponível no momento." />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sheets.map((sheet) => (
            <Card key={sheet.id} className="flex h-full flex-col gap-3">
              <div>
                <div className="mb-2 flex items-center gap-2">
                  <span className="text-ember-500">★</span>
                  <p className="font-display text-lg text-graphite-100">{sheet.name}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge tone="ember">{OBJECTIVE_LABELS[sheet.objective]}</Badge>
                  <Badge>{LEVEL_LABELS[sheet.level]}</Badge>
                </div>
              </div>

              <ul className="space-y-1 text-xs text-graphite-400">
                {sheet.days.map((day) => (
                  <li key={day.id}>
                    <span className="text-graphite-300">{day.label}</span>{" "}
                    <span className="text-graphite-500">· {day.exercises.length} exercício(s)</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex gap-2 pt-2">
                <Button
                  variant="secondary"
                  className="flex-1"
                  onClick={() => navigate(`/fichas/${sheet.id}`)}
                >
                  Ver detalhes
                </Button>
                <Button className="flex-1" loading={copyingId === sheet.id} onClick={() => handleCopy(sheet.id)}>
                  Copiar
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
