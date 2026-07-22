import { Link } from "react-router-dom";
import { Card, Badge } from "@/components/ui";
import type { WorkoutSheet } from "@/types";
import { OBJECTIVE_LABELS, LEVEL_LABELS } from "@/types";

export function WorkoutSheetCard({ sheet, footer }: { sheet: WorkoutSheet; footer?: React.ReactNode }) {
  return (
    <Card className="flex h-full flex-col gap-3">
      <Link to={`/fichas/${sheet.id}`} className="flex flex-1 flex-col gap-3">
        <p className="font-display text-lg text-graphite-100">{sheet.name}</p>
        <div className="flex flex-wrap gap-2">
          <Badge tone="ember">{OBJECTIVE_LABELS[sheet.objective]}</Badge>
          <Badge>{LEVEL_LABELS[sheet.level]}</Badge>
        </div>
        <ul className="mt-1 space-y-1 text-xs text-graphite-400">
          {sheet.days.slice(0, 4).map((day) => (
            <li key={day.id}>
              <span className="text-graphite-300">{day.label}</span>
            </li>
          ))}
          {sheet.days.length === 0 ? <li>Nenhum dia configurado ainda</li> : null}
        </ul>
      </Link>
      {footer}
    </Card>
  );
}
