import { useMemo, useState } from "react";
import { ArrowRight, Award, Bookmark, Check, ExternalLink, GraduationCap, Search } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type ScholarshipCategory = "Internal PresUniv" | "Pemerintah" | "Swasta";

interface Scholarship {
  id: string;
  name: string;
  category: ScholarshipCategory;
  summary: string;
  benefit: string;
  minimumGpa: string;
  eligibility: string;
  accent: string;
}

const categories = ["Semua", "Internal PresUniv", "Pemerintah", "Swasta"] as const;
type CategoryFilter = (typeof categories)[number];

const scholarshipList: Scholarship[] = [
  {
    id: "jababeka",
    name: "Jababeka Scholarship",
    category: "Internal PresUniv",
    summary: "Dukungan biaya pendidikan bagi calon mahasiswa berprestasi di President University.",
    benefit: "Subsidi biaya kuliah berdasarkan peringkat seleksi.",
    minimumGpa: "IPK minimum 3,50 untuk penerima Rank-1 selama studi. Jalur pendaftaran menggunakan penilaian rapor atau tes masuk.",
    eligibility: "Calon mahasiswa baru; kategori dan besaran beasiswa mengikuti jalur seleksi yang dipilih.",
    accent: "bg-brand-blue-soft text-primary",
  },
  {
    id: "presuniv-merit",
    name: "PresUniv Merit",
    category: "Internal PresUniv",
    summary: "Penghargaan prestasi akademik dengan seleksi melalui jalur ujian masuk President University.",
    benefit: "Bantuan pendidikan berdasarkan hasil seleksi dan kategori beasiswa.",
    minimumGpa: "Syarat IPK minimum pendaftaran tidak dicantumkan pada informasi jalur ujian masuk; periksa ketentuan kategori terbaru.",
    eligibility: "Calon mahasiswa mengikuti seleksi ujian masuk dan ketentuan administrasi yang berlaku.",
    accent: "bg-brand-blue-soft text-primary",
  },
  {
    id: "beasiswa-unggulan",
    name: "Beasiswa Unggulan",
    category: "Pemerintah",
    summary: "Program pemerintah untuk mahasiswa berprestasi yang ingin melanjutkan pendidikan tinggi.",
    benefit: "Dukungan biaya pendidikan; komponen bantuan mengikuti ketentuan program.",
    minimumGpa: "IPK minimum 2,75 untuk mahasiswa S1/D4 yang sedang menempuh studi (on-going).",
    eligibility: "Mahasiswa aktif dengan prestasi dan dokumen pendukung sesuai pedoman tahun pendaftaran.",
    accent: "bg-brand-success/10 text-brand-success",
  },
  {
    id: "djarum-plus",
    name: "Djarum Plus",
    category: "Swasta",
    summary: "Beasiswa pengembangan diri untuk mahasiswa aktif yang berprestasi dan aktif berorganisasi.",
    benefit: "Bantuan pendidikan dan program pengembangan soft skill.",
    minimumGpa: "IPK minimum 3,00 pada semester III dan dipertahankan hingga akhir semester IV.",
    eligibility: "Mahasiswa S1/D4 semester IV di perguruan tinggi mitra, aktif berorganisasi, dan tidak sedang menerima beasiswa lain.",
    accent: "bg-brand-soft text-brand-crimson",
  },
];

const applicationUrl = "https://president.ac.id/admission/scholarship";

function categoryColor(category: ScholarshipCategory) {
  if (category === "Pemerintah") return "bg-brand-success/10 text-brand-success";
  if (category === "Swasta") return "bg-brand-soft text-brand-crimson";
  return "bg-brand-blue-soft text-primary";
}

