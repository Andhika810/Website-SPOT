import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api.js";
import Navbar from "../components/Navbar";

function StatItem({ icon, label, value }) {
  return (
    <div className="flex min-w-[135px] items-center gap-3">
      <div className="grid h-10 w-10 place-items-center rounded-full border border-[#59BCC6]/40 text-base text-[#59BCC6]">
        <span>{icon}</span>
      </div>

      <div>
        <div className="text-[11px] text-slate-400">{label}</div>
        <div className="text-base font-bold text-[#59BCC6]">{value}</div>
      </div>
    </div>
  );
}

function getPartnerDescription(name) {
  const descriptions = {
    "Kemang Park":
      "Area parkir strategis di kawasan Kemang yang cocok untuk pengunjung restoran, perkantoran, dan pusat aktivitas harian.",
    "Simatupang Hub Parking":
      "Lokasi parkir modern di area TB Simatupang dengan akses mudah ke gedung perkantoran dan pusat bisnis Jakarta Selatan.",
    "Fatmawati Square Parking":
      "Fasilitas parkir yang nyaman dan aman di kawasan Fatmawati, ideal untuk kebutuhan parkir mobil maupun motor.",
    "Cipete Point Parking":
      "Area parkir praktis di Cipete dengan lokasi yang mudah dijangkau dan kapasitas parkir yang memadai untuk pengguna harian.",

    "Panjang Central Parking":
      "Lokasi parkir yang berada di jalur utama Jakarta Barat, cocok untuk mobilitas harian dan akses ke area komersial sekitar.",
    "Daan Mogot Park":
      "Area parkir strategis di koridor Daan Mogot dengan akses cepat menuju kawasan bisnis dan pusat aktivitas kota.",
    "Kembangan City Parking":
      "Fasilitas parkir luas di kawasan Kembangan yang memberikan kenyamanan bagi pengguna kendaraan pribadi maupun mitra usaha.",
    "Puri Indah Parking Hub":
      "Area parkir yang dirancang untuk mendukung kebutuhan pengunjung pusat belanja, perkantoran, dan aktivitas di Puri Indah.",

    "Bekasi Gateway Parking":
      "Lokasi parkir yang nyaman di jalur Raya Bekasi dengan akses mudah bagi pengguna yang beraktivitas di Jakarta Timur.",
    "Pemuda Corner Parking":
      "Area parkir aman dan praktis di kawasan Pemuda yang cocok untuk kebutuhan harian dan kunjungan singkat.",
    "Matraman Urban Parking":
      "Fasilitas parkir strategis di Matraman dengan kapasitas yang mendukung mobil dan motor di area perkotaan yang aktif.",
    "Otista Smart Parking":
      "Area parkir terintegrasi di Otista yang memudahkan pengguna menemukan slot parkir secara lebih cepat dan efisien.",

    "Yos Sudarso Parking Point":
      "Lokasi parkir strategis di kawasan Yos Sudarso yang mendukung akses ke pusat aktivitas dan jalur utama Jakarta Utara.",
    "Sunter Avenue Parking":
      "Area parkir nyaman di Sunter dengan kapasitas parkir yang sesuai untuk pengguna harian maupun kebutuhan singkat.",
    "Kelapa Gading Parking Hub":
      "Fasilitas parkir modern di kawasan Kelapa Gading yang dekat dengan pusat kuliner, komersial, dan hunian.",
    "Pluit Bay Parking":
      "Area parkir yang berada di lokasi strategis kawasan Pluit dengan akses mudah dan kapasitas yang mendukung mobilitas pengguna.",
  };

  return (
    descriptions[name] ||
    "Lokasi parkir mitra SPOT yang menyediakan area parkir aman dan mudah diakses untuk kendaraan Anda."
  );
}

