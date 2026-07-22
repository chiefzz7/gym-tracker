import { FormEvent, useState } from "react";
import { Input, Textarea, Select } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import type { Exercise, MuscleGroup } from "@/types";
import type { ExerciseInput } from "@/api/exercises";

export function ExerciseForm({
  muscleGroups,
  initial,
  onSubmit,
  submitLabel = "Salvar exercício",
}: {
  muscleGroups: MuscleGroup[];
  initial?: Exercise;
  onSubmit: (data: ExerciseInput) => Promise<void>;
  submitLabel?: string;
}) {
  const [name, setName] = useState(initial?.name ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [howTo, setHowTo] = useState(initial?.howTo ?? "");
  const [primaryMuscleGroupId, setPrimaryMuscleGroupId] = useState(
    initial?.primaryMuscleGroupId ?? muscleGroups[0]?.id ?? ""
  );
  const [secondaryIds, setSecondaryIds] = useState<string[]>(
    initial?.secondaryMuscles.map((s) => s.muscleGroup.id) ?? []
  );
  const [imageUrl, setImageUrl] = useState(initial?.imageUrl ?? "");
  const [videoUrl, setVideoUrl] = useState(initial?.videoUrl ?? "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function toggleSecondary(id: string) {
    setSecondaryIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await onSubmit({
        name,
        description,
        howTo,
        primaryMuscleGroupId,
        secondaryMuscleGroupIds: secondaryIds.filter((id) => id !== primaryMuscleGroupId),
        imageUrl: imageUrl || null,
        videoUrl: videoUrl || null,
      });
    } catch (err: any) {
      setError(err?.response?.data?.message ?? "Não foi possível salvar o exercício.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input label="Nome" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex: Supino reto com barra" />

      <Select
        label="Grupo muscular principal"
        required
        value={primaryMuscleGroupId}
        onChange={(e) => setPrimaryMuscleGroupId(e.target.value)}
      >
        {muscleGroups.map((mg) => (
          <option key={mg.id} value={mg.id}>
            {mg.name}
          </option>
        ))}
      </Select>

      <div>
        <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-graphite-400">
          Músculos secundários (opcional)
        </p>
        <div className="flex flex-wrap gap-2">
          {muscleGroups
            .filter((mg) => mg.id !== primaryMuscleGroupId)
            .map((mg) => (
              <button
                type="button"
                key={mg.id}
                onClick={() => toggleSecondary(mg.id)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  secondaryIds.includes(mg.id)
                    ? "border-steel-500 bg-steel-500/15 text-steel-300"
                    : "border-graphite-600 text-graphite-400 hover:border-graphite-500"
                }`}
              >
                {mg.name}
              </button>
            ))}
        </div>
      </div>

      <Textarea
        label="Descrição"
        required
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Para que serve este exercício"
      />
      <Textarea
        label="Como executar"
        required
        value={howTo}
        onChange={(e) => setHowTo(e.target.value)}
        placeholder="Passo a passo de execução"
      />

      <Input
        label="URL da imagem (opcional)"
        hint="Preparado para receber mídia no futuro"
        value={imageUrl}
        onChange={(e) => setImageUrl(e.target.value)}
        placeholder="https://..."
      />
      <Input
        label="URL do vídeo (opcional)"
        value={videoUrl}
        onChange={(e) => setVideoUrl(e.target.value)}
        placeholder="https://..."
      />

      {error ? <p className="text-sm text-ember-400">{error}</p> : null}

      <Button type="submit" loading={loading} className="w-full">
        {submitLabel}
      </Button>
    </form>
  );
}
