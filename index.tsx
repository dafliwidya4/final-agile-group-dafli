import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { DeadlineTracker } from "@/components/DeadlineTracker";
import { Navbar } from "@/components/Navbar";
import { PortalFooter } from "@/components/PortalFooter";
import { ScholarshipBoard } from "@/components/ScholarshipBoard";

export type PortalTab = "deadlines" | "scholarships";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "PresUniv PSDKU Pekanbaru - Student Hub" },
      {
        name: "description",
        content: "Kelola deadline tugas dan temukan informasi beasiswa untuk mahasiswa PSDKU Pekanbaru.",
      },
      { property: "og:title", content: "PresUniv PSDKU Pekanbaru - Student Hub" },
      {
        property: "og:description",
        content: "Kelola deadline tugas dan temukan informasi beasiswa untuk mahasiswa PSDKU Pekanbaru.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function Index() {
  const [activeTab, setActiveTab] = useState<PortalTab>("deadlines");
  const todayLabel = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="mx-auto w-full max-w-7xl px-4 pb-14 pt-8 sm:px-6 lg:px-8">
        <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-brand-crimson">
              <span className="size-2 rounded-full bg-brand-crimson" aria-hidden="true" />
              Student Hub · PSDKU Pekanbaru
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              Halo, Mahasiswa! <span aria-hidden="true">👋</span>
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
              Atur tugas kuliah dan temukan peluang beasiswa dalam satu tempat.
            </p>
          </div>
          <div className="flex w-fit items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-sm">
            <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-blue-soft text-primary">
              <span className="text-lg font-bold" aria-hidden="true">{new Date().getDate()}</span>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Hari ini</p>
              <p className="text-sm font-semibold capitalize text-foreground">{todayLabel}</p>
            </div>
          </div>
        </header>

        <section
          id="deadline-panel"
          role="tabpanel"
          aria-labelledby="tab-deadlines"
          hidden={activeTab !== "deadlines"}
        >
          <DeadlineTracker />
        </section>
        <section
          id="scholarship-panel"
          role="tabpanel"
          aria-labelledby="tab-scholarships"
          hidden={activeTab !== "scholarships"}
        >
          <ScholarshipBoard />
        </section>
      </main>

      <PortalFooter />
    </div>
  );
}
