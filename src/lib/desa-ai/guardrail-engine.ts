import { CIVIC_KNOWLEDGE_BASE, type CivicKnowledgeDocument } from "./knowledge-base";

export interface CitationItem {
  id: string;
  title: string;
  legalSource: string;
  legalNumber: string;
  excerpt: string;
  cost: string;
  processTime?: string;
  responsibleOfficer: {
    role: string;
    contact: string;
    officeHours: string;
  };
}

export interface CivicQueryResponse {
  query: string;
  reply: string;
  intent: "inquiry" | "administrative_service" | "bansos" | "emergency" | "out_of_domain";
  confidenceScore: number; // 0.0 - 1.0
  trustVerdict: "VERIFIED_GROUNDED" | "PARTIALLY_GROUNDED" | "ABSTAINED_OUT_OF_SCOPE";
  isAbstaining: boolean;
  citations: CitationItem[];
  suggestedPrompts?: string[];
  humanEscalation?: {
    role: string;
    whatsappNumber: string;
    prefilledText: string;
  };
}

// Stopwords and normalization helpers
const INDONESIAN_STOPWORDS = new Set([
  "yang", "di", "dan", "ke", "dari", "ini", "itu", "untuk", "pada", "adalah", "sebagai",
  "dengan", "atau", "saya", "kamu", "dia", "mereka", "kita", "bisa", "apakah", "bagaimana",
  "tolong", "mohon", "mau", "tanya", "tau", "dong", "min", "halo", "hai", "assalamualaikum",
  "selamat", "pagi", "siang", "sore", "malam"
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 1 && !INDONESIAN_STOPWORDS.has(word));
}

// Out of domain detection patterns
const OUT_OF_DOMAIN_PATTERNS = [
  /crypto|bitcoin|ethereum|trading|saham|forex/i,
  /resep|masak|bumbu|kue/i,
  /game|gaming|cheat|fifa|mobile legend|valorant/i,
  /coding|python|javascript|react|html|css|nextjs/i,
  /presiden|partai|dpr|pilpres|politik nasional/i,
  /pacar|jodoh|ramalan|zodiak|horoskop/i,
];

