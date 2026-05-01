import { Waves } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-background px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-primary/15 text-primary">
            <Waves className="h-4 w-4" aria-hidden />
          </span>
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              The Aral Sea Project
            </p>
            <p className="text-sm text-foreground">An interactive memorial &amp; call to action.</p>
          </div>
        </div>

        <p className="text-xs text-muted-foreground">
          Sources: NASA Earth Observatory, World Bank, IFAS, UNESCO. Built for educational purposes.
        </p>
      </div>
    </footer>
  )
}
