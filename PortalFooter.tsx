import { ArrowUpRight, GraduationCap } from "lucide-react";

const officialCampusUrl = "https://president.ac.id";

export function PortalFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="grid size-9 place-items-center rounded-xl bg-brand-blue-soft text-primary">
            <GraduationCap className="size-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">PresUniv PSDKU Pekanbaru</p>
            <p className="text-xs text-muted-foreground">Student Hub · Ruang belajar dan peluang</p>
          </div>
        </div>
        <a
          href={officialCampusUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-brand-crimson focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
        >
          Website Resmi Kampus
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}