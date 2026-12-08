import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Info, UserRound } from "lucide-react";
import { proyek } from "@/data/profil";
import { HitungTeks, KartuTilt, Muncul } from "@/components/Animasi";
import BingkaiDemo from "@/components/BingkaiDemo";
import DemoEcommerce from "@/components/DemoEcommerce";
import { IlustrasiDashboard } from "@/components/Ilustrasi";

export function generateStaticParams() {
  return proyek.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/proyek/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = proyek.find((x) => x.slug === slug);
  return p ? { title: p.judul, description: p.ringkas } : {};
}

export default async function HalamanProyek({ params }: PageProps<"/proyek/[slug]">) {
  const { slug } = await params;
  const i = proyek.findIndex((x) => x.slug === slug);
  if (i === -1) notFound();
  const p = proyek[i];
  const berikut = proyek[(i + 1) % proyek.length];
  const ecommerce = p.slug === "ecommerce-indonesia";

  return (
    <main className="mx-auto max-w-5xl px-5 pt-32 pb-20">
      <Muncul>
        <Link href="/#proyek" className="inline-flex items-center gap-1.5 text-sm text-ink-soft hover:text-white">
          <ArrowLeft size={15} /> Semua proyek
        </Link>
        <p className="mt-8 font-mono text-xs tracking-widest text-cyan uppercase">{p.kategori}</p>
        <h1 className="mt-3 font-display text-[clamp(2rem,5.5vw,3.6rem)] leading-[1.08] font-bold tracking-tight text-gradient">
          {p.judul}
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink-soft">{p.ringkas}</p>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-soft">
          <span className="inline-flex items-center gap-1.5"><CalendarDays size={15} className="text-violet" /> {p.periode}</span>
          <span className="inline-flex items-center gap-1.5"><UserRound size={15} className="text-violet" /> {p.peran}</span>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <span key={s} className="rounded-lg bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-ink ring-1 ring-white/10">{s}</span>
          ))}
        </div>
      </Muncul>

      {p.video && (
        <section className="mt-10" aria-labelledby="demo-video">
          <h2 id="demo-video" className="font-display text-2xl font-bold">Video demo</h2>
          <figure className="glass mt-4 rounded-2xl p-2">
            <video
              className="aspect-video w-full rounded-xl bg-black"
              controls
              playsInline
              preload="none"
              poster={p.gambar[0]?.src}
              aria-label={`Video demo ${p.judul}`}
              aria-describedby="keterangan-video"
            >
              <source src={p.video.src} type="video/mp4" />
              <a href={p.video.src}>Buka berkas video</a>
            </video>
            <figcaption id="keterangan-video" className="px-3 py-2.5 text-sm leading-relaxed text-ink-soft">
              {p.gambar[0]?.keterangan}{" "}
              <a href={p.video.sumber} className="text-cyan underline underline-offset-4">{p.video.kredit}</a>
            </figcaption>
          </figure>
          {p.repositori && (
            <a href={p.repositori} className="mt-4 inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-sm font-medium text-cyan underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan">
              Lihat kode di GitHub <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </section>
      )}

      {p.sematanDashboard && (
        <section className="mt-10" aria-labelledby="dashboard-interaktif">
          <h2 id="dashboard-interaktif" className="font-display text-2xl font-bold">Dashboard interaktif</h2>
          <p className="mt-2 text-sm text-ink-soft min-[840px]:hidden">
            Geser ke samping untuk melihat seluruh dashboard di layar kecil.
          </p>
          <div
            className="mt-4 overflow-x-auto rounded-2xl border border-line bg-[#EEF2FA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"
            role="region"
            aria-labelledby="dashboard-interaktif"
            tabIndex={0}
          >
            <iframe
              src={p.sematanDashboard}
              title={p.judul}
              className="block aspect-[4/3] w-full min-w-[800px] border-0"
              loading="lazy"
              allowFullScreen
              sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin"
            />
          </div>
        </section>
      )}

      {ecommerce && <DemoEcommerce gambar={p.gambar} />}

      {!ecommerce && !p.sematanDashboard && !p.video && p.gambar[0] && (
        <Muncul delay={0.1} className="mt-12">
          <figure className="glass overflow-hidden rounded-2xl p-2">
            <Image src={p.gambar[0].src} alt={p.gambar[0].alt} width={p.gambar[0].lebar} height={p.gambar[0].tinggi} priority className="w-full rounded-xl" />
            <figcaption className="px-3 py-2.5 text-sm text-ink-faint">{p.gambar[0].keterangan}</figcaption>
          </figure>
        </Muncul>
      )}
      {!p.sematanDashboard && !p.video && !p.gambar[0] && p.demo.length === 0 && (
        <Muncul delay={0.1} className="mt-12">
          <div className="glass aspect-[16/8] rounded-2xl p-2">
            <IlustrasiDashboard warna={p.warna} varian="klinik" />
          </div>
          <p className="mt-2 text-center text-xs text-ink-faint">Ilustrasi, bukan tangkapan layar asli.</p>
        </Muncul>
      )}

      {/* Metrik */}
      <section className="mt-16">
        <h2 className="font-display text-2xl font-bold">Hasil</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
          {p.metrik.map((m, k) => (
            <Muncul key={m.label} delay={k * 0.06}>
              <KartuTilt className="h-full rounded-2xl">
                <div className="glass h-full rounded-2xl p-5">
                  <p className="font-display text-3xl font-bold text-gradient sm:text-4xl"><HitungTeks teks={m.nilai} /></p>
                  <p className="mt-2 text-sm leading-snug text-ink-soft">{m.label}</p>
                </div>
              </KartuTilt>
            </Muncul>
          ))}
        </div>
      </section>

      {/* Konteks & masalah */}
      <section className="mt-16 grid gap-6 md:grid-cols-2">
        <Muncul>
          <h2 className="font-display text-2xl font-bold">Konteks</h2>
          <p className="mt-4 leading-relaxed text-ink-soft">{p.konteks}</p>
        </Muncul>
        <Muncul delay={0.1}>
          <div className="glass rounded-2xl p-6">
            <h3 className="font-display text-lg font-bold text-pink">Masalah</h3>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-soft">
              {p.masalah.map((m) => (
                <li key={m} className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-pink" />{m}</li>
              ))}
            </ul>
          </div>
        </Muncul>
      </section>

      {/* Pendekatan */}
      <section className="mt-16">
        <h2 className="font-display text-2xl font-bold">Yang saya kerjakan</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-2">
          {p.pendekatan.map((a, k) => (
            <Muncul key={a.judul} delay={k * 0.06}>
              <li className="glass h-full rounded-2xl p-6">
                <span className="font-mono text-xs text-cyan">{String(k + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-display text-lg font-bold">{a.judul}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{a.isi}</p>
              </li>
            </Muncul>
          ))}
        </ol>
      </section>

      {/* Demo interaktif */}
      {p.demo.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-2xl font-bold">Demo interaktif</h2>
          <p className="mt-2 text-ink-soft">Semua filter, grafik, dan panel detail berfungsi. Buka layar penuh untuk pengalaman terbaik.</p>
          <div className="mt-6 space-y-8">
            {p.demo.map((d) => (
              <Muncul key={d.href}>
                <h3 className="mb-1 font-display text-lg font-bold">{d.judul}</h3>
                <p className="mb-4 text-sm text-ink-soft">{d.deskripsi}</p>
                <BingkaiDemo href={d.href} judul={d.judul} />
              </Muncul>
            ))}
          </div>
        </section>
      )}

      {/* Galeri */}
      {!ecommerce && p.gambar.length > 1 && (
        <section className="mt-16">
          <h2 className="font-display text-2xl font-bold">Tampilan sistem</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {p.gambar.slice(1).map((g) => (
              <Muncul key={g.src}>
                <figure className="glass overflow-hidden rounded-2xl p-2">
                  <Image src={g.src} alt={g.alt} width={g.lebar} height={g.tinggi} className="w-full rounded-xl" />
                  <figcaption className="px-3 py-2.5 text-sm text-ink-faint">{g.keterangan}</figcaption>
                </figure>
              </Muncul>
            ))}
          </div>
        </section>
      )}

      {ecommerce && (
        <section className="mt-16" aria-labelledby="sumber-ecommerce">
          <h2 id="sumber-ecommerce" className="font-display text-2xl font-bold">Sumber data</h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-soft">
            <li>
              BakiTacos, <cite>Indonesia E-Commerce Sales &amp; Shipping 2023–2025</cite> (CC0 1.0).
              Kolom pesanan diolah menjadi kelompok kategori, pembayaran, ongkir, dan status.
              {" "}<a href="https://github.com/BakiTacos/Indonesia-Ecommerce-Sales-Shipping-Data-2023-2025" className="text-cyan underline underline-offset-4">Dataset pesanan</a>
            </li>
            <li>
              Siska F. Mauludiah (2025), <cite>Repeat Buyer E-commerce Dataset</cite>, versi 1.
              ID pelanggan dikodekan ulang, kategori diterjemahkan, dan aktivitas dikelompokkan menjadi cohort.
              {" "}<a href="https://data.mendeley.com/datasets/hwvz4kv232/1" className="text-cyan underline underline-offset-4">Dataset pembelian ulang</a>
              {" · "}<a href="https://creativecommons.org/licenses/by/4.0/" className="text-cyan underline underline-offset-4">CC BY 4.0</a>
            </li>
          </ul>
        </section>
      )}

      {p.catatan && (
        <Muncul className="mt-12">
          <p className="flex gap-3 rounded-2xl border border-amber-400/20 bg-amber-400/5 p-5 text-sm leading-relaxed text-amber-100/80">
            <Info size={18} className="mt-0.5 shrink-0 text-amber-300" />
            {p.catatan}
          </p>
        </Muncul>
      )}

      <Muncul className="mt-20">
        <Link href={`/proyek/${berikut.slug}/`} className="glass group flex items-center justify-between gap-4 rounded-2xl p-6 transition hover:border-violet/40">
          <div>
            <p className="font-mono text-xs text-ink-faint">Proyek berikutnya</p>
            <p className="mt-1 font-display text-xl font-bold">{berikut.judul}</p>
          </div>
          <ArrowRight className="shrink-0 text-cyan transition-transform group-hover:translate-x-1" />
        </Link>
      </Muncul>
    </main>
  );
}
