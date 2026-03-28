import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function DealCard({ item }) {
  return (
    <div className="overflow-hidden rounded-[20px] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="grid md:grid-cols-[210px_1fr]">
        <div className="min-h-[200px] overflow-hidden bg-slate-100">
          <img
            src={item.image}
            alt={item.name}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-5">
          <p className="text-sm text-[#59BCC6]">
            *Tersedia {item.available} Spot Parkir
          </p>

          <h3 className="mt-3 text-2xl font-black leading-tight text-slate-900 md:text-[30px]">
            {item.name}
          </h3>

          <div className="mt-4 grid grid-cols-2 gap-4 border-y border-slate-200 py-3 text-slate-400">
            <div className="flex items-center gap-2 text-[14px]">
              <span>🕒</span>
              <span>{item.duration}</span>
            </div>

            <div className="flex items-center gap-2 text-[14px]">
              <span>📍</span>
              <span>{item.location}</span>
            </div>
          </div>

          <p className="mt-4 text-[14px] leading-8 text-slate-500">
            Tersedia parkiran mobil, mobil elektrik, dan motor di area{" "}
            {item.type}. Cocok untuk kebutuhan harian maupun reservasi singkat.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-sm text-slate-400">Biaya Parkir</div>
              <div className="text-[18px] font-black text-[#59BCC6]">
                Rp {item.price.toLocaleString("id-ID")}
              </div>
            </div>

            <Link
              to="/reservation"
              className="rounded-full bg-[#59BCC6] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Pesan Parkiran
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Deals() {
  const allDeals = [
    {
      id: 1,
      name: "SPOT Kemang Parking",
      location: "Jakarta Selatan",
      price: 10000,
      available: 145,
      duration: "2 Jam yang lalu",
      type: "Daily Places",
      image:
        "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=1600&auto=format&fit=crop",
    },
    {
      id: 2,
      name: "SPOT Monas Parking",
      location: "Jakarta Pusat",
      price: 15000,
      available: 120,
      duration: "1 Jam yang lalu",
      type: "Daily Places",
      image:
        "https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?q=80&w=1600&auto=format&fit=crop",
    },
    {
      id: 3,
      name: "SPOT Kelapa Gading Parking",
      location: "Jakarta Utara",
      price: 20000,
      available: 98,
      duration: "3 Jam yang lalu",
      type: "Daily Places",
      image:
        "https://images.unsplash.com/photo-1486006920555-c77dcf18193c?q=80&w=1600&auto=format&fit=crop",
    },
    {
      id: 4,
      name: "SPOT Daan Mogot Parking",
      location: "Jakarta Barat",
      price: 12000,
      available: 110,
      duration: "4 Jam yang lalu",
      type: "Daily Places",
      image:
        "https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1600&auto=format&fit=crop",
    },
    {
      id: 5,
      name: "SPOT Otista Parking",
      location: "Jakarta Timur",
      price: 8000,
      available: 165,
      duration: "30 Menit yang lalu",
      type: "Daily Places",
      image:
        "https://images.unsplash.com/photo-1519583272095-6433daf26b6e?q=80&w=1600&auto=format&fit=crop",
    },
    {
      id: 6,
      name: "SPOT Bogor Center Parking",
      location: "Bogor",
      price: 7000,
      available: 180,
      duration: "1 Hari yang lalu",
      type: "Daily Places",
      image:
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1800&auto=format&fit=crop",
    },
  ];

  const locations = [
    "Depok",
    "Jakarta Selatan",
    "Jakarta Timur",
    "Jakarta Pusat",
    "Jakarta Utara",
    "Jakarta Barat",
    "Bogor",
    "Tangerang",
    "Banten",
  ];

  const [locationInput, setLocationInput] = useState("");
  const [priceInput, setPriceInput] = useState("");
  const [sortInput, setSortInput] = useState("default");

  const [appliedFilters, setAppliedFilters] = useState({
    location: "",
    price: "",
    sort: "default",
  });

  const filteredDeals = useMemo(() => {
    let result = [...allDeals];

    if (appliedFilters.location) {
      result = result.filter(
        (item) => item.location === appliedFilters.location
      );
    }

    if (appliedFilters.price) {
      result = result.filter((item) => {
        if (appliedFilters.price === "<10000") return item.price < 10000;
        if (appliedFilters.price === "10000-15000") {
          return item.price >= 10000 && item.price <= 15000;
        }
        if (appliedFilters.price === ">15000") return item.price > 15000;
        return true;
      });
    }

    if (appliedFilters.sort === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (appliedFilters.sort === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (appliedFilters.sort === "available-desc") {
      result.sort((a, b) => b.available - a.available);
    } else if (appliedFilters.sort === "name-asc") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [appliedFilters]);

  const handleSearch = () => {
    setAppliedFilters({
      location: locationInput,
      price: priceInput,
      sort: sortInput,
    });
  };

  const handleReset = () => {
    setLocationInput("");
    setPriceInput("");
    setSortInput("default");
    setAppliedFilters({
      location: "",
      price: "",
      sort: "default",
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* HERO */}
      <section className="relative pt-[72px]">
        <div className="relative h-[320px] overflow-hidden md:h-[350px]">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=1800&auto=format&fit=crop')] bg-cover bg-center" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black/55" />

          <div className="relative flex h-full items-center justify-center px-5 text-center text-white">
            <div>
              <p className="text-sm font-medium text-white/90 md:text-base">
                Pesan Tempat Parkir
              </p>

              <h1 className="mt-3 text-4xl font-black md:text-5xl">
                Lebih Mudah & Praktis
              </h1>

              <button className="mt-6 rounded-full border border-white px-7 py-3 text-sm font-medium text-white transition hover:bg-white/10 md:text-base">
                Discover More
              </button>
            </div>
          </div>
        </div>

        {/* FILTER BAR */}
        <div className="relative z-20 mx-auto -mt-7 max-w-6xl px-5">
          <div className="rounded-[22px] bg-[#59BCC6] px-6 py-6 shadow-xl md:px-8">
            <div className="grid gap-6 lg:grid-cols-[180px_1fr_1fr_1fr] lg:items-end">
              <div className="text-white">
                <div className="text-2xl font-black leading-tight">
                  Temukan
                  <br />
                  Berdasarkan:
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm text-white/90">
                  Lokasi Parkir
                </label>
                <select
                  value={locationInput}
                  onChange={(e) => setLocationInput(e.target.value)}
                  className="w-full border-b border-white/60 bg-transparent px-1 py-2 text-white outline-none"
                >
                  <option value="" className="text-slate-900">
                    Semua Lokasi
                  </option>
                  {locations.map((location) => (
                    <option
                      key={location}
                      value={location}
                      className="text-slate-900"
                    >
                      {location}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-white/90">
                  Biaya Parkir
                </label>
                <select
                  value={priceInput}
                  onChange={(e) => setPriceInput(e.target.value)}
                  className="w-full border-b border-white/60 bg-transparent px-1 py-2 text-white outline-none"
                >
                  <option value="" className="text-slate-900">
                    Semua Harga
                  </option>
                  <option value="<10000" className="text-slate-900">
                    Di bawah Rp 10.000
                  </option>
                  <option value="10000-15000" className="text-slate-900">
                    Rp 10.000 - Rp 15.000
                  </option>
                  <option value=">15000" className="text-slate-900">
                    Di atas Rp 15.000
                  </option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-white/90">
                  Urutkan
                </label>
                <select
                  value={sortInput}
                  onChange={(e) => setSortInput(e.target.value)}
                  className="w-full border-b border-white/60 bg-transparent px-1 py-2 text-white outline-none"
                >
                  <option value="default" className="text-slate-900">
                    Default
                  </option>
                  <option value="price-asc" className="text-slate-900">
                    Harga Termurah
                  </option>
                  <option value="price-desc" className="text-slate-900">
                    Harga Tertinggi
                  </option>
                  <option value="available-desc" className="text-slate-900">
                    Slot Terbanyak
                  </option>
                  <option value="name-asc" className="text-slate-900">
                    Nama A-Z
                  </option>
                </select>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                onClick={handleSearch}
                className="rounded-full border border-white px-7 py-3 text-sm font-medium text-white transition hover:bg-white/10 md:text-base"
              >
                Search Results
              </button>

              <button
                onClick={handleReset}
                className="rounded-full bg-white px-7 py-3 text-sm font-medium text-[#59BCC6] transition hover:opacity-90 md:text-base"
              >
                Reset Filter
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ACTIVE FILTER INFO */}
      <section className="mx-auto mt-8 max-w-7xl px-5">
        <div className="flex justify-center">
          <div className="flex flex-wrap justify-center gap-3 text-sm">
            {appliedFilters.location ? (
              <span className="rounded-full bg-slate-100 px-4 py-2 text-slate-600">
                Lokasi: {appliedFilters.location}
              </span>
            ) : null}

            {appliedFilters.price ? (
              <span className="rounded-full bg-slate-100 px-4 py-2 text-slate-600">
                Harga: {appliedFilters.price}
              </span>
            ) : null}

            {appliedFilters.sort !== "default" ? (
              <span className="rounded-full bg-slate-100 px-4 py-2 text-slate-600">
                Sort: {appliedFilters.sort}
              </span>
            ) : null}

            {!appliedFilters.location &&
            !appliedFilters.price &&
            appliedFilters.sort === "default" ? (
              <span className="rounded-full bg-slate-100 px-4 py-2 text-slate-500">
                Menampilkan semua hasil parkir
              </span>
            ) : null}
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <section className="mx-auto max-w-7xl px-5 py-12">
        <div className="text-center">
          <h2 className="text-3xl font-black text-slate-900 md:text-5xl">
            Hasil Yang Kamu Cari
          </h2>
          <p className="mt-3 text-base text-slate-400 md:text-lg">
            Berikut adalah hasil dari pencarian kamu
          </p>
        </div>

        <div className="mt-10 grid gap-5 xl:grid-cols-2">
          {filteredDeals.length > 0 ? (
            filteredDeals.map((item) => <DealCard key={item.id} item={item} />)
          ) : (
            <div className="col-span-full rounded-[22px] border border-slate-200 bg-slate-50 p-10 text-center text-base text-slate-500 shadow-sm md:text-lg">
              Tidak ada hasil yang sesuai dengan filter yang dipilih.
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="relative mt-4 overflow-hidden bg-[#59BCC6]">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center opacity-20" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-12 text-white md:flex-row md:items-center">
          <div>
            <h3 className="text-3xl font-black md:text-4xl">
              ARE YOU LOOKING TO PARKING ?
            </h3>
            <p className="mt-2 text-base font-medium md:text-xl">
              Make A Reservation By Clicking The Button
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