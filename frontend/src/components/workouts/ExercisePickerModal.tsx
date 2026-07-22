import { FormEvent, useEffect, useState } from "react";
import { Modal, Badge, VideoButton } from "@/components/ui";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { exercisesApi } from "@/api/exercises";
import type { Exercise, WorkoutExercise } from "@/types";
import type { WorkoutExerciseInput } from "@/api/workoutSheets";

export function ExercisePickerModal({
  open,
  onClose,
  onSubmit,
  initial,
}: {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: WorkoutExerciseInput) => Promise<void>;
  initial?: WorkoutExercise; // se presente, é edição
}) {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [search, setSearch] = useState("");
  const [exerciseId, setExerciseId] = useState(initial?.exerciseId ?? "");
  const [sets, setSets] = useState(initial?.sets ?? 3);
  const [repsMin, setRepsMin] = useState(initial?.repsMin ?? 8);
  const [repsMax, setRepsMax] = useState(initial?.repsMax ?? 12);
  const [restSeconds, setRestSeconds] = useState(initial?.restSeconds ?? 60);
  const [loadKg, setLoadKg] = useState<string>(initial?.loadKg?.toString() ?? "");
  const [notes, setNotes] = useState(initial?.notes ?? "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      exercisesApi.list({ search: search || undefined }).then(setExercises);
    }
  }, [open, search]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!exerciseId) {
      setError("Selecione um exercício.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await onSubmit({
        exerciseId,
        sets,
        repsMin,
        repsMax,
        restSeconds,
        loadKg: loadKg ? Number(loadKg) : null,
        notes: notes || null,
      });
    } catch (err: any) {
      setError(err?.response?.data?.message ?? "Não foi possível salvar o exercício.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal open={open} onClose={onClose} title={initial ? "Editar exercício do treino" : "Adicionar exercício"} wide>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {!initial ? (
          <div>
            <Input placeholder="Buscar exercício..." value={search} onChange={(e) => setSearch(e.target.value)} />
            <div className="mt-3 max-h-52 overflow-y-auto rounded-md border border-graphite-700">
              {exercises.map((ex) => (
                <button
                  type="button"
                  key={ex.id}
                  onClick={() => setExerciseId(ex.id)}
                  className={`flex w-full items-center justify-between border-b border-graphite-800 px-3 py-2.5 text-left text-sm last:border-0 ${
                    exerciseId === ex.id ? "bg-ember-500/10" : "hover:bg-graphite-800"
                  }`}
                >
                  <span className="text-graphite-100">{ex.name}</span>
                  <span className="flex items-center gap-2">
                    <Badge tone="ember">{ex.primaryMuscleGroup.name}</Badge>
                    {ex.videoUrl ? <VideoButton url={ex.videoUrl} /> : null}
                  </span>
                </button>
              ))}
              {exercises.length === 0 ? (
                <p className="px-3 py-4 text-center text-xs text-graphite-500">Nenhum exercício encontrado.</p>
              ) : null}
            </div>
          </div>
        ) : (
          <p className="flex items-center gap-3 text-sm text-graphite-300">
            Exercício: <span className="font-semibold text-graphite-100">{initial.exercise.name}</span>
            {initial.exercise.videoUrl ? <VideoButton url={initial.exercise.videoUrl} /> : null}
          </p>
        )}

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Input
            label="Séries"
            type="number"
            min={1}
            required
            value={sets}
            onChange={(e) => setSets(Number(e.target.value))}
          />
          <Input
            label="Reps mín."
            type="number"
            min={1}
            required
            value={repsMin}
            onChange={(e) => setRepsMin(Number(e.target.value))}
          />
          <Input
            label="Reps máx."
            type="number"
            min={1}
            required
            value={repsMax}
            onChange={(e) => setRepsMax(Number(e.target.value))}
          />
          <Input
            label="Descanso (s)"
            type="number"
            min={0}
            required
            value={restSeconds}
            onChange={(e) => setRestSeconds(Number(e.target.value))}
          />
        </div>

        <Input
          label="Carga sugerida (kg) — opcional"
          type="number"
          min={0}
          step="0.5"
          value={loadKg}
          onChange={(e) => setLoadKg(e.target.value)}
          placeholder="Ex: 30"
        />

        <Textarea
          label="Observações (opcional)"
          value={notes ?? ""}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Ex: cadência controlada, pegada aberta..."
        />

        {error ? <p className="text-sm text-ember-400">{error}</p> : null}

        <Button type="submit" loading={loading} className="w-full">
          {initial ? "Salvar alterações" : "Adicionar ao treino"}
        </Button>
      </form>
    </Modal>
  );
}

// Select não usado diretamente aqui, mas mantido para futura extensão
// (ex: seleção de unidade de carga lb/kg).
void Select;