export function ScholarshipBoard() {
  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("Semua");
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [selectedScholarship, setSelectedScholarship] = useState<Scholarship | null>(null);

  const visibleScholarships = useMemo(() => {
    const normalizedSearch = searchText.trim().toLocaleLowerCase("id-ID");
    return scholarshipList.filter((scholarship) => {
      const matchesCategory = category === "Semua" || scholarship.category === category;
      const searchableText = `${scholarship.name} ${scholarship.category} ${scholarship.summary}`.toLocaleLowerCase("id-ID");
      return matchesCategory && searchableText.includes(normalizedSearch);
    });
  }, [category, searchText]);

  function toggleBookmark(id: string) {
    setBookmarkedIds((currentIds) =>
      currentIds.includes(id) ? currentIds.filter((currentId) => currentId !== id) : [...currentIds, id],
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">Peluang untukmu</p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-primary sm:text-3xl">Info Beasiswa</h2>
          <p className="mt-1 text-sm text-muted-foreground">Jelajahi program beasiswa dan simpan yang ingin kamu cek lagi.</p>
        </div>
        <div className="inline-flex w-fit items-center gap-2 rounded-full bg-brand-blue-soft px-3.5 py-2 text-xs font-semibold text-primary">
          <Award className="size-4" aria-hidden="true" />
          {visibleScholarships.length} program tersedia
        </div>
      </div>

      <section className="rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-6" aria-label="Cari dan filter beasiswa">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <label className="relative block w-full lg:max-w-md">
            <span className="sr-only">Cari beasiswa</span>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input
              type="search"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              placeholder="Cari nama beasiswa..."
              className="min-h-11 w-full rounded-xl border border-input bg-background py-2.5 pl-10 pr-4 text-sm text-foreground outline-hidden placeholder:text-muted-foreground/70 focus-visible:ring-2 focus-visible:ring-ring"
            />
          </label>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori beasiswa">
            {categories.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={category === option}
                onClick={() => setCategory(option)}
                className={`min-h-10 rounded-xl px-3.5 text-xs font-semibold transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring sm:text-sm ${
                  category === option
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "border border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      </section>

      {visibleScholarships.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2">
          {visibleScholarships.map((scholarship) => {
            const isBookmarked = bookmarkedIds.includes(scholarship.id);
            return (
              <article key={scholarship.id} className="group flex h-full flex-col rounded-3xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-md sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className={`grid size-12 shrink-0 place-items-center rounded-2xl ${scholarship.accent}`}>
                    <GraduationCap className="size-6" aria-hidden="true" />
                  </div>
                  <button
                    type="button"
                    aria-label={`${isBookmarked ? "Hapus bookmark" : "Simpan"} ${scholarship.name}`}
                    aria-pressed={isBookmarked}
                    onClick={() => toggleBookmark(scholarship.id)}
                    className={`grid size-10 shrink-0 place-items-center rounded-xl border transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring ${
                      isBookmarked
                        ? "border-brand-crimson/20 bg-brand-soft text-brand-crimson"
                        : "border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <Bookmark className="size-4" fill={isBookmarked ? "currentColor" : "none"} aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${categoryColor(scholarship.category)}`}>
                    {scholarship.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-muted-foreground">
                    <Check className="size-3.5 text-brand-success" aria-hidden="true" />
                    Perlu verifikasi syarat terbaru
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-bold tracking-tight text-primary">{scholarship.name}</h3>
                <p className="mt-2 min-h-12 text-sm leading-6 text-muted-foreground">{scholarship.summary}</p>

                <div className="mt-4 rounded-2xl bg-muted/60 p-3.5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">Manfaat utama</p>
                  <p className="mt-1 text-sm font-semibold text-foreground">{scholarship.benefit}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedScholarship(scholarship)}
                  className="mt-5 inline-flex min-h-10 w-fit items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-brand-crimson focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                  aria-label={`Lihat detail ${scholarship.name}`}
                >
                  Lihat detail
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-border bg-card px-5 py-12 text-center">
          <div className="mx-auto grid size-12 place-items-center rounded-2xl bg-muted text-muted-foreground">
            <Search className="size-5" aria-hidden="true" />
          </div>
          <h3 className="mt-4 font-semibold text-foreground">Beasiswa tidak ditemukan</h3>
          <p className="mt-1 text-sm text-muted-foreground">Coba kata kunci atau kategori yang berbeda.</p>
        </div>
      )}

      <div className="flex items-start gap-3 rounded-2xl border border-brand-warning/25 bg-brand-warning/10 px-4 py-3.5 text-sm leading-6 text-foreground">
        <Award className="mt-0.5 size-4 shrink-0 text-brand-warning" aria-hidden="true" />
        Informasi syarat dan jadwal dapat berubah. Pastikan kembali ketentuan resmi sebelum mendaftar.
      </div>

      <Dialog open={selectedScholarship !== null} onOpenChange={(open) => !open && setSelectedScholarship(null)}>
        {selectedScholarship && (
          <DialogContent className="max-h-[90vh] overflow-y-auto rounded-3xl border-border bg-card p-0 sm:max-w-xl">
            <div className="bg-primary px-6 pb-6 pt-7 text-primary-foreground sm:px-8">
              <DialogHeader className="pr-8 text-left">
                <span className="mb-3 inline-flex w-fit rounded-full bg-primary-foreground/10 px-3 py-1 text-xs font-semibold text-primary-foreground">
                  {selectedScholarship.category}
                </span>
                <DialogTitle className="text-2xl font-bold tracking-tight text-primary-foreground">
                  {selectedScholarship.name}
                </DialogTitle>
                <DialogDescription className="text-sm leading-6 text-primary-foreground/75">
                  {selectedScholarship.summary}
                </DialogDescription>
              </DialogHeader>
            </div>
            <div className="space-y-4 px-6 py-6 sm:px-8">
              <div className="rounded-2xl border border-brand-crimson/15 bg-brand-soft p-4">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand-crimson">Persyaratan IPK</p>
                <p className="mt-1.5 text-sm leading-6 text-foreground">{selectedScholarship.minimumGpa}</p>
              </div>
              <div className="rounded-2xl border border-border bg-muted/40 p-4">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">Gambaran kelayakan</p>
                <p className="mt-1.5 text-sm leading-6 text-foreground">{selectedScholarship.eligibility}</p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-4">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">Manfaat</p>
                <p className="mt-1.5 text-sm leading-6 text-foreground">{selectedScholarship.benefit}</p>
              </div>
              <p className="text-xs leading-5 text-muted-foreground">
                Rincian pada halaman ini merupakan panduan singkat. Syarat dapat berubah sesuai periode dan jalur seleksi.
              </p>
            </div>
            <DialogFooter className="gap-2 border-t border-border bg-muted/30 px-6 py-4 sm:px-8">
              <a
                href={applicationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand-crimson px-4 text-sm font-bold text-primary-foreground transition-colors hover:bg-brand-crimson/90 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand-crimson focus-visible:ring-offset-2 sm:w-auto"
              >
                Daftar di Portal Resmi
                <ExternalLink className="size-4" aria-hidden="true" />
              </a>
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}