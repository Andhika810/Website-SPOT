import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function ContactCard({ icon, title, value, sub }) {
  return (
    <div className="rounded-[18px] border border-slate-200 bg-white px-5 py-5 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#59BCC6]/10 text-lg text-[#59BCC6]">
        {icon}
      </div>
      <h3 className="mt-3 text-lg font-black text-slate-900">{title}</h3>
      <p className="mt-2 text-sm font-medium text-[#59BCC6]">{value}</p>
      {sub ? <p className="mt-1 text-xs text-slate-400">{sub}</p> : null}
    </div>
  );
}

function InputError({ message }) {
  if (!message) return null;
  return <p className="mt-2 text-sm text-red-500">{message}</p>;
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-slate-100 py-3">
      <span className="text-sm text-slate-400">{label}</span>
      <span className="text-right text-sm font-semibold text-slate-700">
        {value || "-"}
      </span>
    </div>
  );
}

export default function Reservation() {
  const navigate = useNavigate();

  const destinationOptions = [
    "Bangka",
    "Nasi Kuning Bangka",
    "Rumah Sheren",
    "Palmerah",
    "Mampang",
    "Kemang",
    "Monas",
  ];

  const vehicleCounts = ["1", "2", "3", "4", "5"];
  const vehicleTypes = ["Mobil", "Motor", "Mobil Elektrik", "Campuran"];
  const durationOptions = ["1 Jam", "2 Jam", "3 Jam", "4 Jam", "Full Day"];

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    vehicleCount: "",
    vehicleType: "",
    entryDate: "",
    destination: destinationOptions[0],
    duration: "",
    note: "",
  });

  const [errors, setErrors] = useState({});

  const today = useMemo(() => {
    const d = new Date();
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  }, []);

  const estimatedPrice = useMemo(() => {
    const base = form.vehicleType === "Mobil Elektrik" ? 15000 : form.vehicleType === "Mobil" ? 12000 : form.vehicleType === "Motor" ? 7000 : form.vehicleType === "Campuran" ? 18000 : 0;

    const multiplier =
      form.duration === "1 Jam"
        ? 1
        : form.duration === "2 Jam"
        ? 2
        : form.duration === "3 Jam"
        ? 3
        : form.duration === "4 Jam"
        ? 4
        : form.duration === "Full Day"
        ? 8
        : 0;

    const count = Number(form.vehicleCount || 0);

    if (!base || !multiplier || !count) return 0;
    return base * multiplier * count;
  }, [form.vehicleType, form.duration, form.vehicleCount]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.fullName.trim()) {
      newErrors.fullName = "Nama lengkap wajib diisi.";
    }

    if (!form.phone.trim()) {
      newErrors.phone = "Nomor telepon wajib diisi.";
    } else if (!/^[0-9+\s-]{8,20}$/.test(form.phone)) {
      newErrors.phone = "Format nomor telepon tidak valid.";
    }

    if (!form.vehicleCount) {
      newErrors.vehicleCount = "Jumlah kendaraan wajib dipilih.";
    }

    if (!form.vehicleType) {
      newErrors.vehicleType = "Jenis kendaraan wajib dipilih.";
    }

    if (!form.entryDate) {
      newErrors.entryDate = "Tanggal masuk wajib dipilih.";
    }

    if (!form.destination) {
      newErrors.destination = "Tujuan parkir wajib dipilih.";
    }

    if (!form.duration) {
      newErrors.duration = "Durasi parkir wajib dipilih.";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = validateForm();
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    const booking = {
      id: Date.now(),
      bookingCode: `SPOT-${Date.now().toString().slice(-6)}`,
      status: "Pending Confirmation",
      createdAt: new Date().toISOString(),
      estimatedPrice,
      ...form,
    };

    const existing = JSON.parse(localStorage.getItem("spot_bookings") || "[]");
    const updated = [booking, ...existing];
    localStorage.setItem("spot_bookings", JSON.stringify(updated));
    localStorage.setItem("spot_latest_booking", JSON.stringify(booking));

    navigate("/booking-success");
  };

  const handleReset = () => {
    setForm({
      fullName: "",
      phone: "",
      vehicleCount: "",
      vehicleType: "",
      entryDate: "",
      destination: destinationOptions[0],
      duration: "",
      note: "",
    });
    setErrors({});
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* HERO */}
      <section className="relative pt-[72px]">
        <div className="relative h-[280px] overflow-hidden md:h-[320px]">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=1800&auto=format&fit=crop')] bg-cover bg-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/45 to-black/20" />

          <div className="relative mx-auto flex h-full max-w-7xl items-center px-5 md:px-6">
            <div className="max-w-3xl text-white">
              <p className="text-sm font-medium text-white/85 md:text-base">
                Reservation SPOT
              </p>
              <h1 className="mt-3 text-3xl font-black leading-tight md:text-5xl">
                Reservasi Parkir Jadi
                <br />
                Lebih Cepat dan Nyaman
              </h1>
              <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/80 md:text-base">
                Pilih lokasi, isi detail kendaraan, dan amankan tempat parkirmu
                sebelum sampai tujuan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT CARDS */}
      <section className="relative z-10 mx-auto -mt-8 max-w-7xl px-5 md:px-6">
        <div className="grid gap-4 md:grid-cols-3">
          <ContactCard
            icon="📞"
            title="Layanan Call Center"
            value="+123 456 789"
            sub="Siap membantu setiap hari"
          />
          <ContactCard
            icon="✉️"
            title="Layanan via Email"
            value="spot@email.com"
            sub="Balasan cepat untuk pertanyaan reservasi"
          />
          <ContactCard
            icon="📍"
            title="Kunjungan ke Kantor"
            value="Jalan Kelompok Parkir Jaya Jaya"
            sub="Jakarta, Indonesia"
          />
        </div>
      </section>

      {/* MAP + INTRO */}
      <section className="mx-auto max-w-7xl px-5 py-10 md:px-6">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch">
          <div className="overflow-hidden rounded-[22px] border border-slate-200 shadow-sm">
            <iframe
              title="spot-map"
              src="https://www.google.com/maps?q=Monas%20Jakarta&z=12&output=embed"
              className="h-[300px] w-full md:h-[340px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="rounded-[22px] border border-slate-200 bg-slate-50 p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#59BCC6]">
              Easy Booking
            </p>
            <h2 className="mt-3 text-2xl font-black text-slate-900 md:text-3xl">
              Buat Reservasi Dengan Langkah Sederhana
            </h2>
            <p className="mt-4 text-[15px] leading-8 text-slate-500">
              Isi data kendaraan, tentukan lokasi dan durasi parkir, lalu
              simpan reservasi untuk mendapatkan pengalaman parkir yang lebih
              aman dan efisien.
            </p>

            <div className="mt-6 space-y-4">
              <div className="rounded-[16px] bg-white px-4 py-4">
                <div className="text-sm font-semibold text-slate-900">
                  1. Pilih detail reservasi
                </div>
                <div className="mt-1 text-sm text-slate-500">
                  Tentukan kendaraan, tanggal, dan durasi parkir.
                </div>
              </div>

              <div className="rounded-[16px] bg-white px-4 py-4">
                <div className="text-sm font-semibold text-slate-900">
                  2. Tentukan tujuan parkir
                </div>
                <div className="mt-1 text-sm text-slate-500">
                  Pilih lokasi parkir yang paling sesuai dengan kebutuhanmu.
                </div>
              </div>

              <div className="rounded-[16px] bg-white px-4 py-4">
                <div className="text-sm font-semibold text-slate-900">
                  3. Simpan dan konfirmasi
                </div>
                <div className="mt-1 text-sm text-slate-500">
                  Booking akan tersimpan ke riwayat dan siap diproses.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FORM SECTION */}
      <section className="mx-auto max-w-7xl px-5 pb-14 md:px-6">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-[24px] bg-slate-50 px-5 py-7 shadow-sm md:px-7">
            <div className="text-center">
              <h2 className="text-2xl font-black text-slate-900 md:text-4xl">
                Buat Lokasi <span className="text-[#59BCC6]">Parkir</span>{" "}
                Melalui <span className="text-[#59BCC6]">Form Dibawah</span>
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm text-slate-400">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Masukkan nama lengkap"
                    className="w-full rounded-full border border-slate-300 bg-white px-5 py-3 text-base outline-none transition focus:border-[#59BCC6]"
                  />
                  <InputError message={errors.fullName} />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-400">
                    Nomor Telepon
                  </label>
                  <input
                    type="text"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Ex: +xxx xxx xxx"
                    className="w-full rounded-full border border-slate-300 bg-white px-5 py-3 text-base outline-none transition focus:border-[#59BCC6]"
                  />
                  <InputError message={errors.phone} />
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm text-slate-400">
                    Jumlah Kendaraan
                  </label>
                  <select
                    name="vehicleCount"
                    value={form.vehicleCount}
                    onChange={handleChange}
                    className="w-full rounded-full border border-slate-300 bg-white px-5 py-3 text-base outline-none transition focus:border-[#59BCC6]"
                  >
                    <option value="">Pilih jumlah kendaraan</option>
                    {vehicleCounts.map((count) => (
                      <option key={count} value={count}>
                        {count}
                      </option>
                    ))}
                  </select>
                  <InputError message={errors.vehicleCount} />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-400">
                    Tanggal Masuk
                  </label>
                  <input
                    type="date"
                    name="entryDate"
                    value={form.entryDate}
                    onChange={handleChange}
                    min={today}
                    className="w-full rounded-full border border-slate-300 bg-white px-5 py-3 text-base outline-none transition focus:border-[#59BCC6]"
                  />
                  <InputError message={errors.entryDate} />
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm text-slate-400">
                    Jenis Kendaraan
                  </label>
                  <select
                    name="vehicleType"
                    value={form.vehicleType}
                    onChange={handleChange}
                    className="w-full rounded-full border border-slate-300 bg-white px-5 py-3 text-base outline-none transition focus:border-[#59BCC6]"
                  >
                    <option value="">Pilih jenis kendaraan</option>
                    {vehicleTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  <InputError message={errors.vehicleType} />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-400">
                    Durasi Parkir
                  </label>
                  <select
                    name="duration"
                    value={form.duration}
                    onChange={handleChange}
                    className="w-full rounded-full border border-slate-300 bg-white px-5 py-3 text-base outline-none transition focus:border-[#59BCC6]"
                  >
                    <option value="">Pilih durasi parkir</option>
                    {durationOptions.map((duration) => (
                      <option key={duration} value={duration}>
                        {duration}
                      </option>
                    ))}
                  </select>
                  <InputError message={errors.duration} />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-400">
                  Tujuan Parkir
                </label>
                <select
                  name="destination"
                  value={form.destination}
                  onChange={handleChange}
                  className="w-full rounded-full border border-slate-300 bg-white px-5 py-3 text-base outline-none transition focus:border-[#59BCC6]"
                >
                  {destinationOptions.map((destination) => (
                    <option key={destination} value={destination}>
                      {destination}
                    </option>
                  ))}
                </select>
                <InputError message={errors.destination} />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-400">
                  Catatan Tambahan
                </label>
                <textarea
                  name="note"
                  value={form.note}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Tambahkan catatan jika ada..."
                  className="w-full rounded-[18px] border border-slate-300 bg-white px-5 py-4 text-base outline-none transition focus:border-[#59BCC6]"
                />
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  type="submit"
                  className="flex-1 rounded-full bg-[#59BCC6] px-8 py-3.5 text-base font-medium text-white transition hover:opacity-90"
                >
                  Buat Tujuan Parkir
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-full border border-[#59BCC6] px-8 py-3.5 text-base font-medium text-[#59BCC6] transition hover:bg-[#59BCC6]/10"
                >
                  Reset
                </button>
              </div>
            </form>
          </div>

          {/* SUMMARY */}
          <div className="h-fit rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#59BCC6]">
              Booking Summary
            </p>
            <h3 className="mt-3 text-2xl font-black text-slate-900">
              Ringkasan Reservasi
            </h3>

            <div className="mt-5">
              <SummaryRow label="Nama" value={form.fullName} />
              <SummaryRow label="Telepon" value={form.phone} />
              <SummaryRow label="Jumlah Kendaraan" value={form.vehicleCount} />
              <SummaryRow label="Jenis Kendaraan" value={form.vehicleType} />
              <SummaryRow label="Tanggal Masuk" value={form.entryDate} />
              <SummaryRow label="Tujuan" value={form.destination} />
              <SummaryRow label="Durasi" value={form.duration} />
            </div>

            <div className="mt-6 rounded-[18px] bg-[#59BCC6]/10 p-5">
              <div className="text-sm text-slate-500">Estimasi Biaya</div>
              <div className="mt-2 text-3xl font-black text-[#59BCC6]">
                Rp {estimatedPrice.toLocaleString("id-ID")}
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Estimasi biaya dihitung berdasarkan jenis kendaraan, jumlah
                kendaraan, dan durasi parkir yang kamu pilih.
              </p>
            </div>

            <div className="mt-6 rounded-[18px] bg-slate-50 p-5">
              <div className="text-sm font-semibold text-slate-900">
                Tips Reservasi
              </div>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-500">
                <li>• Pastikan nomor telepon aktif untuk konfirmasi booking.</li>
                <li>• Pilih tanggal masuk sesuai jadwal kedatangan.</li>
                <li>• Tambahkan catatan jika membawa kendaraan khusus.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#59BCC6] py-6 text-center text-white/90">
        <p className="text-base md:text-lg">
          Copyright © 2026 SPOT Company. All rights reserved.
        </p>
        <p className="mt-2 text-sm md:text-base">Dikuyyy</p>
      </footer>
    </div>
  );
}