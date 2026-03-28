import { Link } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar";

function StatusBadge({ status }) {
  const styles =
    status === "Confirmed"
      ? "bg-green-100 text-green-700"
      : status === "Cancelled"
      ? "bg-red-100 text-red-700"
      : "bg-yellow-100 text-yellow-700";

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles}`}>
      {status}
    </span>
  );
}

function HistoryCard({ booking, onDelete }) {
  return (
    <div className="rounded-[22px] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#59BCC6]">
            Booking Code
          </div>
          <h3 className="mt-2 text-xl font-black text-slate-900">
            {booking.bookingCode}
          </h3>
        </div>

        <StatusBadge status={booking.status} />
      </div>

      <div className="mt-5 grid gap-3 text-sm text-slate-600 md:grid-cols-2">
        <div>
          <span className="font-semibold text-slate-900">Nama:</span>{" "}
          {booking.fullName}
        </div>
        <div>
          <span className="font-semibold text-slate-900">Telepon:</span>{" "}
          {booking.phone}
        </div>
        <div>
          <span className="font-semibold text-slate-900">Tujuan:</span>{" "}
          {booking.destination}
        </div>
        <div>
          <span className="font-semibold text-slate-900">Tanggal:</span>{" "}
          {booking.entryDate}
        </div>
        <div>
          <span className="font-semibold text-slate-900">Durasi:</span>{" "}
          {booking.duration}
        </div>
        <div>
          <span className="font-semibold text-slate-900">Kendaraan:</span>{" "}
          {booking.vehicleType} ({booking.vehicleCount})
        </div>
      </div>

      <div className="mt-5 rounded-[16px] bg-slate-50 p-4">
        <div className="text-sm text-slate-400">Estimasi Biaya</div>
        <div className="mt-1 text-2xl font-black text-[#59BCC6]">
          Rp {(booking.estimatedPrice || 0).toLocaleString("id-ID")}
        </div>
        <div className="mt-2 text-xs text-slate-400">
          Dibuat: {new Date(booking.createdAt).toLocaleString("id-ID")}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <Link
          to="/reservation"
          className="rounded-full bg-[#59BCC6] px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
        >
          Booking Lagi
        </Link>

        <button
          type="button"
          onClick={() => onDelete(booking.id)}
          className="rounded-full border border-red-300 px-5 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
        >
          Hapus
        </button>
      </div>
    </div>
  );
}

export default function BookingHistory() {
  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sort, setSort] = useState("newest");

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("spot_bookings") || "[]");
      setBookings(saved);
    } catch {
      setBookings([]);
    }
  }, []);

  const filteredBookings = useMemo(() => {
    let result = [...bookings];

    if (search.trim()) {
      const keyword = search.toLowerCase();
      result = result.filter(
        (item) =>
          item.bookingCode?.toLowerCase().includes(keyword) ||
          item.fullName?.toLowerCase().includes(keyword) ||
          item.destination?.toLowerCase().includes(keyword)
      );
    }

    if (statusFilter !== "all") {
      result = result.filter((item) => item.status === statusFilter);
    }

    if (sort === "newest") {
      result.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    } else if (sort === "oldest") {
      result.sort(
        (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      );
    } else if (sort === "price-high") {
      result.sort((a, b) => (b.estimatedPrice || 0) - (a.estimatedPrice || 0));
    } else if (sort === "price-low") {
      result.sort((a, b) => (a.estimatedPrice || 0) - (b.estimatedPrice || 0));
    }

    return result;
  }, [bookings, search, statusFilter, sort]);

  const handleDelete = (id) => {
    const updated = bookings.filter((item) => item.id !== id);
    setBookings(updated);
    localStorage.setItem("spot_bookings", JSON.stringify(updated));
  };

  const handleClearAll = () => {
    const confirmDelete = window.confirm(
      "Yakin ingin menghapus semua riwayat booking?"
    );
    if (!confirmDelete) return;

    setBookings([]);
    localStorage.setItem("spot_bookings", JSON.stringify([]));
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* HERO */}
      <section className="relative pt-[72px]">
        <div className="relative h-[240px] overflow-hidden md:h-[270px]">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=1800&auto=format&fit=crop')] bg-cover bg-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/45 to-black/20" />

          <div className="relative mx-auto flex h-full max-w-7xl items-center px-5 text-white md:px-6">
            <div>
              <p className="text-sm font-medium text-white/85 md:text-base">
                Booking History
              </p>
              <h1 className="mt-3 text-3xl font-black md:text-5xl">
                Riwayat Reservasi Kamu
              </h1>
              <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/80 md:text-base">
                Lihat seluruh riwayat booking, cari data reservasi, dan kelola
                reservasi yang sudah pernah dibuat.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FILTERS */}
      <section className="mx-auto max-w-7xl px-5 py-8 md:px-6">
        <div className="rounded-[22px] border border-slate-200 bg-slate-50 p-5 shadow-sm">
          <div className="grid gap-4 md:grid-cols-[1.3fr_0.8fr_0.8fr]">
            <div>
              <label className="mb-2 block text-sm text-slate-400">
                Cari Booking
              </label>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari kode booking, nama, atau tujuan..."
                className="w-full rounded-full border border-slate-300 bg-white px-5 py-3 text-base outline-none transition focus:border-[#59BCC6]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-400">
                Filter Status
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full rounded-full border border-slate-300 bg-white px-5 py-3 text-base outline-none transition focus:border-[#59BCC6]"
              >
                <option value="all">Semua Status</option>
                <option value="Pending Confirmation">Pending Confirmation</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-400">
                Urutkan
              </label>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="w-full rounded-full border border-slate-300 bg-white px-5 py-3 text-base outline-none transition focus:border-[#59BCC6]"
              >
                <option value="newest">Terbaru</option>
                <option value="oldest">Terlama</option>
                <option value="price-high">Biaya Tertinggi</option>
                <option value="price-low">Biaya Terendah</option>
              </select>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              to="/reservation"
              className="rounded-full bg-[#59BCC6] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Buat Reservasi Baru
            </Link>

            <button
              type="button"
              onClick={handleClearAll}
              className="rounded-full border border-red-300 px-6 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
            >
              Hapus Semua Riwayat
            </button>
          </div>
        </div>
      </section>

      {/* LIST */}
      <section className="mx-auto max-w-7xl px-5 pb-14 md:px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-black text-slate-900 md:text-3xl">
              Daftar Booking
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Total {filteredBookings.length} booking ditemukan
            </p>
          </div>
        </div>

        {filteredBookings.length === 0 ? (
          <div className="rounded-[24px] border border-slate-200 bg-white p-10 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-3xl">
              🗂️
            </div>
            <h3 className="mt-5 text-2xl font-black text-slate-900">
              Belum Ada Riwayat Booking
            </h3>
            <p className="mt-3 text-[15px] leading-7 text-slate-500">
              Belum ada data booking yang cocok dengan filter yang dipilih.
            </p>

            <div className="mt-6">
              <Link
                to="/reservation"
                className="rounded-full bg-[#59BCC6] px-7 py-3 text-sm font-semibold text-white transition hover:opacity-90"
              >
                Buat Reservasi Sekarang
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-5">
            {filteredBookings.map((booking) => (
              <HistoryCard
                key={booking.id}
                booking={booking}
                onDelete={handleDelete}
              />
            ))}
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