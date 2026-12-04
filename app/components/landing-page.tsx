"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Barbell, Briefcase, Check, CookingPot, FlowArrow, List, Storefront, Truck, X, CaretDown, CaretLeft, CaretRight, Buildings, ChartLineUp, ClipboardText, UsersThree, ChatCircleDots, PaperPlaneTilt, InstagramLogo, FacebookLogo, YoutubeLogo, WhatsappLogo, LockKey } from "@phosphor-icons/react/dist/ssr";
import type { ViewKey } from "./product-preview";

const industries = [[Storefront, "Retail & toko", "Catat penjualan dan pantau stok toko.", "/industri/retail.jpg", "retail-fnb"], [CookingPot, "Restoran & kafe", "Hubungkan pesanan, kasir, dan dapur.", "/industri/restoran.jpg", "retail-fnb"], [Truck, "Distributor", "Pantau persediaan dan pergerakan barang.", "/industri/distributor.jpg", "logistik"], [Briefcase, "Bisnis jasa", "Simpan catatan dan ringkasan keuangan.", "/industri/jasa.jpg", "akuntansi"], [Barbell, "Gym & fitness", "Kelola kehadiran tim dan aktivitas harian.", "/industri/gym.jpg", "absensi"], [FlowArrow, "Bisnis proyek", "Pantau kehadiran tim dan pekerjaan.", "/industri/proyek.jpg", "absensi"]] as const;
const features = [
  { name: "Laporan", view: "laporan" as ViewKey, image: "/fitur/1.png", title: "Laporan usaha siap dipantau.", desc: "Lihat gambaran kinerja usaha dari data yang terkumpul, lalu bandingkan hasilnya untuk menentukan langkah berikutnya.", points: ["Ringkasan performa bisnis", "Bandingkan periode dengan mudah", "Pantau metrik penting", "Ambil keputusan dari data"] },
  { name: "Akunting", view: "akunting" as ViewKey, image: "/fitur/2.png", title: "Akuntansi tersusun rapi.", desc: "Catatan keuangan tersusun dalam akun dan jurnal agar laporan usaha lebih mudah dibuat dan dipahami.", points: ["Daftar akun terstruktur", "Jurnal tercatat otomatis", "Laporan keuangan siap pakai", "Memudahkan pelaporan"] },
  { name: "Aset", view: "laporan" as ViewKey, image: "/fitur/3.png", title: "Aset tetap terdokumentasi.", desc: "Simpan informasi aset usaha di satu tempat supaya nilai, status, dan perkembangannya mudah ditelusuri.", points: ["Daftar aset usaha", "Nilai dan status tercatat", "Pemantauan lebih mudah", "Data aset tersentral"] },
  { name: "Kas dan Bank", view: "kasbank" as ViewKey, image: "/fitur/4.png", title: "Arus kas lebih jelas.", desc: "Pantau uang masuk dan keluar beserta saldo rekening agar kondisi kas usaha selalu terlihat.", points: ["Catat pemasukan dan pengeluaran", "Pantau saldo kas dan bank", "Mutasi mudah ditelusuri", "Data siap direkap"] },
  { name: "Penjualan", view: "penjualan" as ViewKey, image: "/fitur/5.png", title: "Catat penjualan dengan rapi.", desc: "Simpan transaksi dan nota penjualan untuk memudahkan Anda memeriksa hasil jualan setiap hari.", points: ["Transaksi dan nota tercatat", "Pantau produk terlaris", "Lihat total penjualan harian", "Data siap dievaluasi"] },
  { name: "Pembelian", view: "pembelian" as ViewKey, image: "/fitur/6.png", title: "Pembelian lebih terkendali.", desc: "Kelola pesanan ke supplier sampai barang diterima, dengan rincian biaya dan jumlah yang tercatat jelas.", points: ["Catat pesanan supplier", "Pantau status penerimaan", "Detail harga dan jumlah jelas", "Proses pembelian tertata"] },
  { name: "Inventory", view: "inventori" as ViewKey, image: "/fitur/7.png", title: "Stok terpantau di setiap lokasi.", desc: "Ketahui jumlah stok dan pergerakan barang agar pengadaan serta pengecekan persediaan lebih terarah.", points: ["Sisa stok real-time", "Perpindahan barang tercatat", "Notifikasi stok menipis", "Opname lebih teratur"] },
  { name: "Produksi", view: "produksi" as ViewKey, image: "/fitur/8.png", title: "Alur produksi mudah dipantau.", desc: "Rencanakan proses produksi dan catat pemakaian bahan hingga hasilnya siap masuk ke persediaan.", points: ["Rencana produksi harian", "Pemakaian bahan tercatat", "Progres tiap tahap terlihat", "Hasil produksi terekam"] },
  { name: "Data", view: "penjualan" as ViewKey, image: "/fitur/9.png", title: "Nota dan data usaha tersimpan.", desc: "Temukan kembali nota dan dokumen transaksi dengan cepat lewat penyimpanan dan riwayat yang teratur.", points: ["Nota digital tersimpan rapi", "Pencarian dokumen cepat", "Riwayat transaksi lengkap", "Akses data kapan saja"] },
  { name: "Resto", view: "pos" as ViewKey, image: "/fitur/10.png", title: "Kasir dan dapur terhubung.", desc: "Hubungkan pencatatan pesanan, pembayaran, dan proses dapur agar pelayanan restoran berjalan lancar.", points: ["Pesanan meja tercatat", "Pembayaran lebih cepat", "Pantau pesanan berjalan", "Ringkas penjualan harian"] },
  { name: "Gym", view: "timproyek" as ViewKey, image: "/fitur/11.png", title: "Operasional gym lebih rapi.", desc: "Kelola aktivitas harian gym dalam satu alur, dari data member sampai kehadiran dan layanan.", points: ["Kelola member dan paket", "Pantau kehadiran", "Catat layanan harian", "Laporan operasional jelas"] },
  { name: "Pengaturan", view: "laporan" as ViewKey, image: "/fitur/12.png", title: "Pengaturan sistem lebih fleksibel.", desc: "Atur preferensi dan akses sesuai cara kerja tim supaya penggunaan sistem cocok dengan kebutuhan usaha.", points: ["Sesuaikan kebutuhan usaha", "Atur akses dan preferensi", "Kelola data operasional", "Konfigurasi mudah dipantau"] },
  { name: "Member", view: "pos" as ViewKey, image: "/fitur/13.png", title: "Pelanggan lebih loyal.", desc: "Simpan profil dan riwayat kunjungan pelanggan untuk membantu usaha membangun hubungan jangka panjang.", points: ["Kelola data member", "Program loyalitas sederhana", "Riwayat kunjungan tercatat", "Dorong pembelian ulang"] },
  { name: "Project", view: "timproyek" as ViewKey, image: "/fitur/14.png", title: "Proyek tim tetap terarah.", desc: "Satukan progres dan pembagian tugas agar setiap anggota tim tahu pekerjaan yang perlu diselesaikan.", points: ["Pantau progres proyek", "Tanggung jawab jelas", "Aktivitas tim tercatat", "Ringkasan pekerjaan mudah dilihat"] },
  { name: "Absensi", view: "timproyek" as ViewKey, image: "/fitur/15.png", title: "Kehadiran tim lebih terpantau.", desc: "Catat waktu hadir dan jam kerja untuk memudahkan pemantauan serta rekap kehadiran tim.", points: ["Catat kehadiran harian", "Pantau jam kerja tim", "Rekap absensi otomatis", "Data hadir mudah dicek"] },
];
const posFeatures = [
  { name: "Peta meja", hint: "Status meja tiap lantai", image: "/pos/peta-meja.jpg", title: "Semua meja terlihat dalam satu layar.", desc: "Buka sesi kasir, pilih lantai, dan pantau meja mana yang terisi, kosong, atau menunggu pembayaran.", points: ["Filter semua, sedang dipakai, atau per lantai", "Jumlah pax, member, dan lama duduk tercatat", "Meja take away ikut terpantau", "Total orderan pending tampil di satu baris"] },
  { name: "Order kasir", hint: "Menu, kategori, dan add-on", image: "/pos/order-kasir.jpg", title: "Order cepat, menu langsung ketemu.", desc: "Kasir memilih menu lewat kategori atau pencarian, menambah catatan, lalu menyimpan orderan tanpa berpindah layar.", points: ["Kategori menu, paket favorit, dan pencarian item", "Tambah add-on, ubah qty, dan simpan orderan", "Langsung bayar, lihat bill, atau print struk", "Promo aktif, join meja, dan split meja terintegrasi"] },
  { name: "Bayar cepat", hint: "Nominal cepat & uang pas", image: "/pos/bayar-cepat.jpg", title: "Bayar cepat tanpa hitung manual.", desc: "Uang diterima, kembalian dihitung otomatis. Kasir tinggal tekan bayar dan struk siap dicetak.", points: ["Tombol nominal cepat dan uang pas", "Cash, QRIS, dan kartu dalam satu transaksi", "Kembalian dan terbilang otomatis", "Print bill atau bayar tanpa struk"] },
  { name: "Split bill", hint: "Pisah nota satu meja", image: "/pos/split-bill.jpg", title: "Satu meja, dua nota.", desc: "Cocok untuk patungan. Item dipindah antar nota, diskon dan pajak dihitung terpisah per nota.", points: ["Pindah item antar nota dengan sekali klik", "Diskon, service, dan pajak per nota", "Grand total tiap nota langsung jelas", "Nota utama tetap mencatat sisa tagihan"] },
  { name: "Split meja", hint: "Pindah order ke meja lain", image: "/pos/split-meja.jpg", title: "Pindah order ke meja lain.", desc: "Tamu pindah tempat atau order dibagi ke meja lain tanpa menghitung ulang dari awal.", points: ["Pilih meja tujuan sebelum memindahkan", "Item, qty, dan nominal ikut berpindah", "Nota asal dan tujuan terlihat berdampingan", "Sisa tagihan tiap meja tetap akurat"] },
  { name: "Captain order", hint: "Antrian dapur per meja", image: "/pos/captain-order.jpg", title: "Dapur tahu apa yang harus dimasak.", desc: "Order dari kasir langsung masuk antrian dapur lengkap dengan catatan dan waktu input.", points: ["Antrian order per meja lengkap catatan", "Jam input dan kasir pencatat terlihat", "Tandai item selesai saat siap diantar", "Void item atau transaksi bila perlu"] },
  { name: "Riwayat & cetak ulang", hint: "History transaksi & struk", image: "/pos/riwayat-nota.jpg", title: "Riwayat rapi, struk bisa dicetak ulang.", desc: "Semua transaksi tersimpan per tanggal, lengkap dengan pratinjau struk sebelum dicetak ulang.", points: ["Filter tanggal dan lihat detail tiap nota", "Pratinjau struk sebelum dicetak", "Ganti metode pembayaran bila salah catat", "Pantau transaksi self order pelanggan"] },
] as const;
const faqs = [
  ["Apa itu Buka Nota?", "Buka Nota adalah sistem pencatatan usaha yang membantu pemilik bisnis menyimpan transaksi, nota, dan informasi penting dalam satu tempat. Catatan yang tertata memudahkan Anda menemukan kembali informasi dan memantau kegiatan usaha."],
  ["Apa saja yang bisa dilakukan dengan Buka Nota?", "Anda dapat mencatat transaksi, menyimpan nota dengan rapi, menemukan informasi usaha dengan mudah, dan melihat ringkasan kegiatan bisnis dalam satu sistem."],
  ["Apakah Buka Nota cocok untuk usaha saya?", "Buka Nota dirancang untuk membantu berbagai jenis usaha yang membutuhkan pencatatan transaksi dan nota yang lebih rapi, praktis, dan mudah dipantau."],
  ["Bagaimana cara mulai menggunakan Buka Nota?", "Gunakan tombol Coba Sekarang untuk mulai menggunakan Buka Nota dan temukan alur pencatatan yang sesuai dengan kebutuhan bisnis Anda."],
];
const products = [
  { icon: Storefront, image: "/industri/retail.jpg", name: "Retail & FnB", slug: "retail-fnb", desc: "Catat penjualan dan stok toko." },
  { icon: Truck, image: "/industri/distributor.jpg", name: "Logistik", slug: "logistik", desc: "Pantau persediaan dan pergerakan barang." },
  { icon: ChartLineUp, image: "/industri/jasa.jpg", name: "Akuntansi", slug: "akuntansi", desc: "Lihat catatan dan ringkasan keuangan." },
  { icon: UsersThree, image: "/industri/gym.jpg", name: "Absensi", slug: "absensi", desc: "Kelola kehadiran tim kerja." },
];
const marqueeLogos: { name: string; image: string; width: number; height: number; dark?: boolean }[] = [
  { name: "Smart Mom", image: "/logo/clients/smart-mom.png", width: 322, height: 215 },
  { name: "Diora", image: "/logo/clients/diora.png", width: 225, height: 217 },
  { name: "Rindu Sendja", image: "/logo/clients/rindu-sendja.png", width: 730, height: 455 },
  { name: "MC168 Foodcourt", image: "/logo/clients/mc168-foodcourt.png", width: 765, height: 618 },
  { name: "Noods Lab", image: "/logo/clients/noods-lab.png", width: 472, height: 472 },
  { name: "Muscle Lab Gym", image: "/logo/clients/muscle-lab-gym.png", width: 670, height: 310, dark: true },
  { name: "Grind Now", image: "/logo/clients/grind-now.png", width: 442, height: 442 },
  { name: "Kopak Jaya Seafood", image: "/logo/clients/kopak-jaya-seafood.png", width: 824, height: 830 },
  { name: "First Club", image: "/logo/clients/first-club-full.png", width: 680, height: 635, dark: true },
];
const stats = [
  { value: 1200, suffix: "+", label: "outlet aktif", detail: "Jangkauan usaha" },
  { value: 42, suffix: "", label: "kota", detail: "Cakupan nasional" },
  { value: 18500, suffix: "+", label: "transaksi diproses", detail: "Aktivitas harian" },
  { value: 2018, suffix: "", label: "tahun berdiri", detail: "Pengalaman industri" },
] as const;


