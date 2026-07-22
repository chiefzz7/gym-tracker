import { useEffect, useMemo, useState } from "react";
import { Badge, Card, EmptyState } from "@/components/ui";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Input";
import { historyApi, type ExerciseEvolutionPoint } from "@/api/history";
import type { TrainingHistory } from "@/types";
import { WEEKDAY_LABELS } from "@/types";

export function HistoryPage() {
  const [history, setHistory] = useState<TrainingHistory[]>([]);
  const [loading, setLoading] = useState(true);

  function refresh() {
    setLoading(true);
    historyApi
      .list()
      .then(setHistory)
      .finally(() => setLoading(false));
  }

  useEffect(refresh, []);

  async function handleRemove(id: string) {
    if (!confirm("Remover este registro do histórico?")) return;
    await historyApi.remove(id);
    refresh();
  }

  // Lista única de exercícios já registrados alguma vez, para alimentar o
  // seletor de evolução.
  const trainedExercises = useMemo(() => {
    const map = new Map<string, string>();
    history.forEach((h) => h.exercises.forEach((e) => map.set(e.exerciseId, e.exercise.name)));
    return Array.from(map.entries()).map(([id, name]) => ({ id, name }));
  }, [history]);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-display text-3xl text-graphite-100">Histórico de treinos</h1>
        <p className="text-sm text-graphite-400">
          Treinos realizados e cargas registradas. Para registrar um novo treino, abra uma ficha e use "Registrar
          execução" em um dos dias.
        </p>
      </div>

      <EvolutionSection exercises={trainedExercises} />

      <section>
        <h2 className="mb-3 font-display text-lg text-graphite-200">Treinos realizados</h2>

        {loading ? (
          <p className="text-graphite-400">Carregando histórico...</p>
        ) : history.length === 0 ? (
          <EmptyState
            title="Nenhum treino registrado ainda"
            description="Assim que você registrar a execução de um dia de treino, ele aparecerá aqui."
          />
        ) : (
          <div className="flex flex-col gap-4">
            {history.map((h) => (
              <Card key={h.id}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-graphite-100">
                      {h.workoutDay ? `${WEEKDAY_LABELS[h.workoutDay.weekday]} · ${h.workoutDay.label}` : "Treino livre"}
                    </p>
                    <p className="text-xs text-graphite-500">
                      {new Date(h.performedAt).toLocaleDateString("pt-BR", {
                        day: "2-digit",
                        month: "long",
                        year: "numeric",
                      })}
                      {h.workoutSheet ? ` · ${h.workoutSheet.name}` : ""}
                    </p>
                  </div>
                  <Button variant="ghost" onClick={() => handleRemove(h.id)}>
                    Remover
                  </Button>
                </div>

                <ul className="mt-4 flex flex-col gap-2">
                  {h.exercises.map((ex) => (
                    <li key={ex.id} className="rounded-md bg-graphite-800/60 px-3 py-2">
                      <p className="text-sm font-medium text-graphite-100">{ex.exercise.name}</p>
                      <div className="mt-1 flex flex-wrap gap-1.5">
                        {ex.sets.map((s) => (
                          <Badge key={s.id} tone="steel">
                            {s.reps}x {s.loadKg}kg
                          </Badge>
                        ))}
                      </div>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function EvolutionSection({ exercises }: { exercises: { id: string; name: string }[] }) {
  const [exerciseId, setExerciseId] = useState("");
  const [points, setPoints] = useState<ExerciseEvolutionPoint[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (exercises.length > 0 && !exerciseId) {
      setExerciseId(exercises[0].id);
    }
  }, [exercises, exerciseId]);

  useEffect(() => {
    if (!exerciseId) return;
    setLoading(true);
    historyApi
      .evolution(exerciseId)
      .then(setPoints)
      .finally(() => setLoading(false));
  }, [exerciseId]);

  if (exercises.length === 0) return null;

  const maxLoad = Math.max(1, ...points.map((p) => p.maxLoadKg));

  return (
    <section>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-lg text-graphite-200">Evolução de carga</h2>
        <Select value={exerciseId} onChange={(e) => setExerciseId(e.target.value)} className="max-w-xs">
          {exercises.map((ex) => (
            <option key={ex.id} value={ex.id}>
              {ex.name}
            </option>
          ))}
        </Select>
      </div>

      <Card>
        {loading ? (
          <p className="text-sm text-graphite-400">Carregando evolução...</p>
        ) : points.length === 0 ? (
          <p className="text-sm text-graphite-500">Nenhum registro ainda para este exercício.</p>
        ) : (
          <div className="flex items-end gap-3 overflow-x-auto pb-2">
            {points.map((p, i) => (
              <div key={i} className="flex w-14 shrink-0 flex-col items-center gap-1.5">
                <span className="font-mono text-xs text-graphite-300">{p.maxLoadKg}kg</span>
                <div className="flex h-32 w-full items-end rounded bg-graphite-800">
                  <div
                    className="w-full rounded bg-gradient-to-t from-ember-600 to-ember-400"
                    style={{ height: `${Math.max(6, (p.maxLoadKg / maxLoad) * 100)}%` }}
                  />
                </div>
                <span className="text-center text-[10px] leading-tight text-graphite-500">
                  {new Date(p.date).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })}
                </span>
              </div>
            ))}
          </div>
        )}
        <p className="mt-3 text-xs text-graphite-500">Carga máxima registrada por sessão, em ordem cronológica.</p>
      </Card>
    </section>
  );
}
