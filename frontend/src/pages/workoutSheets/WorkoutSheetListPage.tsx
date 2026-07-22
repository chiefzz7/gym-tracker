import { FormEvent, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Input";
import { Modal, EmptyState } from "@/components/ui";
import { WorkoutSheetCard } from "@/components/workouts/WorkoutSheetCard";
import { workoutSheetsApi } from "@/api/workoutSheets";
import type { WorkoutSheet, Objective, Level } from "@/types";
import { OBJECTIVE_LABELS, LEVEL_LABELS } from "@/types";

export function WorkoutSheetListPage() {
  const navigate = useNavigate();
  const [sheets, setSheets] = useState<WorkoutSheet[]>([]);
  const [loading, setLoading] = useState(true);
  const [createOpen, setCreateOpen] = useState(false);

  function refresh() {
    setLoading(true);
    workoutSheetsApi
      .listMine()
      .then(setSheets)
      .finally(() => setLoading(false));
  }

  useEffect(refresh, []);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="font-display text-3xl text-graphite-100">Minhas fichas</h1>
          <p className="text-sm text-graphite-400">Suas fichas personalizadas de treino.</p>
        </div>
        <Button onClick={() => setCreateOpen(true)}>+ Nova ficha</Button>
      </div>

      {loading ? (
        <p className="text-graphite-400">Carregando fichas...</p>
      ) : sheets.length === 0 ? (
        <EmptyState
          title="Você ainda não criou nenhuma ficha"
          description="Crie uma ficha do zero ou copie um treino pronto na aba 'Treinos prontos'."
          action={<Button onClick={() => setCreateOpen(true)}>Criar minha primeira ficha</Button>}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sheets.map((sheet) => (
            <WorkoutSheetCard key={sheet.id} sheet={sheet} />
          ))}
        </div>
      )}

      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="Nova ficha de treino">
        <CreateSheetForm
          onCreated={(sheet) => {
            setCreateOpen(false);
            navigate(`/fichas/${sheet.id}`);
          }}
        />
      </Modal>
    </div>
  );
}

function CreateSheetForm({ onCreated }: { onCreated: (sheet: WorkoutSheet) => void }) {
  const [name, setName] = useState("");
  const [objective, setObjective] = useState<Objective>("HIPERTROFIA");
  const [level, setLevel] = useState<Level>("INICIANTE");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const sheet = await workoutSheetsApi.create({ name, objective, level });
      onCreated(sheet);
    } catch (err: any) {
      setError(err?.response?.data?.message ?? "Não foi possível criar a ficha.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input
        label="Nome da ficha"
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Ex: Hipertrofia ABC"
      />
      <Select label="Objetivo" value={objective} onChange={(e) => setObjective(e.target.value as Objective)}>
        {Object.entries(OBJECTIVE_LABELS).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </Select>
      <Select label="Nível" value={level} onChange={(e) => setLevel(e.target.value as Level)}>
        {Object.entries(LEVEL_LABELS).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </Select>
      {error ? <p className="text-sm text-ember-400">{error}</p> : null}
      <Button type="submit" loading={loading} className="w-full">
        Criar ficha e adicionar dias
      </Button>
    </form>
  );
}
