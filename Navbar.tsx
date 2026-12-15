import { ArrowUpRight, Award, GraduationCap, ListChecks } from "lucide-react";

import type { PortalTab } from "@/routes/index";

interface NavbarProps {
  activeTab: PortalTab;
  onTabChange: (tab: PortalTab) => void;
}

const officialCampusUrl = "https://president.ac.id";

export function Navbar({ activeTab, onTabChange }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-primary-foreground/10 bg-primary text-primary-foreground shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-20 flex-wrap items-center justify-between gap-4 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="grid size-11 shrink-0 place-items-center rounded-2xl bg-primary-foreground/10 text-primary-foreground ring-1 ring-primary-foreground/15">
              <GraduationCap className="size-6" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold tracking-wide sm:text-base">President University</p>
              <p className="truncate text-[11px] font-medium uppercase tracking-[0.16em] text-primary-foreground/65">
                PSDKU Pekanbaru · Student Hub
              </p>
            </div>
          </div>

          <a
            href={officialCampusUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-primary-foreground/20 bg-primary-foreground/10 px-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/15 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary-foreground"
          >
            <span className="hidden sm:inline">Website Resmi Kampus</span>
            <span className="sm:hidden">Website Kampus</span>
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <nav className="-mb-px flex gap-2 overflow-x-auto" aria-label="Navigasi student hub" role="tablist">
          <button
            id="tab-deadlines"
            type="button"
            role="tab"
            aria-selected={activeTab === "deadlines"}
            aria-controls="deadline-panel"
            onClick={() => onTabChange("deadlines")}
            className={`inline-flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-foreground ${
              activeTab === "deadlines"
                ? "border-brand-crimson bg-primary-foreground/10 text-primary-foreground"
                : "border-transparent text-primary-foreground/65 hover:border-primary-foreground/30 hover:text-primary-foreground"
            }`}
          >
            <ListChecks className="size-4" aria-hidden="true" />
            Deadline Tugas
          </button>
          <button
            id="tab-scholarships"
            type="button"
            role="tab"
            aria-selected={activeTab === "scholarships"}
            aria-controls="scholarship-panel"
            onClick={() => onTabChange("scholarships")}
            className={`inline-flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-foreground ${
              activeTab === "scholarships"
                ? "border-brand-crimson bg-primary-foreground/10 text-primary-foreground"
                : "border-transparent text-primary-foreground/65 hover:border-primary-foreground/30 hover:text-primary-foreground"
            }`}
          >
            <Award className="size-4" aria-hidden="true" />
            Info Beasiswa
          </button>
        </nav>
      </div>
    </header>
  );
}