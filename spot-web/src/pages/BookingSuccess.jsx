import { Link } from "react-router-dom";
import { useMemo } from "react";
import Navbar from "../components/Navbar";

function DetailRow({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-slate-100 py-3">
      <span className="text-sm text-slate-400">{label}</span>
      <span className="text-right text-sm font-semibold text-slate-700">
        {value || "-"}
      </span>
    </div>
  );
}

export default function BookingSuccess() {
  const latestBooking = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("spot_latest_booking") || "null");
    } catch {
      return null;
    }
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* HERO */}
      <section className="relative pt-[72px]">
        <div className="relative h-[250px] overflow-hidden md:h-[280px]">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=1800&auto=format&fit=crop')] bg-cover bg-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/45 to-black/20" />

          <div className="relative mx-auto flex h-full max-w-7xl items-center px-5 text-white md:px-6">
            <div>
              <p className="text-sm font-medium text-white/85 md:text-base">
                Booking Success
              </p>
              <h1 className="mt-3 text-3xl font-black md:text-5xl">
                Reservasi Berhasil Disimpan
              </h1>
              <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/80 md:text-base">
                Data booking kamu sudah masuk ke sistem dan siap diproses lebih
                lanjut.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 md:px-6">
        {!latestBooking ? (
          <div className="rounded-[24px] border border-slate-200 bg-white p-10 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-3xl">
              📭
            </div>
            <h2 className="mt-5 text-2xl font-black text-slate-900">
              Belum Ada Booking Terbaru
            </h2>
            <p className="mt-3 text-[15px] leading-7 text-slate-500">
              Belum ada data reservasi terbaru yang bisa ditampilkan.
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                to="/reservation"
                className="rounded-full bg-[#59BCC6] px-7 py-3 text-sm font-semibold text-white transition hover:opacity-90"
              >
                Buat Reservasi
              </Link>
              <Link
                to="/booking-history"
                className="rounded-full border border-[#59BCC6] px-7 py-3 text-sm font-semibold text-[#59BCC6] transition hover:bg-[#59BCC6]/10"
              >
                Lihat Riwayat
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            {/* LEFT */}
            <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm md:p-8">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#59BCC6]/10 text-3xl text-[#59BCC6]">
                  ✅
                </div>

                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#59BCC6]">
                    Success
                  </p>
                  <h2 className="mt-1 text-2xl font-black text-slate-900 md:text-3xl">
                    Booking Kamu Berhasil Dibuat
                  </h2>
                </div>
              </div>

              <p className="mt-6 text-[15px] leading-8 text-slate-500">
                Silakan simpan kode booking kamu dan cek halaman riwayat booking
                untuk memantau status reservasi. Tim SPOT akan memproses data
                reservasimu sesuai informasi yang sudah dikirim.
              </p>

              <div className="mt-6 rounded-[20px] bg-slate-50 p-5">
                <div className="text-sm text-slate-400">Kode Booking</div>
                <div className="mt-2 text-3xl font-black tracking-wide text-[#59BCC6]">
                  {latestBooking.bookingCode}
                </div>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                <div className="rounded-[18px] bg-slate-50 p-4">
                  <div className="text-sm text-slate-400">Status</div>
                  <div className="mt-2 text-base font-bold text-slate-900">
                    {latestBooking.status}
                  </div>
                </div>

                <div className="rounded-[18px] bg-slate-50 p-4">
                  <div className="text-sm text-slate-400">Tujuan</div>
                  <div className="mt-2 text-base font-bold text-slate-900">
                    {latestBooking.destination}
                  </div>
                </div>

                <div className="rounded-[18px] bg-slate-50 p-4">
                  <div className="text-sm text-slate-400">Estimasi Biaya</div>
                  <div className="mt-2 text-base font-bold text-slate-900">
                    Rp{" "}
                    {(latestBooking.estimatedPrice || 0).toLocaleString(
                      "id-ID"
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/booking-history"
                  className="rounded-full bg-[#59BCC6] px-7 py-3 text-sm font-semibold text-white transition hover:opacity-90"
                >
                  Lihat Riwayat Booking
                </Link>

                <Link
                  to="/reservation"
                  className="rounded-full border border-[#59BCC6] px-7 py-3 text-sm font-semibold text-[#59BCC6] transition hover:bg-[#59BCC6]/10"
                >
                  Buat Reservasi Lagi
                </Link>

                <Link
                  to="/"
                  className="rounded-full border border-slate-300 px-7 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Kembali ke Home
                </Link>
              </div>
            </div>

            {/* RIGHT */}
            <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#59BCC6]">
                Booking Details
              </p>
              <h3 className="mt-3 text-2xl font-black text-slate-900">
                Detail Reservasi
              </h3>

              <div className="mt-5">
                <DetailRow label="Nama Lengkap" value={latestBooking.fullName} />
                <DetailRow label="Nomor Telepon" value={latestBooking.phone} />
                <DetailRow
                  label="Jumlah Kendaraan"
                  value={latestBooking.vehicleCount}
                />
                <DetailRow
                  label="Jenis Kendaraan"
                  value={latestBooking.vehicleType}
                />
                <DetailRow
                  label="Tanggal Masuk"
                  value={latestBooking.entryDate}
                />
                <DetailRow label="Durasi Parkir" value={latestBooking.duration} />
                <DetailRow label="Tujuan Parkir" value={latestBooking.destination} />
                <DetailRow
                  label="Catatan"
                  value={latestBooking.note || "-"}
                />
                <DetailRow
                  label="Dibuat Pada"
                  value={new Date(latestBooking.createdAt).toLocaleString(
                    "id-ID"
                  )}
                />
              </div>
            </div>
          </div>
        )}
      </section>

      <footer className="bg-[#59BCC6] py-5 text-center text-white/90">
        <p className="text-sm md:text-base">
          Copyright © 2026 SPOT Company. All rights reserved.
        </p>
        <p className="mt-2 text-sm">Dikuyyy</p>
      </footer>
    </div>
  );
}