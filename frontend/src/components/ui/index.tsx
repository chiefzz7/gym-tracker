import { ReactNode, useEffect } from "react";

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`surface p-5 ${className}`}>{children}</div>;
}

type BadgeTone = "ember" | "steel" | "neutral";

const badgeToneClasses: Record<BadgeTone, string> = {
  ember: "bg-ember-500/15 text-ember-400 border-ember-500/30",
  steel: "bg-steel-500/15 text-steel-300 border-steel-500/30",
  neutral: "bg-graphite-700 text-graphite-300 border-graphite-600",
};

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: BadgeTone }) {
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${badgeToneClasses[tone]}`}>
      {children}
    </span>
  );
}

export function EmptyState({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="surface flex flex-col items-center gap-3 px-6 py-14 text-center">
      <h3 className="font-display text-lg text-graphite-200">{title}</h3>
      {description ? <p className="max-w-sm text-sm text-graphite-400">{description}</p> : null}
      {action}
    </div>
  );
}

// Botão para assistir a execução do exercício no YouTube. Como não temos uma
// base de vídeos verificados por exercício, `videoUrl` normalmente aponta
// para uma busca do YouTube pelo nome do exercício (gerada no seed) — o
// botão funciona igual se um vídeo específico for cadastrado no futuro.
export function VideoButton({ url, className = "" }: { url: string; className?: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      className={`inline-flex items-center gap-1.5 rounded-md border border-graphite-600 bg-graphite-800 px-2.5 py-1 text-xs font-medium text-graphite-200 transition-colors hover:border-ember-500/50 hover:text-ember-400 ${className}`}
    >
      <span aria-hidden>▶</span> Ver vídeo
    </a>
  );
}

export function Modal({
  open,
  onClose,
  title,
  children,
  wide = false,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  wide?: boolean;
}) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-graphite-950/80 px-4 py-10 backdrop-blur-sm">
      <div className={`surface w-full ${wide ? "max-w-2xl" : "max-w-md"} p-6`}>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-display text-lg text-graphite-100">{title}</h2>
          <button
            onClick={onClose}
            className="rounded-md p-1 text-graphite-400 hover:bg-graphite-800 hover:text-graphite-100"
            aria-label="Fechar"
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
