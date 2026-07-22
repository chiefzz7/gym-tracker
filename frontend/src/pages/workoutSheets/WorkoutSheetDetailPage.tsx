import { FormEvent, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Input";
import { Badge, Card, EmptyState, Modal, VideoButton } from "@/components/ui";
import { ExercisePickerModal } from "@/components/workouts/ExercisePickerModal";
import { workoutSheetsApi } from "@/api/workoutSheets";
import { historyApi } from "@/api/history";
import { getErrorMessage } from "@/api/client";
import type { WorkoutDay, WorkoutExercise, WorkoutSheet, Weekday } from "@/types";
import { OBJECTIVE_LABELS, LEVEL_LABELS, WEEKDAY_LABELS, WEEKDAY_ORDER } from "@/types";

export function WorkoutSheetDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [sheet, setSheet] = useState<WorkoutSheet | null>(null);
  const [loading, setLoading] = useState(true);
  const [addDayOpen, setAddDayOpen] = useState(false);
  const [exerciseModal, setExerciseModal] = useState<{ dayId: string; exercise?: WorkoutExercise } | null>(null);
  const [logDay, setLogDay] = useState<WorkoutDay | null>(null);

  function refresh() {
    if (!id) return;
    setLoading(true);
    workoutSheetsApi
      .getById(id)
      .then(setSheet)
      .finally(() => setLoading(false));
  }

  useEffect(refresh, [id]);

  async function handleDeleteSheet() {
    if (!sheet || !confirm(`Excluir a ficha "${sheet.name}"? Essa ação não pode ser desfeita.`)) return;
    await workoutSheetsApi.remove(sheet.id);
    navigate("/fichas");
  }

  async function handleCopy() {
    if (!sheet) return;
    const copy = await workoutSheetsApi.copy(sheet.id);
    navigate(`/fichas/${copy.id}`);
  }

  async function handleRemoveDay(dayId: string) {
    if (!sheet || !confirm("Remover este dia e todos os seus exercícios?")) return;
    await workoutSheetsApi.removeDay(sheet.id, dayId);
    refresh();
  }

  async function handleRemoveExercise(dayId: string, weId: string) {
    if (!sheet || !confirm("Remover este exercício do dia?")) return;
    await workoutSheetsApi.removeExercise(sheet.id, dayId, weId);
    refresh();
  }

  if (loading) return <p className="text-graphite-400">Carregando ficha...</p>;
  if (!sheet) return <EmptyState title="Ficha não encontrada" />;

  const isOwned = !sheet.isSystem;
  const days = [...sheet.days].sort((a, b) => WEEKDAY_ORDER.indexOf(a.weekday) - WEEKDAY_ORDER.indexOf(b.weekday));

  return (
    <div className="flex flex-col gap-6">
      <Link to={sheet.isSystem ? "/treinos-prontos" : "/fichas"} className="text-xs text-graphite-500 hover:text-graphite-300">
        ← Voltar
      </Link>

      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
        <div>
          <div className="flex items-center gap-2">
            {sheet.isSystem ? <span className="text-ember-500">★</span> : null}
            <h1 className="font-display text-3xl text-graphite-100">{sheet.name}</h1>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            <Badge tone="ember">{OBJECTIVE_LABELS[sheet.objective]}</Badge>
            <Badge>{LEVEL_LABELS[sheet.level]}</Badge>
            {sheet.isSystem ? <Badge tone="steel">Treino pronto · somente leitura</Badge> : null}
          </div>
        </div>

        <div className="flex gap-2">
          {sheet.isSystem ? (
            <Button onClick={handleCopy}>Copiar para editar</Button>
          ) : (
            <>
              <Button variant="secondary" onClick={() => setAddDayOpen(true)}>
                + Adicionar dia
              </Button>
              <Button variant="danger" onClick={handleDeleteSheet}>
                Excluir ficha
              </Button>
            </>
          )}
        </div>
      </div>

      {days.length === 0 ? (
        <EmptyState
          title="Nenhum dia configurado"
          description={isOwned ? "Adicione dias da semana e monte os exercícios de cada um." : "Esta ficha ainda não tem dias configurados."}
          action={isOwned ? <Button onClick={() => setAddDayOpen(true)}>+ Adicionar primeiro dia</Button> : undefined}
        />
      ) : (
        <div className="flex flex-col gap-5">
          {days.map((day) => (
            <Card key={day.id} className="p-0">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-graphite-700 px-5 py-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-steel-400">
                    {WEEKDAY_LABELS[day.weekday]}
                  </p>
                  <p className="font-display text-lg text-graphite-100">{day.label}</p>
                </div>
                <div className="flex gap-2">
                  {isOwned ? (
                    <>
                      <Button variant="secondary" onClick={() => setExerciseModal({ dayId: day.id })}>
                        + Exercício
                      </Button>
                      {day.exercises.length > 0 ? (
                        <Button onClick={() => setLogDay(day)}>Registrar execução</Button>
                      ) : null}
                      <Button variant="danger" onClick={() => handleRemoveDay(day.id)}>
                        Remover dia
                      </Button>
                    </>
                  ) : null}
                </div>
              </div>

              {day.exercises.length === 0 ? (
                <p className="px-5 py-6 text-sm text-graphite-500">Nenhum exercício adicionado a este dia ainda.</p>
              ) : (
                <ul className="divide-y divide-graphite-800">
                  {day.exercises.map((we) => (
                    <li key={we.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-semibold text-graphite-100">{we.exercise.name}</p>
                          {we.exercise.videoUrl ? <VideoButton url={we.exercise.videoUrl} /> : null}
                        </div>
                        <p className="mt-1 font-mono text-xs text-graphite-400">
                          {we.sets}x{we.repsMin}-{we.repsMax} · descanso {we.restSeconds}s
                          {we.loadKg ? ` · ${we.loadKg}kg` : ""}
                        </p>
                        {we.notes ? <p className="mt-1 text-xs text-graphite-500">{we.notes}</p> : null}
                      </div>
                      {isOwned ? (
                        <div className="flex gap-2">
                          <Button variant="ghost" onClick={() => setExerciseModal({ dayId: day.id, exercise: we })}>
                            Editar
                          </Button>
                          <Button variant="ghost" onClick={() => handleRemoveExercise(day.id, we.id)}>
                            Remover
                          </Button>
                        </div>
                      ) : null}
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          ))}
        </div>
      )}

      <Modal open={addDayOpen} onClose={() => setAddDayOpen(false)} title="Adicionar dia de treino">
        <AddDayForm
          existingWeekdays={days.map((d) => d.weekday)}
          onSubmit={async (data) => {
            await workoutSheetsApi.addDay(sheet.id, data);
            setAddDayOpen(false);
            refresh();
          }}
        />
      </Modal>

      {exerciseModal ? (
        <ExercisePickerModal
          open={!!exerciseModal}
          onClose={() => setExerciseModal(null)}
          initial={exerciseModal.exercise}
          onSubmit={async (data) => {
            if (exerciseModal.exercise) {
              await workoutSheetsApi.updateExercise(sheet.id, exerciseModal.dayId, exerciseModal.exercise.id, data);
            } else {
              await workoutSheetsApi.addExercise(sheet.id, exerciseModal.dayId, data);
            }
            setExerciseModal(null);
            refresh();
          }}
        />
      ) : null}

      {logDay ? (
        <LogWorkoutModal
          day={logDay}
          sheetId={sheet.id}
          onClose={() => setLogDay(null)}
          onLogged={() => {
            setLogDay(null);
            navigate("/historico");
          }}
        />
      ) : null}
    </div>
  );
}

function AddDayForm({
  existingWeekdays,
  onSubmit,
}: {
  existingWeekdays: Weekday[];
  onSubmit: (data: { weekday: Weekday; label: string }) => Promise<void>;
}) {
  const availableWeekdays = WEEKDAY_ORDER.filter((w) => !existingWeekdays.includes(w));
  const [weekday, setWeekday] = useState<Weekday>(availableWeekdays[0] ?? "SEGUNDA");
  const [label, setLabel] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await onSubmit({ weekday, label });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Select label="Dia da semana" value={weekday} onChange={(e) => setWeekday(e.target.value as Weekday)}>
        {WEEKDAY_ORDER.map((w) => (
          <option key={w} value={w}>
            {WEEKDAY_LABELS[w]}
          </option>
        ))}
      </Select>
      <Input
        label="Grupo muscular do dia"
        required
        placeholder="Ex: Peito + Tríceps"
        value={label}
        onChange={(e) => setLabel(e.target.value)}
      />
      {error ? <p className="text-sm text-ember-400">{error}</p> : null}
      <Button type="submit" loading={loading} className="w-full">
        Adicionar dia
      </Button>
    </form>
  );
}

// Registra a execução de um dia de treino: para cada exercício planejado,
// o usuário informa quantas séries realmente fez, com reps e carga por
// série — isso alimenta o histórico e os gráficos de evolução.
function LogWorkoutModal({
  day,
  sheetId,
  onClose,
  onLogged,
}: {
  day: WorkoutDay;
  sheetId: string;
  onClose: () => void;
  onLogged: () => void;
}) {
  const [values, setValues] = useState(() =>
    day.exercises.map((we) => ({
      exerciseId: we.exerciseId,
      workoutExerciseId: we.id,
      name: we.exercise.name,
      sets: Array.from({ length: we.sets }, () => ({ reps: we.repsMin, loadKg: we.loadKg ?? 0 })),
    }))
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function updateSet(exIndex: number, setIndex: number, field: "reps" | "loadKg", value: number) {
    setValues((prev) => {
      const copy = [...prev];
      const sets = [...copy[exIndex].sets];
      sets[setIndex] = { ...sets[setIndex], [field]: value };
      copy[exIndex] = { ...copy[exIndex], sets };
      return copy;
    });
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await historyApi.create({
        workoutSheetId: sheetId,
        workoutDayId: day.id,
        exercises: values.map((v) => ({
          exerciseId: v.exerciseId,
          workoutExerciseId: v.workoutExerciseId,
          sets: v.sets.map((s, i) => ({ setNumber: i + 1, reps: s.reps, loadKg: s.loadKg })),
        })),
      });
      onLogged();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal open onClose={onClose} title={`Registrar execução — ${day.label}`} wide>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="max-h-[50vh] overflow-y-auto pr-1">
          {values.map((v, exIndex) => (
            <div key={v.workoutExerciseId} className="mb-4 border-b border-graphite-800 pb-4 last:border-0">
              <p className="mb-2 text-sm font-semibold text-graphite-100">{v.name}</p>
              <div className="flex flex-col gap-2">
                {v.sets.map((s, setIndex) => (
                  <div key={setIndex} className="flex items-center gap-2">
                    <span className="w-14 shrink-0 font-mono text-xs text-graphite-500">Série {setIndex + 1}</span>
                    <Input
                      type="number"
                      min={0}
                      value={s.reps}
                      onChange={(e) => updateSet(exIndex, setIndex, "reps", Number(e.target.value))}
                      placeholder="Reps"
                    />
                    <Input
                      type="number"
                      min={0}
                      step="0.5"
                      value={s.loadKg}
                      onChange={(e) => updateSet(exIndex, setIndex, "loadKg", Number(e.target.value))}
                      placeholder="Carga (kg)"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        {error ? <p className="text-sm text-ember-400">{error}</p> : null}
        <Button type="submit" loading={loading} className="w-full">
          Salvar treino no histórico
        </Button>
      </form>
    </Modal>
  );
}
