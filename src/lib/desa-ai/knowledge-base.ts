/**
 * Knowledge Base Resmi Desa Kadugenep, Kecamatan Petir, Kabupaten Serang, Banten
 * Terverifikasi untuk Sistem Pelayanan Publik Cerdas "DESA AI"
 * Digunakan sebagai sumber rujukan terpercaya (Zero-Hallucination Grounding)
 */

export interface CivicKnowledgeDocument {
  id: string;
  category: "administrasi" | "bansos" | "profil" | "darurat" | "agenda";
  title: string;
  legalSource: string;
  legalNumber: string;
  lastUpdated: string;
  keywords: string[];
  summary: string;
  requirements?: string[];
  processTime?: string;
  cost: string;
  legalExcerpt: string;
  responsibleOfficer: {
    role: string;
    contact: string;
    officeHours: string;
  };
}

export const CIVIC_KNOWLEDGE_BASE: CivicKnowledgeDocument[] = [
  {
    id: "sku-tas-konveksi",
    category: "administrasi",
    title: "Surat Keterangan Usaha (SKU) & Sentra Pengrajin Tas",
    legalSource: "SOP Pelayanan Administrasi Terpadu Desa Kadugenep & Perbup Serang No. 18/2021",
    legalNumber: "SOP-KDGN/ADM-001/2025",
    lastUpdated: "Januari 2026",
    keywords: [
      "sku",
      "surat usaha",
      "keterangan usaha",
      "buat sku",
      "bikin sku",
      "izin usaha",
      "pengrajin tas",
      "usaha tas",
      "konveksi",
      "mesin jahit",
      "umkm",
      "bank",
      "modal",
      "kur",
    ],
    summary:
      "Surat resmi dari Kepala Desa Kadugenep yang menerangkan bahwa warga memiliki dan menjalankan usaha aktif di wilayah Desa Kadugenep (khususnya UMKM konveksi tas, perbengkelan, warung, dan industri rumah tangga).",
    requirements: [
      "Pengantar RT/RW setempat bermaterai/tanda tangan basah.",
      "Fotokopi KTP Pemohon (wajib berdomisili atau lokasi usaha di Kadugenep).",
      "Fotokopi Kartu Keluarga (KK).",
      "Foto tempat/kegiatan usaha (misal workshop tas / mesin jahit / toko).",
      "Melampirkan estimasi omset bulanan & jenis produk untuk database UMKM desa.",
    ],
    processTime: "15 - 30 Menit (Langsung Jadi jika berkas lengkap dan Kades/Sekdes di tempat)",
    cost: "GRATIS (Rp 0 / Bebas Pungli)",
    legalExcerpt:
      "Pasal 4 Ayat (1): Setiap pelaku usaha mikro dan kecil di Desa Kadugenep berhak memperoleh Surat Keterangan Usaha tanpa dipungut biaya retribusi dalam rangka fasilitasi legalitas dan akses permodalan perbankan.",
    responsibleOfficer: {
      role: "Kasi Pelayanan & Kasi Pemerintahan",
      contact: "6285210928811",
      officeHours: "Senin - Jumat: 08.00 - 15.30 WIB",
    },
  },
  {
    id: "sktm-beasiswa-kesehatan",
    category: "administrasi",
    title: "Surat Keterangan Tidak Mampu (SKTM)",
    legalSource: "Pedoman Kependudukan dan Verifikasi Data Kemiskinan Terpadu Kab. Serang",
    legalNumber: "SOP-KDGN/ADM-002/2025",
    lastUpdated: "Februari 2026",
    keywords: [
      "sktm",
      "tidak mampu",
      "surat miskin",
      "beasiswa",
      "kip",
      "bpjs pbi",
      "rumah sakit",
      "keringanan biaya",
      "sekolah",
      "kuliah",
    ],
    summary:
      "Surat yang menerangkan kondisi sosial ekonomi keluarga kurang mampu untuk keperluan keringanan biaya rumah sakit, pengajuan beasiswa, KIP Kuliah, atau pendaftaran program bantuan sosial.",
    requirements: [
      "Surat Pengantar RT dan RW sesuai domisili.",
      "Fotokopi Kartu Tanda Penduduk (KTP) orang tua/pemohon.",
      "Fotokopi Kartu Keluarga (KK) yang masih berlaku.",
      "Foto kondisi rumah tampak depan dan ruang tamu.",
      "Surat pernyataan penghasilan keluarga / slip gaji non-formal.",
      "Tercatat atau bersedia diverifikasi silang dengan DTKS (Data Terpadu Kesejahteraan Sosial).",
    ],
    processTime: "30 Menit - 1 Hari Kerja (Termasuk verifikasi data DTKS)",
    cost: "GRATIS (Rp 0)",
    legalExcerpt:
      "Pemberian SKTM wajib didasarkan pada verifikasi faktual lapangan oleh Kepala Dusun / RT setempat dan dicek silang dengan sistem DTKS Kemensos guna menjamin akurasi data kemiskinan yang bertanggung jawab.",
    responsibleOfficer: {
      role: "Kaur Kesejahteraan (Kesra) & Kasi Pelayanan",
      contact: "6285210928811",
      officeHours: "Senin - Jumat: 08.00 - 15.30 WIB",
    },
  },
  {
    id: "sk-domisili-warga",
    category: "administrasi",
    title: "Surat Keterangan Domisili Warga & Pendatang",
    legalSource: "SOP Administrasi Kependudukan Desa Kadugenep",
    legalNumber: "SOP-KDGN/ADM-003/2025",
    lastUpdated: "Januari 2026",
    keywords: [
      "domisili",
      "surat domisili",
      "pindah",
      "tinggal",
      "kost",
      "kontrak",
      "pendatang",
      "ktp luar",
      "surat tinggal",
    ],
    summary:
      "Keterangan resmi yang membuktikan bahwa pemohon bertempat tinggal nyata di suatu RT/RW dalam lingkup Desa Kadugenep, baik bagi warga asli maupun pendatang yang belum mengganti KTP.",
    requirements: [
      "Surat Pengantar RT dan RW tempat tinggal sekarang.",
      "Fotokopi KTP daerah asal.",
      "Fotokopi Kartu Keluarga (KK).",
      "Surat persetujuan dari pemilik rumah/kontrakan (bagi pendatang yang mengontrak).",
      "Pasfoto 3x4 (1 lembar).",
    ],
    processTime: "15 Menit",
    cost: "GRATIS (Rp 0)",
    legalExcerpt:
      "Surat Domisili berlaku selama 6 (enam) bulan sejak diterbitkan dan dapat diperpanjang, serta tidak menggantikan fungsi KTP Elektronik nasional.",
    responsibleOfficer: {
      role: "Kasi Pemerintahan",
      contact: "6285210928811",
      officeHours: "Senin - Jumat: 08.00 - 15.30 WIB",
    },
  },
  {
    id: "pengantar-skck",
    category: "administrasi",
    title: "Surat Pengantar SKCK (Catatan Kepolisian)",
    legalSource: "Pedoman Kerjasama Kamtibmas Polsek Petir & Desa Kadugenep",
    legalNumber: "SOP-KDGN/ADM-004/2025",
    lastUpdated: "Januari 2026",
    keywords: [
      "skck",
      "pengantar skck",
      "polsek petir",
      "polres serang",
      "lamar kerja",
      "bikin skck",
      "kelakuan baik",
      "syarat skck",
    ],
    summary:
      "Surat pengantar dari desa untuk dibawa ke Polsek Petir atau Polres Serang guna penerbitan Surat Keterangan Catatan Kepolisian (SKCK).",
    requirements: [
      "Surat Pengantar RT dan RW setempat.",
      "Fotokopi KTP dan KK pemohon.",
      "Fotokopi Akta Kelahiran atau Ijazah terakhir.",
      "Pasfoto ukuran 4x6 latar belakang merah (2 lembar).",
    ],
    processTime: "10 - 15 Menit",
    cost: "GRATIS di Kantor Desa (Biaya PNBP SKCK Rp 30.000 dibayarkan resmi di loket Polsek/Polres)",
    legalExcerpt:
      "Kantor Desa Kadugenep hanya menerbitkan Surat Pengantar Kelakuan Baik. Pembuatan blanko SKCK resmi diproses di Polsek Petir dengan membawa surat pengantar ini.",
    responsibleOfficer: {
      role: "Kasi Pemerintahan & Bhabinkamtibmas Kadugenep",
      contact: "6285210928811",
      officeHours: "Senin - Jumat: 08.00 - 15.30 WIB",
    },
  },
  {
    id: "blt-bansos-kriteria",
    category: "bansos",
    title: "Kriteria & Alur Bantuan Langsung Tunai (BLT Dana Desa & Bansos)",
    legalSource: "Peraturan Menteri Desa PDTT & Hasil Musyawarah Desa Khusus (Musdesus) Kadugenep",
    legalNumber: "PERDES-KDGN/BANSOS-03/2025",
    lastUpdated: "Maret 2026",
    keywords: [
      "blt",
      "bansos",
      "bantuan",
      "uang bansos",
      "blt dana desa",
      "pkh",
      "bpnt",
      "daftar bansos",
      "syarat blt",
      "penerima bansos",
      "musdes",
      "musdesus",
    ],
    summary:
      "Ketentuan alokasi dan verifikasi penerima Bantuan Langsung Tunai (BLT) Dana Desa dan integrasi bantuan sosial pemerintah bagi warga pra-sejahtera di Desa Kadugenep.",
    requirements: [
      "Warga ber-KTP dan KK Desa Kadugenep yang terdaftar dalam desil kemiskinan ekstrem.",
      "Kehilangan mata pencaharian atau tidak memiliki pendapatan tetap.",
      "Terdapat anggota keluarga yang rentan sakit menahun / kronis / disabilitas berat.",
      "Keluarga dengan lansia tunggal tanpa tanggungan produktif.",
      "TIDAK sedang menerima bantuan ganda dari PKH, BPNT, atau program bantuan sosial APBN aktif lainnya.",
      "Penetapan wajib disahkan melalui Berita Acara Musyawarah Desa Khusus (Musdesus) bersama BPD dan Tokoh Masyarakat.",
    ],
    processTime: "Disalurkan per Triwulan (Jadwal diumumkan via Website & Papan Informasi Desa)",
    cost: "GRATIS - Diterima 100% Utuh Tanpa Potongan Apapun",
    legalExcerpt:
      "Pasal 7: Penetapan Keluarga Penerima Manfaat (KPM) BLT Dana Desa bersifat transparan, bebas intervensi kekeluargaan (anti-nepotisme), dan dipertanggungjawabkan secara terbuka dalam papan transparansi APBDes desa.",
    responsibleOfficer: {
      role: "Kaur Kesejahteraan & Tim Pendamping Desa",
      contact: "6285210928811",
      officeHours: "Senin - Jumat: 08.00 - 15.30 WIB",
    },
  },
  {
    id: "profil-desa-kadugenep",
    category: "profil",
    title: "Profil Wilayah, Jam Pelayanan, & Sentra Seribu Mesin",
    legalSource: "Profil Resmi Pemerintahan Desa Kadugenep 2025-2026",
    legalNumber: "BPS-KDGN/STAT-2026",
    lastUpdated: "Februari 2026",
    keywords: [
      "profil",
      "alamat",
      "kantor desa",
      "jam buka",
      "jam kerja",
      "lokasi",
      "kecamatan",
      "petir",
      "serang",
      "banten",
      "kades",
      "kepala desa",
      "seribu mesin",
      "sejarah",
      "sentra tas",
    ],
    summary:
      "Desa Kadugenep adalah salah satu desa di Kecamatan Petir, Kabupaten Serang, Banten, yang masyhur dengan julukan 'Desa Kecil Seribu Mesin' berkat keberadaan ratusan unit konveksi dan pengrajin tas mandiri.",
    requirements: [
      "Alamat Kantor: Jl. Raya Petir - Baros KM. 02, Kadugenep, Kec. Petir, Kab. Serang, Banten (Kode Pos 42172).",
      "Jam Layanan Kantor: Senin s.d. Jumat pukul 08.00 - 15.30 WIB (Istirahat 12.00 - 13.00 WIB, Jumat 11.30 - 13.00 WIB).",
      "Pelayanan Darurat & Ambulans: Siaga 24 Jam.",
    ],
    processTime: "Buka Setiap Hari Kerja",
    cost: "Gratis",
    legalExcerpt:
      "Pemerintah Desa Kadugenep berkomitmen mewujudkan tata kelola desa yang akuntabel, religius, berdaya saing ekonomi berbasis industri kreatif tas lokal, dan terdepan dalam digitalisasi civic tech.",
    responsibleOfficer: {
      role: "Sekretariat Kantor Desa Kadugenep",
      contact: "6285210928811",
      officeHours: "Senin - Jumat: 08.00 - 15.30 WIB",
    },
  },
  {
    id: "layanan-darurat-ambulans",
    category: "darurat",
    title: "Layanan Siaga Darurat, Ambulans Desa, & Keamanan",
    legalSource: "Protokol Siaga Bencana dan Kesehatan Desa Kadugenep",
    legalNumber: "SOP-KDGN/EMERGENCY-2025",
    lastUpdated: "Januari 2026",
    keywords: [
      "darurat",
      "ambulans",
      "ambulan",
      "sakit",
      "posko siaga",
      "bencana",
      "banjir",
      "keamanan",
      "bhabinkamtibmas",
      "babinsa",
      "puskesmas",
      "telepon penting",
    ],
    summary:
      "Fasilitas tanggap darurat warga Kadugenep untuk keperluan rujukan medis mendesak, musibah bencana alam, dan gangguan ketertiban lingkungan.",
    requirements: [
      "Ambulans Desa Siaga 24 Jam (Gratis bahan bakar & sopir untuk warga tidak mampu dan rujukan darurat RSUD).",
      "Hubungi Call Center Posko Siaga Desa atau Kepala Dusun terdekat.",
      "Koordinasi medis terdekat: Puskesmas Rawat Inap Petir.",
    ],
    processTime: "Respon Cepat 24 Jam",
    cost: "GRATIS",
    legalExcerpt:
      "Setiap warga Desa Kadugenep berhak memperoleh layanan transportasi medis ambulans desa secara cuma-cuma dalam kondisi darurat ke fasilitas kesehatan rujukan.",
    responsibleOfficer: {
      role: "Koordinator Tim Siaga Desa & Driver Ambulans",
      contact: "6285210928811",
      officeHours: "Siaga 24 Jam Nonstop",
    },
  },
];