function Logo({ footer = false, light = false }: { footer?: boolean; light?: boolean }) {
  return (
    <a className="brand" href="#top" aria-label="Buka Nota beranda">
      <Image className="brand-logo" src={footer || light ? "/logo/logo_teks_gelap.png" : "/logo/bukanota-logo.png"} alt="Buka Nota" width={footer || light ? 1748 : 1600} height={footer || light ? 192 : 356} priority />
    </a>
  );
}

function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [display, setDisplay] = useState(0);
  const elRef = useRef<HTMLSpanElement | null>(null);
  useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    let raf = 0;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      raf = requestAnimationFrame(() => setDisplay(value));
      return () => cancelAnimationFrame(raf);
    }
    const animate = () => {
      const start = performance.now();
      const duration = 1800;
      const tick = (now: number) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 4);
        setDisplay(Math.round(value * eased));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    if (!("IntersectionObserver" in window)) {
      raf = requestAnimationFrame(() => setDisplay(value));
      return () => cancelAnimationFrame(raf);
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) { animate(); observer.disconnect(); } });
    }, { threshold: 0.4 });
    observer.observe(el);
    return () => { observer.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return <span ref={elRef}>{display.toLocaleString("id-ID")}{suffix}</span>;
}

export function LandingPage({ year }: { year: number }) {
  const heroHeadline = "Bisnis rapi,\nusaha maju.";
  const [typedHeadline, setTypedHeadline] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  const [faq, setFaq] = useState(0);
  const [navScrolled, setNavScrolled] = useState(false);
  const [navBlur, setNavBlur] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const progressRef = useRef<HTMLSpanElement | null>(null);
  const overlayBlurRef = useRef(false);
  const closingRef = useRef<HTMLElement | null>(null);
  const [closingUnlocked, setClosingUnlocked] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);
  const [activePos, setActivePos] = useState(0);
  const [posAuto, setPosAuto] = useState(true);
  const [posHover, setPosHover] = useState(false);
  const [heroDevice, setHeroDevice] = useState(0);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatClosing, setChatClosing] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<{ from: "bot" | "user"; text: string }[]>([{ from: "bot", text: "Halo! Ada yang bisa kami bantu seputar Buka Nota?" }]);
  const active = features[activeFeature] ?? features[0];
  const heroDevices = [
    { key: "tv", label: "TV", image: "/buka-nota-dashboard-screenshot.png", alt: "Dashboard Buka Nota di layar TV" },
    { key: "pos", label: "POS", image: "/devices/pos.png", alt: "Buka Nota di perangkat POS" },
    { key: "tablet", label: "Tablet", image: "/devices/tablet.png", alt: "Dashboard Buka Nota di tablet" },
    { key: "phone", label: "HP", image: "/devices/hp.png", alt: "Buka Nota di ponsel" },
  ] as const;
  const closeChat = () => { setChatClosing(true); setTimeout(() => { setChatOpen(false); setChatClosing(false); }, 220); };
  const toggleChat = () => (chatOpen && !chatClosing ? closeChat() : (setChatOpen(true), setChatClosing(false)));

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setTypedHeadline(heroHeadline);
      return;
    }
    let character = 0;
    const timer = window.setInterval(() => {
      character += 1;
      setTypedHeadline(heroHeadline.slice(0, character));
      if (character >= heroHeadline.length) window.clearInterval(timer);
    }, 65);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setHeroDevice((s) => (s + 1) % heroDevices.length), 3200);
    return () => clearInterval(t);
  }, [heroDevices.length]);

  useEffect(() => {
    if (!posAuto || posHover) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActivePos((s) => (s + 1) % posFeatures.length), 6500);
    return () => clearInterval(t);
  }, [posAuto, posHover]);

  useEffect(() => {
    const section = closingRef.current;
    if (!section) return;
    let timer = 0;
    let lastTop = section.getBoundingClientRect().top;
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const top = entry.boundingClientRect.top;
      const scrollingDown = top < lastTop;
      lastTop = top;
      if (entry.isIntersecting) {
        if (!scrollingDown && top > window.innerHeight * 0.5) return;
        window.clearTimeout(timer);
        const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
        timer = window.setTimeout(() => setClosingUnlocked(true), reduce ? 0 : 1000);
      } else if (!scrollingDown) {
        window.clearTimeout(timer);
        setClosingUnlocked(false);
      }
    }, { threshold: 0.1, rootMargin: "0px 0px -10% 0px" });
    observer.observe(section);
    return () => { window.clearTimeout(timer); observer.disconnect(); };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const hero = document.querySelector<HTMLElement>(".hero");
      const title = document.querySelector<HTMLElement>(".hero-copy h1");
      const pastHero = hero ? hero.getBoundingClientRect().bottom <= 68 : window.scrollY > 40;
      const titleRect = title?.getBoundingClientRect();
      const nearTitle = titleRect ? titleRect.top <= 96 && titleRect.bottom > 68 : false;
      setNavScrolled(pastHero);
      if (nearTitle) overlayBlurRef.current = true;
      else if (titleRect && titleRect.top > 96) overlayBlurRef.current = false;
      if (pastHero) overlayBlurRef.current = false;
      setNavBlur(overlayBlurRef.current);
      const ids = ["produk", "industri", "pos", "solusi", "tentang", "footer"];
      const offset = window.innerHeight * 0.35;
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= offset) current = id;
      }
      setActiveSection(current);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>("main > section:not(.hero), main > footer"));
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("reveal", "is-visible"));
      return;
    }
    targets.forEach((el) => el.classList.add("reveal"));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); } });
    }, { threshold: 0.15, rootMargin: "0px 0px -60px 0px" });
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main id="top">
      <div className="announcement"><span>BUKA NOTA / SISTEM PENCATATAN USAHA</span><a href="#solusi">Kenali sistemnya <ArrowRight size={14} /></a></div>
      <header className={`site-nav${navScrolled ? " is-scrolled" : ""}${navBlur ? " is-blur" : ""}`}>
        <span className="nav-progress" ref={progressRef} aria-hidden="true" />
        <div className="container nav-inner">
          <Logo light={!navScrolled} />
          <nav className="nav-links" aria-label="Navigasi utama">
            <div className="nav-product">
              <button className={`nav-product-trigger ${productOpen ? "is-open" : ""} ${activeSection === "produk" ? "is-active" : ""}`} onClick={() => setProductOpen(!productOpen)} aria-expanded={productOpen}>Produk <CaretDown size={13} /></button>
              <div className={`mega-menu${productOpen ? " is-open" : ""}`}>
                {products.map(({ icon: Icon, name, desc }) => (
                  <a href="#produk" key={name} onClick={() => setProductOpen(false)}>
                    <span className="mega-icon"><Icon size={17} /></span>
                    <span><strong>{name}</strong><small>{desc}</small></span>
                  </a>
                ))}
                <a className="mega-all" href="#produk" onClick={() => setProductOpen(false)}>Lihat semua produk <ArrowRight size={15} /></a>
              </div>
            </div>
            <a href="#industri" className={activeSection === "industri" ? "is-active" : ""}>Solusi</a>
            <a href="#pos" className={activeSection === "pos" ? "is-active" : ""}>POS</a>
            <a href="#solusi" className={activeSection === "solusi" ? "is-active" : ""}>Fitur</a>
            <a href="#tentang" className={activeSection === "tentang" ? "is-active" : ""}>Tentang</a>
            <a href="#footer" className={activeSection === "footer" ? "is-active" : ""}>Hubungi Kami</a>
          </nav>
          <div className="nav-actions"><a className="btn btn--primary" href="https://bukanota.com/harga">Coba Sekarang</a></div>
          <button className="menu-btn" onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? "Tutup menu" : "Buka menu"} aria-expanded={mobileOpen} aria-controls="mobile-site-menu">{mobileOpen ? <X size={22} /> : <List size={22} />}</button>
        </div>
        <nav id="mobile-site-menu" className={`mobile-menu${mobileOpen ? " is-open" : ""}`} aria-label="Navigasi seluler" aria-hidden={!mobileOpen} inert={!mobileOpen}>
            <a href="#produk" className={activeSection === "produk" ? "is-active" : ""} onClick={() => setMobileOpen(false)}>Produk</a>
            <a href="#industri" className={activeSection === "industri" ? "is-active" : ""} onClick={() => setMobileOpen(false)}>Solusi</a>
            <a href="#pos" className={activeSection === "pos" ? "is-active" : ""} onClick={() => setMobileOpen(false)}>POS</a>
            <a href="#solusi" className={activeSection === "solusi" ? "is-active" : ""} onClick={() => setMobileOpen(false)}>Fitur</a>
            <a href="#tentang" className={activeSection === "tentang" ? "is-active" : ""} onClick={() => setMobileOpen(false)}>Tentang</a>
            <a href="#footer" className={activeSection === "footer" ? "is-active" : ""} onClick={() => setMobileOpen(false)}>Hubungi Kami</a>
            <a className="btn btn--primary" href="https://bukanota.com/harga" onClick={() => setMobileOpen(false)}>Coba Sekarang</a>
        </nav>
      </header>

      <section className="hero">
        <div className="container hero-layout">
          <div className="hero-copy">
            <p className="eyebrow">Sistem pencatatan nota usaha</p>
            <h1 className="hero-typed-title" aria-label={heroHeadline.replace("\n", " ")}>
              <span aria-hidden="true">{typedHeadline}<span className={`typing-cursor${typedHeadline.length === heroHeadline.length ? " is-done" : ""}`} /></span>
            </h1>
            <p className="hero-lede">Mulai kelola operasional dengan lebih terstruktur.</p>
            <div className="hero-actions">
              <a className="text-link" href="#produk">Kenali Produk <ArrowRight size={16} /></a>
            </div>
            <div className="hero-note"><span className="status-dot" /> Dibuat untuk bisnis Indonesia</div>
          </div>
          <div className="hero-visual">
            <div className="hero-device-carousel" aria-label="Buka Nota di berbagai perangkat">
              {heroDevices.map((device, i) => (
                <div className={`hero-device-slide${i === heroDevice ? " is-active" : ""}`} key={device.key}>
                  {device.key === "pos" ? (
                    <div className="hero-device-raw hero-device-raw--pos">
                      <Image src={device.image} alt={device.alt} fill sizes="(max-width: 900px) 90vw, 50vw" />
                    </div>
                  ) : (
                    <div className={`hero-device hero-device--${device.key}`}>
                      <div className="hero-device-screen">
                        <Image src={device.image} alt={device.alt} fill priority={device.key === "tv"} sizes="(max-width: 900px) 90vw, 50vw" />
                      </div>
                    </div>
                  )}
                </div>
              ))}
              <div className="hero-device-dots">
                {heroDevices.map((device, i) => (
                  <button key={device.key} type="button" className={i === heroDevice ? "is-active" : ""} onClick={() => setHeroDevice(i)} aria-label={`Tampilkan ${device.label}`} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="trust" aria-label="Mitra Buka Nota">
        <div className="container">
          <div className="logo-marquee">
            <div className="logo-marquee-track">
              {[...marqueeLogos, ...marqueeLogos].map(({ name, image: logo, width, height, dark }, index) => (
                <span key={`${name}-${index}`} aria-hidden={index >= marqueeLogos.length}><Image className={`marquee-logo${dark ? " marquee-logo--dark" : ""}`} src={logo} alt={name} width={width} height={height} /></span>
              ))}
            </div>
          </div>
          <div className="credibility">
            {stats.map(({ value, suffix, label, detail }) => (
              <div className="stat-card" key={label}>
                <span className="stat-detail">{detail}</span>
                <strong><CountUp value={value} suffix={suffix} /></strong>
                <span className="stat-label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="product-cards section" id="produk">
        <div className="container">
          <div className="section-topline">
            <div>
              <h2>Satu sistem untuk<br /><span>kebutuhan bisnis sehari-hari.</span></h2>
            </div>
            <p>Catat transaksi, simpan nota, pantau keuangan, dan kelola tim dalam satu alur yang praktis untuk berbagai jenis usaha.</p>
          </div>
          <div className="industry-grid industry-grid--light" id="industri">
            {industries.map(([, title, desc, img, productSlug]) => (
              <a className="industry-item" href={`/produk/${productSlug}`} key={title}>
                <div className="industry-image"><Image src={img} alt={title} fill sizes="(max-width: 700px) 100vw, 33vw" /></div>
                <div className="industry-caption"><div><h3>{title}</h3><p>{desc}</p></div></div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section pos-section" id="pos">
        <div className="container">
          <div className="section-topline">
            <div>
              <div className="section-index">03 / POS RESTORAN</div>
              <p className="pos-eyebrow">Fitur utama</p>
              <h2>Kasir restoran<br /><span>siap saat jam sibuk.</span></h2>
            </div>
            <p>Dari buka meja, kirim order ke dapur, sampai bayar dan cetak struk — alur kasir Buka Nota mengikuti cara kerja restoran yang sebenarnya.</p>
          </div>
          <div className="pos-carousel" onMouseEnter={() => setPosHover(true)} onMouseLeave={() => setPosHover(false)} onFocusCapture={() => setPosAuto(false)}>
            <div className="pos-viewport">
              <div className="pos-track" style={{ transform: `translateX(-${activePos * 100}%)` }}>
                {posFeatures.map((feature, i) => (
                  <div className={`pos-slide${feature.name === "Peta meja" ? " pos-slide--map" : ""}`} key={feature.name} aria-hidden={i !== activePos}>
                    <div className="pos-terminal" aria-label={`Tampilan ${feature.name} pada terminal POS`}>
                      <div className="pos-terminal-screen">
                        <div className="pos-shot">
                          <Image src={feature.image} alt={`Fitur ${feature.name} Buka Nota`} fill sizes="(max-width: 900px) 100vw, 55vw" />
                        </div>
                      </div>
                      <span className="pos-terminal-neck" aria-hidden="true" />
                      <span className="pos-terminal-base" aria-hidden="true" />
                    </div>
                    <div className="pos-copy">
                      <span className="pos-slide-label" title={feature.hint}>{feature.name}</span>
                      <h3>{feature.title}</h3>
                      <p>{feature.desc}</p>
                      <ul>
                        {feature.points.map((point) => (
                          <li key={point}><span className="pos-point-mark" aria-hidden />{point}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="pos-controls">
              <div className="pos-progress" aria-label="Slide fitur POS">
                {posFeatures.map((feature, i) => (
                  <button type="button" key={feature.name} className={i === activePos ? "is-active" : ""} aria-label={`Slide ${i + 1}: ${feature.name}`} title={feature.name} onClick={() => { setActivePos(i); setPosAuto(false); }} />
                ))}
              </div>
              <div className="pos-controls-right">
                <span className="pos-count" aria-hidden="true">{String(activePos + 1).padStart(2, "0")} / {String(posFeatures.length).padStart(2, "0")}</span>
                <button type="button" className="pos-arrow" aria-label="Fitur sebelumnya" onClick={() => { setActivePos((s) => (s - 1 + posFeatures.length) % posFeatures.length); setPosAuto(false); }}><CaretLeft size={16} weight="bold" /></button>
                <button type="button" className="pos-arrow" aria-label="Fitur berikutnya" onClick={() => { setActivePos((s) => (s + 1) % posFeatures.length); setPosAuto(false); }}><CaretRight size={16} weight="bold" /></button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section feature-section feature-section--blue" id="solusi">
        <div className="container">
          <div className="feature-heading">
            <h2>Semua alat penting,<br /><span>di satu tempat.</span></h2>
            <p>Catat transaksi, simpan nota, dan pantau usaha dalam satu alur yang mudah diikuti.</p>
          </div>
          <div className="feature-layout">
            <div className="feature-tabs-wrap">
              <div className="feature-tabs" role="tablist" aria-label="Fitur Buka Nota">
                {features.map((feature, i) => (
                  <button type="button" role="tab" aria-selected={activeFeature === i} className={activeFeature === i ? "is-active" : ""} onClick={() => setActiveFeature(i)} key={feature.name}>
                    <span className="feature-tab-num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="feature-tab-name">{feature.name}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="feature-info-panel" key={activeFeature}>
              <div className="feature-copy">
                <h3>{active.title}</h3>
                <p>{active.desc}</p>
                <ul>
                  {active.points.map((point) => (
                    <li key={point}><span className="feature-check"><Check size={16} weight="bold" /></span><span>{point}</span></li>
                  ))}
                </ul>
              </div>
              <div className="feature-info-image">
                <div className="feature-image-frame">
                  <Image src={active.image} alt={`${active.name} Buka Nota`} fill sizes="(max-width: 700px) 100vw, 40vw" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft" id="tentang">
        <div className="container about-layout">
          <div>
            <div className="section-index">04 / MENGENAL BUKA NOTA</div>
            <h2>Apa itu Buka Nota?</h2>
            <p>Buka Nota adalah sistem pencatatan usaha yang membantu pemilik bisnis menyimpan transaksi, nota, dan informasi penting dalam satu tempat. Catatan yang tertata memudahkan Anda menemukan kembali informasi dan memantau kegiatan usaha.</p>
          </div>
          <div className="steps">
            <div><strong>01</strong><h3>Catat transaksi.</h3><p>Simpan catatan penjualan dan pembelian agar aktivitas usaha mudah ditelusuri.</p></div>
            <div><strong>02</strong><h3>Simpan nota dengan rapi.</h3><p>Kelompokkan dokumen dan informasi transaksi dalam satu sistem yang mudah ditemukan.</p></div>
            <div><strong>03</strong><h3>Pantau usaha.</h3><p>Gunakan ringkasan untuk melihat perkembangan kegiatan usaha sehari-hari.</p></div>
          </div>
        </div>
      </section>

      <section className="section faq-section" id="faq">
        <div className="container faq-layout">
          <div>
            <div className="section-index">05 / PERTANYAAN</div>
            <h2>Masih ingin<br />memastikan?</h2>
            <p>Kami siap membantu Anda melihat bagaimana Buka Nota cocok untuk kebutuhan pencatatan usaha Anda.</p>
            <a className="text-link" href="https://bukanota.com/contact">Hubungi tim kami <ArrowRight size={16} /></a>
          </div>
          <div className="faq-question-decor" aria-hidden="true"><span>?</span><span>?</span><span>?</span></div>
          <div className="faq-list">
            {faqs.map(([question, answer], index) => (
              <div className={`faq-item ${faq === index ? "is-open" : ""}`} key={question}>
                <button onClick={() => setFaq(faq === index ? -1 : index)} aria-expanded={faq === index}><span>{question}</span><span>{faq === index ? "−" : "+"}</span></button>
                <div className="faq-answer"><p>{answer}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="testimonial section" aria-label="Testimoni pelanggan">
        <div className="container">
          <div className="testimonial-head">
            <p className="section-index">06 / DIPERCAYA</p>
            <h2>Hasil yang terasa di operasional.</h2>
          </div>
          <div className="testimonial-grid">
            {[
              { quote: "Performa outlet lebih mudah dipantau tanpa menunggu rekap manual.", name: "XYZ", role: "Pemilik usaha · 27 outlet", metric: "+32%", detail: "transaksi 6 bulan", video: "/testimonial-vilo.mp4" },
              { quote: "Tim kasir jadi lebih cepat karena alur transaksi lebih rapi.", name: "Rina", role: "Manajer operasional · F&B", metric: "2x", detail: "lebih cepat rekap", video: "/testimonial-vilo.mp4" },
              { quote: "Laporan harian langsung siap, jadi keputusan bisa diambil lebih cepat.", name: "Budi", role: "Owner retail", metric: "Harian", detail: "laporan otomatis", video: "/testimonial-vilo.mp4" },
            ].map((item) => (
              <article className="testimonial-item" key={item.name}>
                <div className="testimonial-item-video">
                  <video src={item.video} controls playsInline preload="metadata" />
                </div>
                <p className="testimonial-item-metric"><b>{item.metric}</b><span>{item.detail}</span></p>
                <blockquote>{item.quote}</blockquote>
                <p className="testimonial-item-author"><strong>{item.name}</strong><span>{item.role}</span></p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="closing section" ref={closingRef}>
        <div className="container closing-inner">
          <div className="closing-visual">
            <div className={`closing-phone${closingUnlocked ? " is-unlocked" : ""}`}>
              <div className="closing-phone-screen">
                <Image src="/devices/hp1.png" alt="Dashboard Buka Nota di ponsel" fill sizes="(max-width: 900px) 70vw, 190px" style={{ objectFit: "contain" }} />
              </div>
              <div className="closing-phone-lock" aria-hidden={closingUnlocked}>
                <Image src="/logo/bukanota-logo.png" alt="Buka Nota" width={1600} height={357} className="closing-phone-logo" />
                <LockKey size={18} weight="light" />
                <strong>09:41</strong>
                <small>Ketuk untuk membuka</small>
              </div>
            </div>
          </div>
          <div className="closing-content">
            <div className="closing-copy">
              <p className="section-index">SIAP MEMULAI</p>
              <h2>Semua tercatat,<br /><em>bisnis lebih ringan.</em></h2>
            </div>
            <div className="closing-action">
              <p>Mulai kelola operasional dengan lebih terstruktur.</p>
              <div className="closing-buttons">
                <a className="btn btn--primary" href="https://bukanota.com/harga">Coba Sekarang <ArrowRight size={17} /></a>
                <a className="btn btn--secondary" href="https://bukanota.com/contact">Jadwalkan Demo <ArrowRight size={16} /></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer" id="footer">
        <div className="container footer-top">
          <div className="footer-brand">
            <Logo footer />
            <p>ERP untuk operasional, persediaan, keuangan, dan pengelolaan perusahaan.</p>
            <span className="footer-company">PT Meta Digital Informasi<br />Jl. Jend. Sudirman No. 21, Jakarta</span>
            <span className="footer-contact"><b>Sales</b>: WhatsApp sales<br /><b>Support</b>: WhatsApp support</span>
            <div className="store-badges">
              <a href="#top" aria-label="Google Play"><Image src="/googleplay.svg" alt="Dapatkan di Google Play" width={180} height={54} /></a>
              <a href="#top" aria-label="App Store"><Image src="/appstore.svg" alt="Unduh di App Store" width={180} height={54} /></a>
            </div>
            <div className="footer-social">
              <p className="footer-social-label">Terhubung dengan kami</p>
              <div className="footer-social-links">
                <a href="#footer" aria-label="Instagram"><InstagramLogo size={18} /></a>
                <a href="#footer" aria-label="Facebook"><FacebookLogo size={18} /></a>
                <a href="#footer" aria-label="YouTube"><YoutubeLogo size={18} /></a>
                <a href="#footer" aria-label="WhatsApp"><WhatsappLogo size={18} /></a>
              </div>
            </div>
          </div>
          <nav className="footer-column" aria-label="Produk">
            <h3>Produk</h3>
            <a href="#produk">Retail &amp; FnB</a><a href="#produk">Logistik</a><a href="#solusi">Akuntansi</a><a href="#produk">Absensi</a><a href="#produk">Semua Produk</a>
          </nav>
          <nav className="footer-column" aria-label="Solusi bisnis">
            <h3>Solusi bisnis</h3>
            <a href="#industri">Restoran</a><a href="#industri">Retail</a><a href="#industri">Kedai Kopi</a><a href="#industri">Katering</a><a href="#industri">Bisnis Proyek</a>
          </nav>
          <nav className="footer-column" aria-label="Perusahaan dan bantuan">
            <h3>Perusahaan &amp; bantuan</h3>
            <a href="#tentang">Tentang BukaNota</a><a href="https://bukanota.com/contact">Hubungi Kami</a><a href="#faq">FAQ</a><a href="https://bukanota.com/harga">Harga &amp; Paket</a><a href="https://bukanota.com/privacy">Kebijakan Privasi</a>
          </nav>
        </div>
        <div className="container footer-bottom">
          <div>
            <p>© {year} Buka Nota. Semua hak dilindungi.</p>
            <p>BukaNota adalah produk dari PT Meta Digital Informasi.</p>
          </div>
          <nav className="footer-bottom-links" aria-label="Legal">
            <a href="https://bukanota.com/syarat-ketentuan">Syarat &amp; ketentuan</a>
            <a href="https://bukanota.com/privacy">Kebijakan Privasi</a>
            <a href="https://bukanota.com/">bukanota.com</a>
          </nav>
        </div>
      </footer>
      <div className={`chat-widget${chatOpen ? " is-open" : ""}`}>
        {chatOpen && (
          <div className={`chat-card${chatClosing ? " is-closing" : ""}`} role="dialog" aria-label="Chat Buka Nota">
            <div className="chat-card-head">
              <div><strong>Buka Nota</strong><span>Biasanya membalas cepat</span></div>
              <button type="button" className="chat-close" onClick={closeChat} aria-label="Tutup chat"><X size={16} /></button>
            </div>
            <div className="chat-messages">
              {chatMessages.map((msg, i) => <div key={i} className={`chat-msg chat-msg--${msg.from}`}>{msg.text}</div>)}
            </div>
            <form className="chat-form" onSubmit={(e) => {
              e.preventDefault();
              const text = chatInput.trim();
              if (!text) return;
              setChatMessages((m) => [...m, { from: "user" as const, text }, { from: "bot" as const, text: "Terima kasih! Tim kami akan segera membantu Anda." }]);
              setChatInput("");
            }}>
              <input value={chatInput} onChange={(e) => setChatInput(e.target.value)} placeholder="Tulis pesan..." aria-label="Tulis pesan" />
              <button type="submit" aria-label="Kirim"><PaperPlaneTilt size={16} weight="fill" /></button>
            </form>
          </div>
        )}
        <button type="button" className="chat-float" onClick={toggleChat} aria-label={chatOpen ? "Tutup chat" : "Buka chat"}>
          {chatOpen && !chatClosing ? <X size={22} /> : <ChatCircleDots size={24} weight="fill" />}
        </button>
      </div>
    </main>
  );
}
