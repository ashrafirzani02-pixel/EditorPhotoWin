import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 60;

const MODEL = "@cf/black-forest-labs/flux-2-klein-4b";
const MAX_IMAGE_BYTES = 10 * 1024 * 1024;

export async function POST(request) {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
  const apiToken = process.env.CLOUDFLARE_API_TOKEN;

  if (!accountId || !apiToken) {
    return NextResponse.json(
      { error: "Integrasi Cloudflare belum dikonfigurasi. Tambahkan CLOUDFLARE_ACCOUNT_ID dan CLOUDFLARE_API_TOKEN di Vercel." },
      { status: 503 }
    );
  }

  try {
    const incoming = await request.formData();
    const image = incoming.get("image");
    const prompt = String(incoming.get("prompt") || "").trim();

    if (!(image instanceof File) || !image.type.startsWith("image/")) {
      return NextResponse.json({ error: "File gambar tidak valid." }, { status: 400 });
    }
    if (image.size > MAX_IMAGE_BYTES) {
      return NextResponse.json({ error: "Ukuran foto maksimal 10 MB untuk pemrosesan AI." }, { status: 413 });
    }
    if (!prompt || prompt.length > 1200) {
      return NextResponse.json({ error: "Instruksi edit wajib diisi (maksimal 1.200 karakter)." }, { status: 400 });
    }

    const body = new FormData();
    body.append("prompt", prompt);
    body.append("input_image_0", image, image.name || "source-image");
    body.append("width", "1024");
    body.append("height", "1024");
    body.append("guidance", "3.5");

    const response = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/${MODEL}`,
      {
        method: "POST",
        headers: { Authorization: `Bearer ${apiToken}` },
        body,
        signal: AbortSignal.timeout(55000),
      }
    );

    const payload = await response.json().catch(() => null);
    if (!response.ok || payload?.success === false) {
      console.error("Cloudflare Workers AI error", response.status, payload?.errors);
      return NextResponse.json(
        { error: "Cloudflare AI gagal memproses foto. Periksa token, izin Workers AI, dan kuota akun." },
        { status: response.status >= 400 ? response.status : 502 }
      );
    }

    const encoded = payload?.result?.image;
    if (typeof encoded !== "string" || !encoded.length) {
      console.error("Unexpected Cloudflare AI response", Object.keys(payload || {}));
      return NextResponse.json({ error: "Respons gambar dari Cloudflare tidak dikenali." }, { status: 502 });
    }

    return NextResponse.json({ image: encoded, mimeType: "image/png", model: MODEL });
  } catch (error) {
    console.error("AI image processing failed", error);
    const timedOut = error?.name === "TimeoutError" || error?.name === "AbortError";
    return NextResponse.json(
      { error: timedOut ? "Proses AI melewati batas waktu. Coba foto atau resolusi lebih kecil." : "Terjadi kesalahan saat menghubungi layanan AI." },
      { status: timedOut ? 504 : 500 }
    );
  }
}
