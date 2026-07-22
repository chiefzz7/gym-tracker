import { ReactNode } from "react";

export function AuthLayout({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return (
    <div className="grid min-h-screen grid-cols-1 md:grid-cols-2">
      <div className="relative hidden flex-col justify-between overflow-hidden bg-graphite-900 p-12 md:flex">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, theme(colors.graphite.100) 0, theme(colors.graphite.100) 1px, transparent 1px, transparent 14px)",
          }}
        />
        <p className="font-display text-2xl text-graphite-100">
          GYM<span className="text-ember-500">.</span>TRACKER
        </p>

        <div className="relative">
          <p className="font-display text-4xl leading-tight text-graphite-100">
            Monte a ficha.
            <br />
            Registre a carga.
            <br />
            <span className="text-ember-500">Veja a evolução.</span>
          </p>
          <p className="mt-4 max-w-sm text-sm text-graphite-400">
            Fichas por dia da semana, biblioteca de exercícios por grupo muscular e histórico de cargas — tudo em
            um só lugar.
          </p>
        </div>

        <p className="relative text-xs text-graphite-600">Hipertrofia · Força · Resistência · Emagrecimento</p>
      </div>

      <div className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          <h1 className="font-display text-2xl text-graphite-100">{title}</h1>
          <p className="mt-1 mb-8 text-sm text-graphite-400">{subtitle}</p>
          {children}
        </div>
      </div>
    </div>
  );
}
