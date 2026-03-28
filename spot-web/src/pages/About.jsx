import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function InfoCard({ title, desc }) {
  return (
    <div className="rounded-[18px] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <h3 className="text-lg font-bold text-slate-900">{title}</h3>
      <p className="mt-3 text-[14px] leading-7 text-slate-500">{desc}</p>
    </div>
  );
}

function FeatureItem({ number, title, desc }) {
  return (
    <div className="flex gap-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#59BCC6] text-sm font-bold text-white">
        {number}
      </div>
      <div>
        <h3 className="text-lg font-bold text-slate-900">{title}</h3>
        <p className="mt-2 text-[14px] leading-7 text-slate-500">{desc}</p>
      </div>
    </div>
  );
}

function MiniStatCard({ value, label }) {
  return (
    <div className="rounded-[14px] bg-white px-5 py-4 shadow-sm">
      <div className="text-[20px] font-black text-slate-900">{value}</div>
      <div className="mt-1 text-[14px] text-[#59BCC6]">{label}</div>
    </div>
  );
}

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* HERO */}
      <section className="relative pt-[72px]">
        <div className="relative h-[300px] overflow-hidden md:h-[340px]">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1800&auto=format&fit=crop')] bg-cover bg-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/45 to-black/20" />

          <div className="relative mx-auto flex h-full max-w-7xl items-center px-5 md:px-6">
            <div className="max-w-3xl text-white">
              <p className="text-sm font-medium text-white/85 md:text-base">
                About SPOT
              </p>

              <h1 className="mt-3 text-3xl font-black leading-tight md:text-5xl">
                Smart Parking Solution
                <br />
                For Modern Cities
              </h1>

              <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/80 md:text-base">
                SPOT membantu pengguna menemukan tempat parkir dengan lebih
                cepat, praktis, dan efisien melalui sistem pencarian dan
                reservasi parkir berbasis web.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT INTRO */}
      <section className="mx-auto max-w-7xl px-5 py-12 md:px-6">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#59BCC6] md:text-sm">
              Who We Are
            </p>


            <p className="mt-5 text-[15px] leading-8 text-slate-500 md:text-base">
              SPOT adalah platform yang dirancang untuk membantu masyarakat
              menemukan dan memesan tempat parkir dengan lebih mudah. Dengan
              tampilan yang sederhana dan sistem yang efisien, SPOT menjadi
              solusi modern untuk permasalahan parkir di area perkotaan.
            </p>

            <p className="mt-4 text-[15px] leading-8 text-slate-500 md:text-base">
              Kami ingin menghadirkan pengalaman parkir yang lebih terorganisir,
              hemat waktu, dan nyaman bagi pengguna maupun mitra pengelola
              parkir.
            </p>
          </div>

          <div className="overflow-hidden rounded-[22px] bg-slate-100 shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=1600&auto=format&fit=crop"
              alt="About SPOT"
              className="h-[300px] w-full object-cover md:h-[340px]"
            />
          </div>
        </div>
      </section>

      {/* VISION MISSION */}
      <section className="bg-slate-50 py-12">
        <div className="mx-auto max-w-7xl px-5 md:px-6">
          <div className="mb-8 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#59BCC6] md:text-sm">
              Vision & Mission
            </p>

          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <InfoCard
              title="Visi"
              desc="Menjadi platform parkir digital yang mempermudah masyarakat dalam menemukan, memesan, dan mengelola parkir secara cepat, aman, dan efisien."
            />
            <InfoCard
              title="Misi"
              desc="Menghadirkan sistem pencarian dan reservasi parkir yang modern, membantu mitra mengelola kapasitas parkir, serta meningkatkan kenyamanan pengguna saat mencari tempat parkir."
            />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto max-w-7xl px-5 py-12 md:px-6">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#59BCC6] md:text-sm">
              Why Choose Us
            </p>


            <p className="mt-5 text-[15px] leading-8 text-slate-500 md:text-base">
              Kami membangun SPOT untuk memberikan pengalaman parkir yang lebih
              efisien dan modern, baik untuk pengguna maupun pengelola tempat
              parkir.
            </p>
          </div>

          <div className="space-y-7">
            <FeatureItem
              number="1"
              title="Praktis dan Cepat"
              desc="Pengguna dapat mencari lokasi parkir dengan lebih mudah tanpa harus membuang waktu berputar-putar."
            />
            <FeatureItem
              number="2"
              title="Reservasi Lebih Mudah"
              desc="Sistem reservasi membantu pengguna mengamankan tempat parkir sebelum sampai ke lokasi."
            />
            <FeatureItem
              number="3"
              title="Mendukung Mitra Parkir"
              desc="SPOT juga membantu mitra dalam menampilkan informasi lokasi dan kapasitas parkir kepada pengguna."
            />
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-slate-50 py-12">
        <div className="mx-auto max-w-7xl px-5 md:px-6">
          <div className="mb-8 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#59BCC6] md:text-sm">
              Our Values
            </p>

          </div>

          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div className="flex items-center justify-center">
              <div className="relative w-full max-w-[430px] overflow-hidden rounded-[22px] bg-white p-5 shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1519583272095-6433daf26b6e?q=80&w=1600&auto=format&fit=crop"
                  alt="Smart parking technology"
                  className="h-[260px] w-full rounded-[16px] object-cover"
                />

                <div className="absolute inset-0 flex items-end justify-start p-9">
                  <div className="rounded-[16px] bg-white/90 px-5 py-4 backdrop-blur-sm">
                    <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#59BCC6]">
                      SPOT
                    </div>
                    <div className="mt-1 text-2xl font-black text-slate-900">
                      Smart Parking
                    </div>
                    <div className="text-sm text-slate-500">
                      Optimization Tools
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-black leading-tight text-slate-900 md:text-3xl">
                Discover More About Smart Parking Optimization Tool
              </h3>

              <p className="mt-5 text-[14px] leading-8 text-slate-500 md:text-[15px]">
                Perkembangan jumlah transportasi semakin pesat dengan begitu
                adanya ketidakseimbangan lahan parkir dan pengendara. Dari
                situasi tersebut pengendara seringkali sulit menemukan lahan
                parkir untuk memarkirkan kendaraannya ataupun sekedar
                memastikan masih atau tidak adanya lahan parkir yang tersedia.
              </p>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <MiniStatCard
                  value="150.640 +"
                  label="Total Parked Vehicles Every Year"
                />
                <MiniStatCard value="375.000+" label="Increase Parking Area" />
                <MiniStatCard value="95.560+" label="Car Users" />
                <MiniStatCard value="240.580+" label="Motorcycle Users" />
              </div>

              <p className="mt-6 text-[14px] leading-8 text-slate-500 md:text-[15px]">
                SPOT adalah aplikasi jasa pengelolaan parkir yang dapat
                digunakan pengendara dan pengelola lahan parkir dengan tujuan
                mempermudah pencarian tempat parkir, mengurangi kemacetan
                pencarian parkir, dan menghadirkan pengalaman parkir yang lebih
                aman serta efisien.
              </p>

              <div className="mt-6">
                <Link
                  to="/reservation"
                  className="inline-flex rounded-full bg-[#59BCC6] px-7 py-3 text-sm font-medium text-white transition hover:opacity-90 md:text-base"
                >
                  Discover More
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <InfoCard
              title="Efficiency"
              desc="Mengurangi waktu pengguna dalam mencari tempat parkir di area yang padat."
            />
            <InfoCard
              title="Convenience"
              desc="Memberikan pengalaman pencarian dan reservasi parkir yang mudah dipahami dan nyaman digunakan."
            />
            <InfoCard
              title="Innovation"
              desc="Menghadirkan solusi digital yang relevan dengan kebutuhan masyarakat perkotaan."
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[#59BCC6]">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center opacity-20" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-10 text-white md:flex-row md:items-center md:px-6">
          <div>
            <h3 className="text-3xl font-black md:text-4xl">
              Ready To Find Your Parking Spot?
            </h3>
            <p className="mt-3 text-base font-medium md:text-xl">
              Mulai reservasi parkirmu bersama SPOT sekarang.
            </p>
          </div>

          <Link
            to="/reservation"
            className="rounded-full border border-white px-8 py-3 text-sm font-medium text-white transition hover:bg-white/10 md:text-base"
          >
            Book Yours Now
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#59BCC6] py-5 text-center text-white/90">
        <p className="text-sm md:text-base">
          Copyright © 2026 SPOT Company. All rights reserved.
        </p>
        <p className="mt-2 text-sm">Dikuyyy</p>
      </footer>
    </div>
  );
}