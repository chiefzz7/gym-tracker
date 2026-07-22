import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Input";
import { Modal, EmptyState, Badge, VideoButton } from "@/components/ui";
import { ExerciseCard } from "@/components/exercises/ExerciseCard";
import { ExerciseForm } from "@/components/exercises/ExerciseForm";
import { exercisesApi, muscleGroupsApi } from "@/api/exercises";
import type { Exercise, MuscleGroup } from "@/types";

export function ExerciseLibraryPage() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [muscleGroups, setMuscleGroups] = useState<MuscleGroup[]>([]);
  const [search, setSearch] = useState("");
  const [muscleGroupId, setMuscleGroupId] = useState("");
  const [loading, setLoading] = useState(true);
  const [createOpen, setCreateOpen] = useState(false);
  const [detail, setDetail] = useState<Exercise | null>(null);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    muscleGroupsApi.list().then(setMuscleGroups);
  }, []);

  useEffect(() => {
    setLoading(true);
    const timeout = setTimeout(() => {
      exercisesApi
        .list({ search: search || undefined, muscleGroupId: muscleGroupId || undefined })
        .then(setExercises)
        .finally(() => setLoading(false));
    }, 250); // debounce simples da busca
    return () => clearTimeout(timeout);
  }, [search, muscleGroupId]);

  async function refresh() {
    const list = await exercisesApi.list({ search: search || undefined, muscleGroupId: muscleGroupId || undefined });
    setExercises(list);
  }

  async function handleDelete(id: string) {
    if (!confirm("Remover este exercício da biblioteca?")) return;
    await exercisesApi.remove(id);
    setDetail(null);
    refresh();
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="font-display text-3xl text-graphite-100">Biblioteca de exercícios</h1>
          <p className="text-sm text-graphite-400">Cadastre e organize exercícios por grupo muscular.</p>
        </div>
        <Button onClick={() => setCreateOpen(true)}>+ Novo exercício</Button>
      </div>

      <div className="flex flex-col gap-3 md:flex-row">
        <Input
          placeholder="Buscar exercício..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="md:max-w-xs"
        />
        <Select value={muscleGroupId} onChange={(e) => setMuscleGroupId(e.target.value)} className="md:max-w-xs">
          <option value="">Todos os grupos musculares</option>
          {muscleGroups.map((mg) => (
            <option key={mg.id} value={mg.id}>
              {mg.name}
            </option>
          ))}
        </Select>
      </div>

      {loading ? (
        <p className="text-graphite-400">Carregando exercícios...</p>
      ) : exercises.length === 0 ? (
        <EmptyState title="Nenhum exercício encontrado" description="Ajuste os filtros ou cadastre um novo exercício." />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {exercises.map((ex) => (
            <ExerciseCard key={ex.id} exercise={ex} onClick={() => setDetail(ex)} />
          ))}
        </div>
      )}

      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="Novo exercício" wide>
        <ExerciseForm
          muscleGroups={muscleGroups}
          onSubmit={async (data) => {
            await exercisesApi.create(data);
            setCreateOpen(false);
            refresh();
          }}
        />
      </Modal>

      <Modal open={!!detail && !editing} onClose={() => setDetail(null)} title={detail?.name ?? ""} wide>
        {detail ? (
          <div className="flex flex-col gap-4">
            {detail.imageUrl ? (
              <img src={detail.imageUrl} alt={detail.name} className="max-h-56 w-full rounded-md object-cover" />
            ) : null}
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="ember">{detail.primaryMuscleGroup.name}</Badge>
              {detail.secondaryMuscles.map((sm) => (
                <Badge key={sm.muscleGroup.id}>{sm.muscleGroup.name}</Badge>
              ))}
              {detail.videoUrl ? <VideoButton url={detail.videoUrl} className="ml-auto" /> : null}
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-graphite-500">Descrição</p>
              <p className="mt-1 text-sm text-graphite-300">{detail.description}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-graphite-500">Como executar</p>
              <p className="mt-1 whitespace-pre-line text-sm text-graphite-300">{detail.howTo}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => setEditing(true)}>
                Editar
              </Button>
              <Button variant="danger" onClick={() => handleDelete(detail.id)}>
                Remover
              </Button>
            </div>
          </div>
        ) : null}
      </Modal>

      <Modal open={!!detail && editing} onClose={() => setEditing(false)} title={`Editar: ${detail?.name ?? ""}`} wide>
        {detail ? (
          <ExerciseForm
            muscleGroups={muscleGroups}
            initial={detail}
            submitLabel="Salvar alterações"
            onSubmit={async (data) => {
              await exercisesApi.update(detail.id, data);
              setEditing(false);
              setDetail(null);
              refresh();
            }}
          />
        ) : null}
      </Modal>
    </div>
  );
}