function PartnerRow({ partner }) {
  return (
    <div className="grid gap-5 border-b border-slate-200 py-7 lg:grid-cols-[200px_1fr_290px] lg:items-start">
      <div className="overflow-hidden rounded-[20px] bg-slate-100">
        {partner.image_url ? (
          <img
            src={partner.image_url}
            alt={partner.name}
            className="h-[190px] w-full object-cover"
          />
        ) : (
          <div className="h-[190px] w-full bg-gradient-to-br from-slate-100 to-slate-200" />
        )}
      </div>

      <div>
        <div className="text-sm text-slate-400">
          {partner.region?.name ?? "Wilayah Mitra"}
        </div>

        <h3 className="mt-1 text-2xl font-black text-slate-900">
          {partner.name}
        </h3>

        <p className="mt-3 max-w-2xl text-[15px] leading-8 text-slate-500">
          {getPartnerDescription(partner.name)}
        </p>

        <div className="mt-4 grid grid-cols-3 gap-3 border-y border-slate-200 py-4 text-slate-400">
          <div className="flex items-center gap-2 text-[15px]">
            <span>🚗</span>
            <span>{partner.car_spots ?? 0} Spot</span>
          </div>

          <div className="flex items-center gap-2 text-[15px]">
            <span>🛵</span>
            <span>{partner.motor_spots ?? 0} Spot</span>
          </div>

          <div className="flex items-center gap-2 text-[15px]">
            <span>🏢</span>
            <span>{(partner.car_spots ?? 0) + (partner.motor_spots ?? 0)} Total</span>
          </div>
        </div>

        <Link
          to={`/partner/${partner.id}`}
          className="mt-4 inline-flex items-center gap-2 text-[15px] font-semibold text-[#59BCC6] transition hover:opacity-80"
        >
          Lihat Petunjuk Arah <span>→</span>
        </Link>
      </div>

      <div className="flex h-full flex-col justify-between">
        <div className="flex justify-start lg:justify-end">
          <Link
            to={`/partner/${partner.id}`}
            className="rounded-full bg-[#59BCC6] px-7 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Lihat Detail
          </Link>
        </div>

        <div className="mt-4 overflow-hidden rounded-[20px] border border-slate-200 bg-slate-100 shadow-sm">
          <iframe
            title={`map-${partner.id}`}
            src="https://www.google.com/maps?q=Monas%20Jakarta&z=13&output=embed"
            className="h-[220px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}

const REGION_HERO_IMAGES = {
  "Jakarta Selatan": {
    url: "https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=2200&auto=format&fit=crop",
    position: "center",
  },
  "Jakarta Barat": {
    url: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=2200&auto=format&fit=crop",
    position: "center",
  },
  "Jakarta Timur": {
    url: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=2200&auto=format&fit=crop",
    position: "center",
  },
  "Jakarta Utara": {
    url: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?q=80&w=2200&auto=format&fit=crop",
    position: "center",
  },
};

const DEFAULT_HERO = {
  url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=2200&auto=format&fit=crop",
  position: "center",
};

export default function Home() {
  const [regions, setRegions] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);

  // khusus partner, dipisah dari hero
  const [selectedPartnerRegionId, setSelectedPartnerRegionId] = useState(1);
  const [partners, setPartners] = useState([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);

  const [loadingRegions, setLoadingRegions] = useState(true);
  const [loadingPartners, setLoadingPartners] = useState(true);

  const activeRegion = regions[activeIndex] ?? null;

  useEffect(() => {
    let mounted = true;

    setLoadingRegions(true);
    api
      .get("/regions")
      .then((res) => {
        if (!mounted) return;
        const data = res.data ?? [];
        setRegions(data);
        setActiveIndex(0);

        if (data.length > 0) {
          setSelectedPartnerRegionId(data[0].id);
        }
      })
      .catch((err) => {
        console.error("Failed to load regions:", err);
      })
      .finally(() => {
        if (!mounted) return;
        setLoadingRegions(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  // HERO auto slide, partner tidak ikut berubah
  useEffect(() => {
    if (!regions.length) return;

    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % regions.length);
    }, 6000);

    return () => clearInterval(id);
  }, [regions.length]);

  // fetch partner hanya berdasarkan region partner manual + page
  useEffect(() => {
    let mounted = true;
    setLoadingPartners(true);

    api
      .get("/partners", {
        params: { region_id: selectedPartnerRegionId, page },
      })
      .then((res) => {
        if (!mounted) return;
        setPartners(res.data?.data ?? []);
        setLastPage(res.data?.last_page ?? 1);
      })
      .catch((err) => {
        console.error("Failed to load partners:", err);
      })
      .finally(() => {
        if (!mounted) return;
        setLoadingPartners(false);
      });

    return () => {
      mounted = false;
    };
  }, [selectedPartnerRegionId, page]);

  const stats = useMemo(() => {
    const totalPartners = partners.length;
    const totalVehicles = partners.reduce(
      (sum, p) => sum + (p.car_spots ?? 0) + (p.motor_spots ?? 0),
      0
    );

    return {
      vehicles: `${totalVehicles.toLocaleString()}+`,
      area: "13.120 KM2",
      mitra: `${totalPartners}+`,
    };
  }, [partners]);

  const heroConfig = useMemo(() => {
    if (!activeRegion?.name) return DEFAULT_HERO;
    return REGION_HERO_IMAGES[activeRegion.name] ?? DEFAULT_HERO;
  }, [activeRegion]);

  const scrollToPartners = () => {
    const el = document.getElementById("partners-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const selectedPartnerRegionName = useMemo(() => {
    const found = regions.find((r) => r.id === selectedPartnerRegionId);
    return found?.name ?? "Wilayah Pilihan";
  }, [regions, selectedPartnerRegionId]);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* HERO */}
      <section className="relative pt-[72px]">
        <div className="relative h-[500px] w-full overflow-hidden md:h-[540px]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url('${heroConfig.url}')`,
              backgroundSize: "cover",
              backgroundPosition: heroConfig.position,
              backgroundRepeat: "no-repeat",
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/20 to-black/50" />

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="px-6 pb-24 text-center text-white md:pb-28">
              <p className="text-base font-medium opacity-95 md:text-lg">
                Temukan SPOT di Jakarta
              </p>

              <h1 className="mt-3 text-4xl font-black md:text-6xl">
                {loadingRegions ? "Loading..." : activeRegion?.name ?? "-"}
              </h1>

              <button
                onClick={scrollToPartners}
                className="mt-6 rounded-full border border-white/80 px-7 py-3 text-base font-medium text-white transition hover:bg-white/10"
              >
                Go There
              </button>
            </div>
          </div>

          {/* stats bubble */}
          <div className="absolute bottom-10 left-1/2 w-full max-w-7xl -translate-x-1/2 px-5 md:bottom-12">
            <div className="rounded-[28px] bg-white px-5 py-5 shadow-2xl">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-wrap gap-6">
                  <StatItem icon="🚘" label="Vehicles:" value={stats.vehicles} />
                  <StatItem icon="🌐" label="Lahan Spot:" value={stats.area} />
                  <StatItem icon="🏠" label="Jumlah Mitra" value={stats.mitra} />
                </div>

                <button
                  onClick={scrollToPartners}
                  className="rounded-full bg-[#59BCC6] px-8 py-3 text-sm font-semibold text-white transition hover:opacity-90"
                >
                  Explore More
                </button>
              </div>
            </div>

            {/* slider indicators */}
            <div className="mt-6 flex items-center justify-center gap-5">
              {regions.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className="flex flex-col items-center gap-2"
                >
                  <span
                    className={[
                      "block h-[2px] w-20 transition md:w-28",
                      idx === activeIndex ? "bg-[#59BCC6]" : "bg-white/70",
                    ].join(" ")}
                  />
                  <span className="text-lg text-white md:text-xl">
                    {idx + 1}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PARTNERS */}
      <section
        id="partners-section"
        className="mx-auto max-w-7xl px-5 pb-14 pt-10"
      >
        <div className="mb-7">
          <h2 className="text-3xl font-black text-slate-900 md:text-4xl">
            Temukan Lokasi Parkir Terdekat
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-8 text-slate-500 md:text-lg">
            SPOT membantu Anda menemukan dan memesan tempat parkir dengan cepat,
            mudah, dan aman di berbagai lokasi mitra.
          </p>
        </div>

        {/* tabs wilayah partner manual */}
        <div className="mb-8 flex flex-wrap gap-3">
          {regions.map((region) => {
            const active = selectedPartnerRegionId === region.id;

            return (
              <button
                key={region.id}
                onClick={() => {
                  setSelectedPartnerRegionId(region.id);
                  setPage(1);
                }}
                className={[
                  "rounded-full px-5 py-2.5 text-sm font-semibold transition",
                  active
                    ? "bg-[#59BCC6] text-white"
                    : "border border-[#59BCC6] text-[#59BCC6] hover:bg-[#59BCC6]/10",
                ].join(" ")}
              >
                {region.name}
              </button>
            );
          })}
        </div>

        <div className="mb-4 text-sm font-medium text-slate-400">
          Menampilkan lokasi parkir di{" "}
          <span className="font-semibold text-[#59BCC6]">
            {selectedPartnerRegionName}
          </span>
        </div>

        {loadingPartners ? (
          <div className="rounded-[22px] border border-slate-200 bg-white p-7 text-slate-500">
            Loading partners...
          </div>
        ) : (
          <div>
            {partners.map((partner) => (
              <PartnerRow key={partner.id} partner={partner} />
            ))}

            {!partners.length ? (
              <div className="rounded-[22px] border border-slate-200 bg-white p-7 text-slate-500">
                Belum ada partner di wilayah ini.
              </div>
            ) : null}
          </div>
        )}

        {/* pagination manual */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            className="text-2xl text-[#59BCC6] disabled:opacity-40"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page <= 1}
          >
            ←
          </button>

          {Array.from({ length: lastPage }).map((_, idx) => {
            const pageNumber = idx + 1;
            const active = page === pageNumber;

            return (
              <button
                key={pageNumber}
                onClick={() => setPage(pageNumber)}
                className={[
                  "grid h-11 w-11 place-items-center rounded-full border text-base transition",
                  active
                    ? "border-[#59BCC6] bg-[#59BCC6] text-white"
                    : "border-[#59BCC6] text-[#59BCC6] hover:bg-[#59BCC6]/10",
                ].join(" ")}
              >
                {pageNumber}
              </button>
            );
          })}

          <button
            className="text-2xl text-[#59BCC6] disabled:opacity-40"
            onClick={() => setPage((p) => Math.min(lastPage, p + 1))}
            disabled={page >= lastPage}
          >
            →
          </button>
        </div>
      </section>

      {/* CTA */}
      <section className="relative mt-4 overflow-hidden bg-[#59BCC6]">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center opacity-20" />
        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-12 text-white md:flex-row md:items-center">
          <div>
            <h3 className="text-3xl font-black md:text-4xl">
              Cari Tempat Parkir Dengan Mudah
            </h3>
            <p className="mt-2 text-lg font-medium md:text-xl">
              Pesan tempat parkir Anda sekarang dan hindari kesulitan mencari
              parkir di lokasi tujuan.
            </p>
          </div>

          <Link
            to="/reservation"
            className="rounded-full border border-white px-8 py-3 text-base font-medium text-white transition hover:bg-white/10"
          >
            Reservasi Sekarang
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#59BCC6] py-5 text-center text-white/90">
        <p className="text-sm md:text-base">
          © 2026 SPOT – Smart Parking Optimization Tool. All rights reserved.
        </p>
      </footer>
    </div>
  );
}