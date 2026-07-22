import type { Exercise } from "@/types";
import { Card, Badge, VideoButton } from "@/components/ui";

export function ExerciseCard({ exercise, onClick }: { exercise: Exercise; onClick?: () => void }) {
  return (
    <Card
      className={`flex h-full flex-col gap-3 ${onClick ? "cursor-pointer transition-colors hover:border-ember-500/50" : ""}`}
      {...(onClick ? { onClick } : {})}
    >
      {exercise.imageUrl ? (
        <img src={exercise.imageUrl} alt={exercise.name} className="h-32 w-full rounded-md object-cover" />
      ) : (
        <div className="flex h-32 w-full items-center justify-center rounded-md bg-graphite-800 text-graphite-600">
          <span className="text-3xl">🏋️</span>
        </div>
      )}

      <div>
        <p className="font-display text-base leading-tight text-graphite-100">{exercise.name}</p>
        <p className="mt-1 line-clamp-2 text-xs text-graphite-400">{exercise.description}</p>
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-1.5">
        <Badge tone="ember">{exercise.primaryMuscleGroup.name}</Badge>
        {exercise.secondaryMuscles.slice(0, 2).map((sm) => (
          <Badge key={sm.muscleGroup.id}>{sm.muscleGroup.name}</Badge>
        ))}
        {exercise.videoUrl ? <VideoButton url={exercise.videoUrl} className="ml-auto" /> : null}
      </div>
    </Card>
  );
}
