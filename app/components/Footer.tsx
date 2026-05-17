import { GitFork } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-accent" />
            <span className="font-semibold tracking-tight text-lg">zure</span>
          </div>
          <p className="mt-2 text-xs text-muted">
            © {new Date().getFullYear()} pamaja. Open source under GPLv2.
          </p>
        </div>
        <div className="flex items-center gap-6 text-xs text-muted">
          <a href="#customizer" className="hover:text-foreground transition">Customize</a>
          <a href="#features" className="hover:text-foreground transition">Features</a>
          <a href="#story" className="hover:text-foreground transition">Story</a>
          <a href="#pricing" className="hover:text-foreground transition">Pricing</a>
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-foreground transition"
          >
            <GitFork className="h-3.5 w-3.5" />
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