export function processCivicQuery(rawQuery: string): CivicQueryResponse {
  const query = rawQuery.trim();
  const tokens = tokenize(query);

  // 1. Guardrail Input: Out of Domain Check
  const isOutOfDomain = OUT_OF_DOMAIN_PATTERNS.some((pattern) => pattern.test(query));
  if (isOutOfDomain) {
    return {
      query,
      reply:
        "Mohon maaf, DESA AI beroperasi di bawah batasan kepatuhan (Trustworthy AI Guardrail) khusus untuk pelayanan publik, regulasi, dan informasi resmi Desa Kadugenep, Banten. Sistem kami tidak melayani topik di luar urusan pemerintahan dan kebutuhan warga desa.",
      intent: "out_of_domain",
      confidenceScore: 0.1,
      trustVerdict: "ABSTAINED_OUT_OF_SCOPE",
      isAbstaining: true,
      citations: [],
      suggestedPrompts: [
        "Syarat pembuatan Surat Keterangan Usaha (SKU)",
        "Jadwal buka kantor Desa Kadugenep",
        "Kriteria penerima BLT Dana Desa",
      ],
      humanEscalation: {
        role: "Kantor Pelayanan Desa Kadugenep",
        whatsappNumber: "6285210928811",
        prefilledText: `Halo Admin Desa Kadugenep, saya ingin menanyakan hal spesifik: ${query}`,
      },
    };
  }

  // 2. Retrieval Scoring
  const scoredDocuments = CIVIC_KNOWLEDGE_BASE.map((doc) => {
    let score = 0;

    // Check direct keyword match
    doc.keywords.forEach((kw) => {
      if (query.toLowerCase().includes(kw)) {
        score += 3.5;
      }
    });

    // Check title match
    const titleTokens = tokenize(doc.title);
    tokens.forEach((token) => {
      if (titleTokens.includes(token)) {
        score += 2.0;
      }
    });

    // Check category match
    if (tokens.includes(doc.category)) {
      score += 1.5;
    }

    return {
      doc,
      score,
    };
  });

  // Sort by score descending
  scoredDocuments.sort((a, b) => b.score - a.score);
  const bestMatch = scoredDocuments[0];

  // 3. Confidence Threshold Guardrail (< 2.0 means very weak match)
  if (!bestMatch || bestMatch.score < 2.0) {
    return {
      query,
      reply:
        "Kami belum menemukan rujukan dokumen resmi yang tepat untuk pertanyaan tersebut dalam basis data SOP Desa Kadugenep saat ini. Demi menjaga prinsip zero-hallucination (tidak mengarang informasi hukum), kami sarankan Anda langsung berkonsultasi dengan aparatur desa melalui layanan WhatsApp resmi kantor desa.",
      intent: "inquiry",
      confidenceScore: 0.35,
      trustVerdict: "ABSTAINED_OUT_OF_SCOPE",
      isAbstaining: true,
      citations: [],
      suggestedPrompts: [
        "Bagaimana cara membuat SKU pengrajin tas?",
        "Apa saja syarat pengajuan SKTM beasiswa?",
        "Nomor darurat ambulans desa Kadugenep",
      ],
      humanEscalation: {
        role: "Kasi Pelayanan Desa Kadugenep",
        whatsappNumber: "6285210928811",
        prefilledText: `Halo Kasi Pelayanan Desa Kadugenep, saya warga Kadugenep ingin menanyakan: ${query}`,
      },
    };
  }

  // 4. Grounded Response Generation
  const matchedDoc = bestMatch.doc;
  const confidenceNorm = Math.min(0.99, Math.max(0.85, 0.78 + bestMatch.score * 0.04));

  const citations: CitationItem[] = [
    {
      id: matchedDoc.id,
      title: matchedDoc.title,
      legalSource: matchedDoc.legalSource,
      legalNumber: matchedDoc.legalNumber,
      excerpt: matchedDoc.legalExcerpt,
      cost: matchedDoc.cost,
      processTime: matchedDoc.processTime,
      responsibleOfficer: matchedDoc.responsibleOfficer,
    },
  ];

  let replyText = "";

  if (matchedDoc.category === "administrasi") {
    replyText = `Berdasarkan **${matchedDoc.legalSource} (${matchedDoc.legalNumber})**, berikut adalah panduan resmi pelayanan **${matchedDoc.title}** di Kantor Desa Kadugenep:

**📋 Persyaratan yang Wajib Disiapkan:**
${matchedDoc.requirements?.map((req, i) => `${i + 1}. ${req}`).join("\n")}

**⏱️ Estimasi Waktu Layanan:** ${matchedDoc.processTime}
**💰 Biaya Layanan:** **${matchedDoc.cost}** (Seluruh layanan administrasi desa bebas pungutan liar).

*Petugas Penanggung Jawab:* ${matchedDoc.responsibleOfficer.role} (Jam Layanan: ${matchedDoc.responsibleOfficer.officeHours}).`;
  } else if (matchedDoc.category === "bansos") {
    replyText = `Berdasarkan ketentuan **${matchedDoc.legalSource} (${matchedDoc.legalNumber})**, berikut adalah kriteria dan mekanisme resmi penerima bantuan:

**📌 Kriteria Prioritas Penerima:**
${matchedDoc.requirements?.map((req, i) => `• ${req}`).join("\n")}

**💰 Kepastian Hak Warga:** **${matchedDoc.cost}**.
**🔍 Mekanisme Pengesahan:** Penetapan tidak dilakukan sepihak melainkan wajib melalui forum Musyawarah Desa Khusus (Musdesus) yang dihadiri BPD dan perwakilan tokoh masyarakat.`;
  } else if (matchedDoc.category === "profil") {
    replyText = `**${matchedDoc.title}**

${matchedDoc.summary}

**Informasi Operasional & Lokasi:**
${matchedDoc.requirements?.map((item) => `• ${item}`).join("\n")}

Aparatur desa siap melayani keperluan kependudukan Anda pada hari dan jam kerja resmi di Kantor Desa Kadugenep.`;
  } else if (matchedDoc.category === "darurat") {
    replyText = `**🚨 Layanan Tanggap Darurat Desa Kadugenep**

${matchedDoc.summary}

**Langkah & Fasilitas Darurat:**
${matchedDoc.requirements?.map((item) => `• ${item}`).join("\n")}

**Status Biaya:** **${matchedDoc.cost}** untuk warga yang membutuhkan transportasi medis darurat.`;
  }

  return {
    query,
    reply: replyText,
    intent: matchedDoc.category === "administrasi" ? "administrative_service" : (matchedDoc.category as any),
    confidenceScore: parseFloat(confidenceNorm.toFixed(2)),
    trustVerdict: "VERIFIED_GROUNDED",
    isAbstaining: false,
    citations,
    suggestedPrompts: [
      "Bagaimana syarat membuat SKTM?",
      "Kapan jam buka kantor desa?",
      "Bagaimana cara memesan ambulans desa?",
    ],
    humanEscalation: {
      role: matchedDoc.responsibleOfficer.role,
      whatsappNumber: matchedDoc.responsibleOfficer.contact,
      prefilledText: `Halo ${matchedDoc.responsibleOfficer.role} Desa Kadugenep, saya ingin konsultasi mengenai ${matchedDoc.title}.`,
    },
  };
}
