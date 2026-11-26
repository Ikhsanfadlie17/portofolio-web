"use client";

import Image from "next/image";
import { useState } from "react";
import type { Gambar } from "@/data/profil";

const halaman = ["Penjualan", "Pengiriman & Retur", "Pembelian Ulang"] as const;
const jumlahPembatalanRevisi = 1056;
const format = new Intl.NumberFormat("id-ID");

export default function DemoEcommerce({ gambar }: { gambar: Gambar[] }) {
  const [halamanAktif, setHalamanAktif] = useState(0);
  const [penurunan, setPenurunan] = useState(20);
  const gambarAktif = gambar[halamanAktif];
  const estimasi = Math.round((jumlahPembatalanRevisi * penurunan) / 100);

  return (
    <>
      <section className="glass mt-10 rounded-2xl p-5 sm:p-7" aria-labelledby="temuan-ecommerce">
        <h2 id="temuan-ecommerce" className="font-display text-2xl font-bold">
          Pembayaran naik Rp7,41 juta karena volume pesanan bertambah
        </h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-ink-soft">
          Pada Januari–Oktober 2025, nilai pembayaran pesanan selesai naik dari Rp434,52 juta menjadi
          Rp441,93 juta dibanding periode yang sama pada 2024. Penurunan rata-rata pembayaran per pesanan
          mengimbangi sebagian besar kenaikan dari volume.
        </p>
      </section>

      <section className="mt-12" aria-labelledby="laporan-ecommerce">
        <h2 id="laporan-ecommerce" className="font-display text-2xl font-bold">Laporan Power BI</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          Pilih halaman untuk melihat tangkapan layar asli dari Power BI Desktop.
        </p>
        <div role="group" aria-label="Pilih halaman laporan" className="mt-4 flex flex-wrap gap-2">
          {halaman.map((judul, indeks) => (
            <button
              key={judul}
              type="button"
              aria-pressed={indeks === halamanAktif}
              aria-controls="pratinjau-ecommerce"
              onClick={() => setHalamanAktif(indeks)}
              className="min-h-11 cursor-pointer rounded-lg border border-line-strong px-4 text-sm font-medium text-ink-soft transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-cyan aria-pressed:border-cyan/50 aria-pressed:bg-cyan/10 aria-pressed:text-cyan"
            >
              {judul}
            </button>
          ))}
        </div>
        <figure id="pratinjau-ecommerce" className="glass mt-4 overflow-hidden rounded-2xl p-2">
          <Image
            src={gambarAktif.src}
            alt={gambarAktif.alt}
            width={gambarAktif.lebar}
            height={gambarAktif.tinggi}
            sizes="(max-width: 1024px) calc(100vw - 3rem), 970px"
            className="h-auto w-full rounded-xl"
          />
          <figcaption className="px-3 py-2.5 text-sm leading-relaxed text-ink-soft">{gambarAktif.keterangan}</figcaption>
        </figure>
      </section>

      <section className="glass mt-12 rounded-2xl p-5 sm:p-7" aria-labelledby="simulasi-ecommerce">
        <h2 id="simulasi-ecommerce" className="font-display text-2xl font-bold">Simulasi perbaikan checkout</h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-ink-soft">
          {format.format(jumlahPembatalanRevisi)} pesanan dibatalkan karena revisi pesanan atau alamat.
          Geser untuk menguji dampak jika proses konfirmasi alamat dan pesanan diperbaiki.
        </p>
        <div className="mt-6 grid items-center gap-6 sm:grid-cols-[minmax(0,1fr)_15rem]">
          <div>
            <div className="flex items-baseline justify-between gap-3">
              <label htmlFor="asumsi-penurunan" className="text-sm font-medium">Asumsi penurunan pembatalan</label>
              <span aria-hidden="true" className="shrink-0 font-mono font-semibold text-cyan">{penurunan}%</span>
            </div>
            <input
              id="asumsi-penurunan"
              type="range"
              min={0}
              max={50}
              step={5}
              value={penurunan}
              aria-valuetext={`${penurunan} persen`}
              onChange={(event) => setPenurunan(event.currentTarget.valueAsNumber)}
              className="block h-11 w-full cursor-pointer accent-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
            />
            <div aria-hidden="true" className="flex justify-between font-mono text-xs text-ink-soft"><span>0%</span><span>50%</span></div>
          </div>
          <output htmlFor="asumsi-penurunan" className="block rounded-xl border border-cyan/25 bg-cyan/10 p-4">
            <span className="block font-display text-4xl font-bold tabular-nums text-cyan">{format.format(estimasi)}</span>
            <span className="mt-1 block text-sm leading-snug text-ink">perkiraan pembatalan yang bisa dihindari</span>
          </output>
        </div>
        <p className="mt-5 text-sm leading-relaxed text-ink-soft">
          Perhitungan mengalikan jumlah pembatalan karena revisi dengan persentase asumsi, lalu membulatkan hasilnya.
        </p>
      </section>
    </>
  );
}
