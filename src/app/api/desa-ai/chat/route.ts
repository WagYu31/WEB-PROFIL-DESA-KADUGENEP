import { NextResponse } from "next/server";
import { processCivicQuery } from "@/lib/desa-ai/guardrail-engine";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { message } = body;

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Pesan tidak boleh kosong." },
        { status: 400 }
      );
    }

    // Process query through Trustworthy RAG & Hallucination Guardrail Engine
    const result = processCivicQuery(message);

    return NextResponse.json(result);
  } catch (error) {
    console.error("DESA_AI_API_ERROR:", error);
    return NextResponse.json(
      {
        error: "Terjadi gangguan teknis pada sistem DESA AI. Silakan coba kembali sesaat lagi.",
      },
      { status: 500 }
    );
  }
}
