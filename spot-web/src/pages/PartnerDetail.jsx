import { Link, useParams } from "react-router-dom";
import { useMemo } from "react";
import Navbar from "../components/Navbar";

function InfoCard({ title, value }) {
  return (
    <div className="rounded-[18px] border border-slate-200 bg-white p-4 shadow-sm">
      <div className="text-sm text-slate-400">{title}</div>
      <div className="mt-2 text-lg font-bold text-slate-900">{value}</div>
    </div>
  );
}

function SummaryItem({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-slate-100 py-3">
      <span className="text-sm text-slate-400">{label}</span>
      <span className="text-right text-sm font-semibold text-slate-700">
        {value}
      </span>
    </div>
  );
}

export default function PartnerDetail() {
  const { id } = useParams();

  const partners = [
    {
      id: 1,
      name: "Mitra Jaksel 1",
      region: "Jakarta Selatan",
      address: "Jl. Kemang Raya, Jakarta Selatan",
      description:
        "Area parkir strategis di pusat Jakarta Selatan dengan akses cepat ke area komersial, restoran, dan perkantoran.",
      car_spots: 120,
      motor_spots: 250,
      available: 145,
      open_hours: "06:00 - 22:00",
      price: 10000,
      image:
        "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=1600&auto=format&fit=crop",
    },
    {
      id: 2,
      name: "Mitra Jaksel 2",
      region: "Jakarta Selatan",
      address: "Jl. TB Simatupang, Jakarta Selatan",
      description:
        "Cocok untuk pengguna harian yang membutuhkan lokasi parkir aman dan mudah diakses.",
      car_spots: 90,
      motor_spots: 180,
      available: 100,
      open_hours: "07:00 - 21:00",
      price: 12000,
      image:
        "https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?q=80&w=1600&auto=format&fit=crop",
    },
    {
      id: 3,
      name: "Mitra Jaksel 3",
      region: "Jakarta Selatan",
      address: "Jl. Fatmawati, Jakarta Selatan",
      description:
        "Lokasi parkir dengan kapasitas luas untuk mobil dan motor, cocok untuk aktivitas harian.",
      car_spots: 110,
      motor_spots: 210,
      available: 135,
      open_hours: "06:00 - 23:00",
      price: 15000,
      image:
        "https://images.unsplash.com/photo-1519583272095-6433daf26b6e?q=80&w=1600&auto=format&fit=crop",
    },
    {
      id: 4,
      name: "Mitra Jaksel 4",
      region: "Jakarta Selatan",
      address: "Jl. Cipete Raya, Jakarta Selatan",
      description:
        "Akses mudah, lokasi strategis, dan kapasitas parkir yang memadai untuk pengguna pribadi maupun bisnis.",
      car_spots: 75,
      motor_spots: 165,
      available: 80,
      open_hours: "08:00 - 22:00",
      price: 8000,
      image:
        "https://images.unsplash.com/photo-1545179605-1296651c80e9?q=80&w=1600&auto=format&fit=crop",
    },
  ];

  const partner = useMemo(() => {
    return partners.find((item) => item.id === Number(id));
  }, [id]);

  if (!partner) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />

        <section className="mx-auto max-w-5xl px-5 pb-16 pt-[110px] md:px-6">
          <div className="rounded-[24px] border border-slate-200 bg-white p-10 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-3xl">
              📍
            </div>

            <h1 className="mt-5 text-3xl font-black text-slate-900">
              Partner Tidak Ditemukan
            </h1>
            <p className="mt-3 text-[15px] leading-7 text-slate-500">
              Data partner yang kamu cari belum tersedia.
            </p>

            <Link
              to="/"
              className="mt-6 inline-flex rounded-full bg-[#59BCC6] px-8 py-3 text-sm font-medium text-white transition hover:opacity-90"
            >
              Kembali ke Home
            </Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* HERO */}
      <section className="relative pt-[72px]">
        <div className="relative h-[280px] overflow-hidden md:h-[320px]">
          <img
            src={partner.image}
            alt={partner.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/45 to-black/25" />

          <div className="relative mx-auto flex h-full max-w-7xl items-center px-5 text-white md:px-6">
            <div className="max-w-3xl">
              <div className="inline-flex rounded-full bg-white/15 px-4 py-2 text-xs font-medium backdrop-blur-sm md:text-sm">
                {partner.region}
              </div>

              <h1 className="mt-4 text-3xl font-black md:text-5xl">
                {partner.name}
              </h1>

              <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/85 md:text-base">
                {partner.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="mx-auto max-w-7xl px-5 py-10 md:px-6">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          {/* LEFT */}
          <div>
            <div className="grid gap-4 md:grid-cols-2">
              <InfoCard title="Alamat" value={partner.address} />
              <InfoCard title="Jam Operasional" value={partner.open_hours} />
              <InfoCard title="Slot Mobil" value={`${partner.car_spots} Spot`} />
              <InfoCard title="Slot Motor" value={`${partner.motor_spots} Spot`} />
              <InfoCard title="Slot Tersedia" value={`${partner.available} Spot`} />
              <InfoCard
                title="Biaya Parkir"
                value={`Rp ${partner.price.toLocaleString("id-ID")}`}
              />
            </div>

            <div className="mt-6 rounded-[22px] border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <h2 className="text-2xl font-black text-slate-900">
                Informasi Lokasi
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-slate-500">
                {partner.name} merupakan lokasi parkir yang dirancang untuk
                memberikan kenyamanan, keamanan, dan kemudahan akses. SPOT
                membantu pengguna melihat ketersediaan slot parkir secara lebih
                praktis sebelum datang ke lokasi.
              </p>

              <p className="mt-4 text-[15px] leading-8 text-slate-500">
                Lokasi ini cocok untuk kebutuhan harian, kunjungan singkat,
                maupun aktivitas rutin di area sekitar. Dengan sistem reservasi
                SPOT, pengguna dapat merencanakan parkir dengan lebih aman dan
                efisien.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/reservation"
                  className="rounded-full bg-[#59BCC6] px-7 py-3 text-sm font-medium text-white transition hover:opacity-90"
                >
                  Reservasi Sekarang
                </Link>

                <Link
                  to="/deals"
                  className="rounded-full border border-[#59BCC6] px-7 py-3 text-sm font-medium text-[#59BCC6] transition hover:bg-[#59BCC6]/10"
                >
                  Lihat Deals
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div>
            <div className="overflow-hidden rounded-[22px] border border-slate-200 shadow-sm">
              <iframe
                title="partner-map"
                src="https://www.google.com/maps?q=Monas%20Jakarta&z=13&output=embed"
                className="h-[360px] w-full md:h-[400px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="mt-6 rounded-[22px] border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-xl font-black text-slate-900">
                Ringkasan Partner
              </h3>

              <div className="mt-4">
                <SummaryItem label="Nama" value={partner.name} />
                <SummaryItem label="Wilayah" value={partner.region} />
                <SummaryItem label="Alamat" value={partner.address} />
                <SummaryItem
                  label="Harga"
                  value={`Rp ${partner.price.toLocaleString("id-ID")}`}
                />
                <SummaryItem
                  label="Ketersediaan"
                  value={`${partner.available} Spot`}
                />
                <SummaryItem label="Operasional" value={partner.open_hours} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative mt-2 overflow-hidden bg-[#59BCC6]">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center opacity-20" />
        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-10 text-white md:flex-row md:items-center md:px-6">
          <div>
            <h3 className="text-3xl font-black md:text-4xl">
              Siap Reservasi Tempat Parkir?
            </h3>
            <p className="mt-2 text-base font-medium md:text-lg">
              Amankan tempat parkirmu sebelum sampai di lokasi.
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
      <footer className="bg-[#59BCC6] py-4 text-center text-white/90">
        <p className="text-sm md:text-base">
          Copyright © 2026 SPOT Company. All rights reserved.
        </p>
        <p className="mt-1 text-xs md:text-sm">Dikuyyy</p>
      </footer>
    </div>
  );
}