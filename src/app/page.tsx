import { Caption } from "@/components/ui/Caption";
import { Panel } from "@/components/ui/Panel";

export default function HomePage() {
  return (
    <main className="flex flex-1 items-center justify-center">
      <Panel
        aria-labelledby="page-title"
        className="flex w-full flex-col items-center gap-6 p-gutter text-center"
      >
        <h1 id="page-title" className="font-display text-panel-title uppercase">
          Fractured
        </h1>
        <Caption tone="crimson">Portfólio em construção</Caption>
      </Panel>
    </main>
  );
}
