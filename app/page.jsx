"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const tools = [
  ["✦", "AI Relight", "Relight"], ["◉", "AI Retouch", "Retouch"],
  ["◎", "Face Lock", "Face"], ["✿", "Makeup Studio", "Makeup"],
  ["◈", "Color Grading", "Color"], ["▧", "Background", "Background"],
  ["♧", "Portrait Studio", "Portrait"], ["♡", "Wedding Studio", "Wedding"],
  ["☼", "Light Effects", "Light"], ["⌘", "Body & Object", "Object"],
  ["↗", "AI Enhance", "Enhance"], ["⇩", "Export Studio", "Export"]
];

const looks = [
  { name: "Original", category: "All", filter: "none", swatch: "linear-gradient(90deg,#d9d9d9,#fff)" },
  { name: "Panning Veil Motion", category: "Motion", filter: "contrast(1.12) saturate(.78) blur(.25px)", swatch: "linear-gradient(90deg,#191919,#d8c49a)" },
  { name: "Angled Spotlight", category: "Spotlight", filter: "contrast(1.2) brightness(1.08) saturate(1.08)", swatch: "linear-gradient(90deg,#17130d,#ffe5a6)" },
  { name: "Silver-Gelatin B&W", category: "Film", filter: "grayscale(1) contrast(1.18)", swatch: "linear-gradient(90deg,#111,#f4f4f4)" },
  { name: "Chiaroscuro Rim Light", category: "Spotlight", filter: "brightness(.78) contrast(1.34) saturate(.72)", swatch: "linear-gradient(90deg,#050505,#d6bd8a)" },
  { name: "Diagonal Light Streak", category: "Prism", filter: "sepia(.18) saturate(1.35) contrast(1.12)", swatch: "linear-gradient(90deg,#26160e,#f2a13b,#fff0b0)" },
  { name: "Velvet Story Script", category: "Wedding", filter: "sepia(.12) saturate(1.2) contrast(1.08)", swatch: "linear-gradient(90deg,#073b36,#a65a24,#f6d56b)" },
  { name: "Elegance Sepia Slow-Shutter", category: "Film", filter: "sepia(.48) contrast(1.08) saturate(.82)", swatch: "linear-gradient(90deg,#28180d,#b36a2a,#ffe1a0)" },
  { name: "Pure Veil Editorial", category: "Wedding", filter: "brightness(1.13) contrast(.9) saturate(.78)", swatch: "linear-gradient(90deg,#d6d6d6,#fff)" },
  { name: "Golden Halo Ring", category: "Prism", filter: "sepia(.22) saturate(1.4) brightness(1.12)", swatch: "linear-gradient(90deg,#3a2108,#e99b25,#fff0a8)" },
  { name: "Crimson Dual-Beam", category: "Spotlight", filter: "hue-rotate(-12deg) saturate(1.2) contrast(1.2)", swatch: "linear-gradient(90deg,#160707,#7e151d,#f0b7c4)" },
  { name: "Prism Grid Refraction", category: "Prism", filter: "hue-rotate(24deg) saturate(1.4) contrast(1.08)", swatch: "linear-gradient(90deg,#075b64,#e05c28,#f2d747)" },
  { name: "Starburst Veil Flash", category: "Prism", filter: "brightness(1.2) contrast(1.12) saturate(.85)", swatch: "linear-gradient(90deg,#090909,#f5e5a0)" },
  { name: "Ethereal Emerald Drape", category: "Wedding", filter: "hue-rotate(72deg) saturate(.88) brightness(1.04)", swatch: "linear-gradient(90deg,#061e1b,#2e7868,#e4e8dc)" },
  { name: "Flowing Silk Drape", category: "Wedding", filter: "brightness(1.1) contrast(.92) sepia(.1)", swatch: "linear-gradient(90deg,#7b693e,#f6df8b,#f9e6e8)" },
  { name: "Direct Flash Editorial", category: "Spotlight", filter: "contrast(1.25) brightness(1.12) saturate(.92)", swatch: "linear-gradient(90deg,#171717,#fff)" },
  { name: "Softbox Pearl Glow", category: "Spotlight", filter: "brightness(1.14) contrast(.9) saturate(.92)", swatch: "linear-gradient(90deg,#8b837b,#fff2df)" },
  { name: "Moody Low-Key Noir", category: "Film", filter: "brightness(.72) contrast(1.3) saturate(.72)", swatch: "linear-gradient(90deg,#08090b,#6e7479)" },
  { name: "Blue Hour Cinema", category: "Film", filter: "hue-rotate(178deg) saturate(.7) brightness(.92)", swatch: "linear-gradient(90deg,#07142b,#557b9c)" },
  { name: "Amber Anamorphic", category: "Prism", filter: "sepia(.24) saturate(1.42) contrast(1.12)", swatch: "linear-gradient(90deg,#21150b,#d87923,#ffe0a1)" },
  { name: "Rose Champagne", category: "Wedding", filter: "sepia(.12) hue-rotate(-12deg) saturate(1.15) brightness(1.06)", swatch: "linear-gradient(90deg,#69404a,#d7a18e,#fff0df)" },
  { name: "Vintage Portra 400", category: "Film", filter: "sepia(.12) saturate(.86) contrast(.94) brightness(1.04)", swatch: "linear-gradient(90deg,#4a5143,#c39b70,#f1d9ad)" },
  { name: "Motion Blur Dream", category: "Motion", filter: "contrast(1.04) saturate(.88) brightness(1.06)", swatch: "linear-gradient(90deg,#18212a,#7895a0,#e7e4d9)" },
  { name: "Neon Split Light", category: "Spotlight", filter: "hue-rotate(225deg) saturate(1.45) contrast(1.15)", swatch: "linear-gradient(90deg,#081b27,#a22c83,#38d4c9)" },
  { name: "Sunset Flare", category: "Prism", filter: "sepia(.25) saturate(1.35) brightness(1.1)", swatch: "linear-gradient(90deg,#642c1d,#f18a38,#ffe3a3)" },
  { name: "Matte Fine-Art", category: "Film", filter: "contrast(.88) saturate(.78) brightness(1.07)", swatch: "linear-gradient(90deg,#4b5049,#b6a98f,#eee4d2)" },
  { name: "Emerald Cinema", category: "Film", filter: "hue-rotate(42deg) saturate(.82) contrast(1.12)", swatch: "linear-gradient(90deg,#0d2421,#548277,#d1c7a2)" },
  { name: "Buttercream Wedding", category: "Wedding", filter: "sepia(.16) saturate(.9) brightness(1.12) contrast(.94)", swatch: "linear-gradient(90deg,#a98c5e,#f1dfb9,#fff7e8)" },
  { name: "Hard Sun Editorial", category: "Spotlight", filter: "contrast(1.28) brightness(1.12) saturate(1.05)", swatch: "linear-gradient(90deg,#5a3819,#e7b65c,#fff4d0)" },
  { name: "Pewter Monochrome", category: "Film", filter: "grayscale(1) contrast(1.08) brightness(1.04)", swatch: "linear-gradient(90deg,#24282b,#b7bec1,#f4f4f4)" },
  { name: "Aurora Prism", category: "Prism", filter: "hue-rotate(90deg) saturate(1.25) contrast(1.04)", swatch: "linear-gradient(90deg,#153c42,#8a5b9b,#e4d46d)" },
  { name: "Warm Wedding", category: "Wedding", filter: "sepia(.13) saturate(1.1) brightness(1.04)", swatch: "linear-gradient(90deg,#795638,#d6ad7b,#fff0d9)" },
  { name: "Butterfly Rim Glow", category: "Studio", filter: "brightness(1.12) contrast(1.08) saturate(1.04)", swatch: "linear-gradient(90deg,#171a20,#b6a0c9,#fff1dc)" },
  { name: "Rembrandt Portrait", category: "Studio", filter: "contrast(1.18) brightness(.96) saturate(.92)", swatch: "linear-gradient(90deg,#101113,#8c704c,#ead7b5)" },
  { name: "Clamshell Beauty", category: "Studio", filter: "brightness(1.16) contrast(.91) saturate(.94)", swatch: "linear-gradient(90deg,#8b7770,#e5c9b5,#fff7ee)" },
  { name: "Butterfly Softbox", category: "Studio", filter: "brightness(1.09) contrast(.96) saturate(1.02)", swatch: "linear-gradient(90deg,#5d5148,#d7c2a9,#fff5e6)" },
  { name: "Split-Tone Teal Amber", category: "Color", filter: "hue-rotate(12deg) saturate(1.28) contrast(1.12)", swatch: "linear-gradient(90deg,#064b52,#b66a32,#f5d28b)" },
  { name: "Arctic Blue Steel", category: "Color", filter: "hue-rotate(185deg) saturate(.82) contrast(1.16) brightness(.98)", swatch: "linear-gradient(90deg,#101e31,#668da8,#d8e5ed)" },
  { name: "Tokyo Neon Nights", category: "Neon", filter: "hue-rotate(245deg) saturate(1.55) contrast(1.12)", swatch: "linear-gradient(90deg,#090d29,#b12c9a,#28d8d0)" },
  { name: "Magenta Cyan Crosslight", category: "Neon", filter: "hue-rotate(205deg) saturate(1.45) contrast(1.12)", swatch: "linear-gradient(90deg,#092b43,#b52c80,#43e0d4)" },
  { name: "Violet Dream Haze", category: "Atmosphere", filter: "hue-rotate(255deg) saturate(.88) brightness(1.12) contrast(.9)", swatch: "linear-gradient(90deg,#29223e,#9b83b8,#f0dff2)" },
  { name: "Misty Morning", category: "Atmosphere", filter: "brightness(1.14) contrast(.84) saturate(.78)", swatch: "linear-gradient(90deg,#667b80,#b9c9c2,#f4eee1)" },
  { name: "Dusty Sunbeams", category: "Atmosphere", filter: "sepia(.2) brightness(1.12) contrast(.91) saturate(.9)", swatch: "linear-gradient(90deg,#69513b,#c9a16c,#f5dfb5)" },
  { name: "Candlelit Romance", category: "Wedding", filter: "sepia(.28) saturate(1.12) brightness(.96) contrast(1.08)", swatch: "linear-gradient(90deg,#30160e,#b66b32,#f8d49a)" },
  { name: "Ivory Bridal Glow", category: "Wedding", filter: "brightness(1.16) contrast(.88) saturate(.82)", swatch: "linear-gradient(90deg,#9c8d7d,#e8ddca,#fffaf0)" },
  { name: "Rosewood Editorial", category: "Wedding", filter: "sepia(.14) hue-rotate(-18deg) saturate(1.08) contrast(1.04)", swatch: "linear-gradient(90deg,#40242a,#a76b70,#f0d2c9)" },
  { name: "Kodak Gold 200", category: "Film", filter: "sepia(.18) saturate(1.12) contrast(.96) brightness(1.04)", swatch: "linear-gradient(90deg,#5b5034,#c59b54,#f4dfad)" },
  { name: "Fuji Nostalgia", category: "Film", filter: "hue-rotate(8deg) saturate(.82) contrast(.92) brightness(1.06)", swatch: "linear-gradient(90deg,#48594d,#b7a27f,#eee0c4)" },
  { name: "Cinema 2383 Print", category: "Film", filter: "contrast(1.18) saturate(.9) brightness(.96) sepia(.06)", swatch: "linear-gradient(90deg,#111b24,#596d69,#d5b889)" },
  { name: "Noir Silver Screen", category: "Monochrome", filter: "grayscale(1) contrast(1.32) brightness(.92)", swatch: "linear-gradient(90deg,#090a0b,#777d82,#f1f1ef)" },
  { name: "Creamy Matte B&W", category: "Monochrome", filter: "grayscale(1) contrast(.88) brightness(1.12)", swatch: "linear-gradient(90deg,#555,#c7c7c3,#fff)" },
  { name: "Infrared Dream", category: "Creative", filter: "hue-rotate(145deg) saturate(1.3) contrast(1.12)", swatch: "linear-gradient(90deg,#153d32,#b35d91,#f3d7df)" },
  { name: "Prismatic Glass", category: "Creative", filter: "hue-rotate(35deg) saturate(1.22) brightness(1.08)", swatch: "linear-gradient(90deg,#1c5560,#8b76a8,#f3d9a4)" },
  { name: "Solar Flare Gold", category: "Creative", filter: "sepia(.3) saturate(1.4) brightness(1.12) contrast(1.05)", swatch: "linear-gradient(90deg,#59250c,#e18b24,#fff0ad)" },
  { name: "Deep Forest Film", category: "Nature", filter: "hue-rotate(28deg) saturate(.82) contrast(1.18) brightness(.94)", swatch: "linear-gradient(90deg,#10231b,#55745a,#d0c69b)" },
  { name: "Oceanic Teal", category: "Nature", filter: "hue-rotate(165deg) saturate(.92) contrast(1.06)", swatch: "linear-gradient(90deg,#092d37,#438c8b,#d6e1d7)" },
  { name: "Autumn Copper", category: "Nature", filter: "sepia(.24) saturate(1.2) contrast(1.06)", swatch: "linear-gradient(90deg,#3b2116,#b86632,#e9c18b)" },
  { name: "Dreamy Motion Trail", category: "Motion", filter: "blur(.35px) brightness(1.08) contrast(1.04) saturate(.9)", swatch: "linear-gradient(90deg,#1b2632,#7b8ea2,#f2d8b6)" },
  { name: "Ghosted Shutter", category: "Motion", filter: "contrast(1.08) brightness(1.03) saturate(.84)", swatch: "linear-gradient(90deg,#24242d,#8a8297,#e6d9d2)" },
  { name: "Laser Edge Light", category: "Neon", filter: "hue-rotate(190deg) saturate(1.5) contrast(1.2)", swatch: "linear-gradient(90deg,#071b25,#0bb5a9,#d2f35a)" },
  { name: "Champagne Prism Veil", category: "Prism", filter: "sepia(.16) saturate(1.18) brightness(1.14) contrast(.94)", swatch: "linear-gradient(90deg,#76603d,#e5c47b,#fff0e1)" },
];
const presetCategories = ["All", "Motion", "Spotlight", "Studio", "Film", "Monochrome", "Prism", "Color", "Neon", "Atmosphere", "Nature", "Creative", "Wedding"];

const initialAdjustments = { exposure: 0, contrast: 0, warmth: 0, saturation: 0 };

function filterFor(look, adjustments) {
  const preset = looks.find((item) => item.name === look)?.filter || "none";
  const brightness = Math.max(0.2, 1 + adjustments.exposure / 100);
  const contrast = Math.max(0.2, 1 + adjustments.contrast / 100);
  const saturation = Math.max(0, 1 + adjustments.saturation / 100);
  const warmth = adjustments.warmth;
  const warmFilter = warmth >= 0
    ? `sepia(${warmth / 250}) saturate(${1 + warmth / 180})`
    : `hue-rotate(${Math.abs(warmth) / 5}deg) saturate(${1 + Math.abs(warmth) / 220})`;
  return [preset === "none" ? "" : preset, `brightness(${brightness})`, `contrast(${contrast})`, `saturate(${saturation})`, warmFilter].filter(Boolean).join(" ");
}

export default function Home() {
  const [file, setFile] = useState(null);
  const [aiResultUrl, setAiResultUrl] = useState("");
  const [aiBusy, setAiBusy] = useState(false);
  const [url, setUrl] = useState("");
  const [tool, setTool] = useState("Relight");
  const [relightModel, setRelightModel] = useState("Softbox Studio");
  const [relightIntensity, setRelightIntensity] = useState("Sedang");
  const [whiteBalance, setWhiteBalance] = useState("Netral");
  const [skinTone, setSkinTone] = useState("Natural");
  const [shadowStyle, setShadowStyle] = useState("Lembut");
  const [lightPattern, setLightPattern] = useState("Tanpa");
  const [look, setLook] = useState("Original");
  const [strength, setStrength] = useState(100);
  const [adjustments, setAdjustments] = useState(initialAdjustments);
  const [compare, setCompare] = useState(false);
  const [zoom, setZoom] = useState(100);
  const [toast, setToast] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [dragging, setDragging] = useState(false);
  const [projectName, setProjectName] = useState("Untitled project");
  const [presetCategory, setPresetCategory] = useState("All");
  const [presetSearch, setPresetSearch] = useState("");
  const input = useRef(null);
  const projectInput = useRef(null);
  const toastTimer = useRef(null);
  const currentFilter = useMemo(() => filterFor(look, adjustments), [look, adjustments]);

  function notify(message) {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2600);
  }

  useEffect(() => () => {
    if (url.startsWith("blob:")) URL.revokeObjectURL(url);
    if (toastTimer.current) clearTimeout(toastTimer.current);
  }, [url]);

  function snapshot(nextLook = look, nextStrength = strength, nextAdjustments = adjustments) {
    const state = { look: nextLook, strength: nextStrength, adjustments: nextAdjustments };
    setHistory((items) => [...items.slice(0, historyIndex + 1), state].slice(-30));
    setHistoryIndex((index) => Math.min(index + 1, 29));
  }

  function upload(nextFile) {
    if (!nextFile) return;
    if (!nextFile.type.startsWith("image/")) {
      notify("File tidak dikenali. Pilih JPG, PNG, atau WEBP.");
      return;
    }
    if (nextFile.size > 25 * 1024 * 1024) {
      notify("Ukuran foto maksimal 25 MB.");
      return;
    }
    setFile(nextFile);
    setAiResultUrl("");
    setUrl(URL.createObjectURL(nextFile));
    setProjectName(nextFile.name.replace(/\.[^.]+$/, "") || "Untitled project");
    setLook("Original");
    setStrength(100);
    setAdjustments(initialAdjustments);
    setCompare(false);
    setHistory([{ look: "Original", strength: 100, adjustments: initialAdjustments }]);
    setHistoryIndex(0);
    notify("Foto berhasil dimuat ke workspace.");
  }

  function applyPreset(name) {
    setLook(name);
    setCompare(false);
    snapshot(name, strength, adjustments);
  }

  function changeStrength(value) {
    const next = Number(value);
    setStrength(next);
    setCompare(false);
  }

  function changeAdjustment(key, value) {
    const next = { ...adjustments, [key]: Number(value) };
    setAdjustments(next);
    setCompare(false);
  }

  function commitAdjustment() {
    snapshot(look, strength, adjustments);
  }

  function undo() {
    if (historyIndex <= 0) {
      notify("Belum ada langkah sebelumnya.");
      return;
    }
    const nextIndex = historyIndex - 1;
    const state = history[nextIndex];
    setHistoryIndex(nextIndex);
    setLook(state.look);
    setStrength(state.strength);
    setAdjustments(state.adjustments);
    setCompare(false);
  }

  function redo() {
    if (historyIndex >= history.length - 1) {
      notify("Tidak ada langkah berikutnya.");
      return;
    }
    const nextIndex = historyIndex + 1;
    const state = history[nextIndex];
    setHistoryIndex(nextIndex);
    setLook(state.look);
    setStrength(state.strength);
    setAdjustments(state.adjustments);
    setCompare(false);
  }

  function resetEdits() {
    setLook("Original");
    setStrength(100);
    setAdjustments(initialAdjustments);
    setCompare(false);
    snapshot("Original", 100, initialAdjustments);
    notify("Pengaturan edit dikembalikan ke awal.");
  }

  function renderEditedImage(image, ctx, width, height) {
    ctx.clearRect(0, 0, width, height);
    ctx.filter = "none";
    ctx.globalAlpha = 1;
    ctx.drawImage(image, 0, 0, width, height);
    if (strength > 0 && currentFilter !== "none") {
      ctx.filter = currentFilter;
      ctx.globalAlpha = strength / 100;
      ctx.drawImage(image, 0, 0, width, height);
    } else if (strength > 0 && currentFilter === "none" && (adjustments.exposure || adjustments.contrast || adjustments.warmth || adjustments.saturation)) {
      ctx.filter = currentFilter;
      ctx.globalAlpha = strength / 100;
      ctx.drawImage(image, 0, 0, width, height);
    }
    ctx.filter = "none";
    ctx.globalAlpha = 1;
  }

  async function generateAIRelight() {
    if (!file) { notify("Unggah foto terlebih dahulu."); return; }
    setAiBusy(true);
    notify(`Memproses ${relightModel} dengan FLUX.2 Klein 4B...`);
    try {
      const form = new FormData();
      form.append("image", file, file.name || "photo.jpg");
      const lightingLooks = {
        "Direct Flash Editorial": "bright frontal on-camera editorial flash, crisp realistic highlights and defined but controlled shadows",
        "Film Flash": "compact 35mm film-camera flash, softly lifted blacks, gentle film color and natural skin texture",
        "Golden Hour": "low warm late-afternoon sunlight from the side, delicate golden rim light and long soft shadows",
        "Softbox Studio": "large diffused studio softbox at 45 degrees with gentle fill, even flattering illumination and soft-edged shadows",
        "Moody Low-Key": "cinematic low-key side lighting, deep but detailed shadows and restrained highlights",
        "Hard Sun Editorial": "hard directional sunlight, crisp shadow edges, clean bright highlights and rich realistic color",
        "Neon Gel": "stylized magenta and cyan gel cross-lighting with controlled colored highlights and preserved facial detail",
        "Backlit Rim": "subtle backlight from behind and to one side, delicate rim on hair and shoulders with natural front exposure",
        "Window Light": "soft directional daylight through a large window, gradual falloff and natural ambient fill",
        "Beauty Clamshell": "beauty clamshell lighting with a soft key above camera and gentle lower fill, luminous even skin",
        "Rembrandt Portrait": "classic Rembrandt side lighting with a soft triangular cheek highlight and controlled shadow detail",
        "Butterfly Lighting": "centered beauty light from above camera, delicate butterfly shadow and balanced facial highlights",
        "Rim + Fill": "subtle separation rim light with balanced soft frontal fill and realistic background exposure",
        "Overcast Soft": "large overcast-sky diffusion, very soft shadows, neutral daylight and even skin illumination"
      };
      const intensityText = {
        "Halus": "Use a subtle, restrained lighting change.",
        "Sedang": "Use a clearly visible but natural lighting change.",
        "Kuat": "Use a bold, pronounced lighting change without clipping highlights."
      }[relightIntensity];
      const balanceText = {
        "Netral": "Set a neutral accurate white balance; whites should remain clean ivory-white without yellow or blue cast.",
        "Hangat": "Set a gently warm white balance with restrained golden warmth, never orange.",
        "Dingin": "Set a slightly cool clean white balance, never cyan."
      }[whiteBalance];
      const skinText = {
        "Natural": "Preserve realistic individual skin complexion and undertones.",
        "Warm beige": "Render skin in a natural warm beige range with subtle peach undertones, not yellow or orange.",
        "Peach": "Use a soft natural peach undertone with realistic complexion and no excessive pink.",
        "Neutral": "Keep skin undertones balanced and neutral, avoiding red, magenta or yellow casts."
      }[skinTone];
      const shadowText = shadowStyle === "Lembut"
        ? "Keep shadow transitions soft and gradual."
        : shadowStyle === "Tegas"
          ? "Use crisp, defined shadow edges while retaining facial detail."
          : "Keep shadows balanced and natural.";
      const patternText = {
        "Tanpa": "Do not add any patterned shadows.",
        "Jendela": "Add a subtle realistic window-frame shadow pattern mainly to the background, never across eyes or facial features.",
        "Krei": "Add delicate parallel blind shadows mainly to the background and clothing, never across eyes or facial features.",
        "Daun": "Add subtle organic leaf shadows mainly to the background, never across eyes or facial features."
      }[lightPattern];
      const selectedTreatment = lightingLooks[relightModel] || lightingLooks["Softbox Studio"];
      const prompt = `Edit the supplied photograph, do not create a new scene. Lighting style: ${selectedTreatment}. ${intensityText} ${balanceText} ${skinText} ${shadowText} ${patternText} Preserve the exact same people and facial identity, face shape, expression, gaze, pose, clothing, accessories, objects, decorations, camera angle, framing and background. Do not beautify, reshape faces, change makeup, replace objects or crop. Change only lighting, exposure and photographic color. Keep skin texture realistic, preserve highlight detail in white clothing, and avoid clipped whites. Photorealistic professional wedding and portrait photography.`;
      form.append("prompt", prompt);
      const response = await fetch("/api/ai/relight", { method: "POST", body: form });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "AI processing failed.");
      const binary = atob(data.image);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      const blob = new Blob([bytes], { type: data.mimeType || "image/png" });
      setAiResultUrl(URL.createObjectURL(blob));
      setCompare(false);
      notify("Hasil AI Relight berhasil dibuat. Foto asli tetap tersimpan.");
    } catch (error) {
      notify(error.message || "AI Relight gagal diproses.");
    } finally {
      setAiBusy(false);
    }
  }

  function exportImage(format = "image/jpeg") {
    if (!url) {
      notify("Unggah foto terlebih dahulu.");
      return;
    }
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const ctx = canvas.getContext("2d");
      if (!aiResultUrl) renderEditedImage(image, ctx, canvas.width, canvas.height);
      const extension = format === "image/png" ? "png" : "jpg";
      canvas.toBlob((blob) => {
        if (!blob) {
          notify("Gagal menyiapkan file ekspor.");
          return;
        }
        const link = document.createElement("a");
        const downloadUrl = URL.createObjectURL(blob);
        link.href = downloadUrl;
        link.download = `winfotografi-${projectName.replace(/[^a-z0-9-_]/gi, "-")}-edit.${extension}`;
        link.click();
        URL.revokeObjectURL(downloadUrl);
        notify(`Foto berhasil diekspor sebagai ${extension.toUpperCase()}.`);
      }, format, format === "image/jpeg" ? 0.95 : undefined);
    };
    image.onerror = () => notify("Foto tidak dapat diproses untuk ekspor.");
    image.src = aiResultUrl || url;
  }

  function saveProject() {
    if (!url) {
      notify("Unggah foto sebelum menyimpan proyek.");
      return;
    }
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement("canvas");
      const scale = Math.min(1, 1800 / Math.max(image.naturalWidth, image.naturalHeight));
      canvas.width = Math.round(image.naturalWidth * scale);
      canvas.height = Math.round(image.naturalHeight * scale);
      canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
      const project = {
        app: "Winfotografi Editor Photo",
        version: 1,
        name: projectName,
        image: canvas.toDataURL("image/jpeg", 0.88),
        edits: aiResultUrl ? { look: "Original", strength: 100, adjustments: initialAdjustments } : { look, strength, adjustments },
        savedAt: new Date().toISOString(),
      };
      const blob = new Blob([JSON.stringify(project)], { type: "application/json" });
      const downloadUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = `${projectName.replace(/[^a-z0-9-_]/gi, "-")}.winphoto.json`;
      link.click();
      URL.revokeObjectURL(downloadUrl);
      notify("Proyek berhasil disimpan. Simpan file .winphoto untuk melanjutkan edit.");
    };
    image.onerror = () => notify("Tidak dapat menyiapkan file proyek.");
    image.src = aiResultUrl || url;
  }

  function loadProject(projectFile) {
    if (!projectFile) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const project = JSON.parse(reader.result);
        if (project.app !== "Winfotografi Editor Photo" || !project.image || !project.edits) {
          throw new Error("Invalid project");
        }
        const imageBlob = dataUrlToBlob(project.image);
        const restoredFile = new File([imageBlob], `${project.name || "winphoto"}.jpg`, { type: imageBlob.type });
        setFile(restoredFile);
        setAiResultUrl("");
        setUrl(URL.createObjectURL(restoredFile));
        setProjectName(project.name || "Restored project");
        setLook(project.edits.look || "Original");
        setStrength(Number(project.edits.strength ?? 100));
        setAdjustments({ ...initialAdjustments, ...(project.edits.adjustments || {}) });
        setCompare(false);
        const state = {
          look: project.edits.look || "Original",
          strength: Number(project.edits.strength ?? 100),
          adjustments: { ...initialAdjustments, ...(project.edits.adjustments || {}) },
        };
        setHistory([state]);
        setHistoryIndex(0);
        notify("Proyek berhasil dibuka kembali.");
      } catch {
        notify("File proyek tidak valid atau rusak.");
      }
    };
    reader.readAsText(projectFile);
    projectInput.current.value = "";
  }

  function dataUrlToBlob(dataUrl) {
    const [meta, data] = dataUrl.split(",");
    const mime = meta.match(/:(.*?);/)?.[1] || "image/jpeg";
    const binary = atob(data);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return new Blob([bytes], { type: mime });
  }

  const isPreviewEdited = !compare && (look !== "Original" || strength !== 100 || Object.values(adjustments).some(Boolean));

  return (
    <main className="app" onDragOver={(event) => { event.preventDefault(); setDragging(true); }} onDragLeave={(event) => { if (event.target === event.currentTarget) setDragging(false); }} onDrop={(event) => { event.preventDefault(); setDragging(false); upload(event.dataTransfer.files?.[0]); }}>
      <header className="topbar">
        <div className="brand"><div className="brandmark">W✳</div><div><b>WINFOTOGRAFI</b><small>EDITOR PHOTO STUDIO</small></div></div>
        <div className="top-center"><span className="live-dot" /> WORKSPACE <i>/</i> {tool.toUpperCase()}</div>
        <div className="top-actions">
          <button className="quiet" onClick={undo} title="Undo">↶ <span>Undo</span></button>
          <button className="quiet" onClick={redo} title="Redo">↷ <span>Redo</span></button>
          <button className="gold-btn" onClick={() => exportImage("image/jpeg")}>⇩ Export</button>
          <button className="mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Buka menu">☰</button>
        </div>
      </header>

      <div className="shell">
        <aside className={mobileMenu ? "sidebar open" : "sidebar"}>
          {[
            { label: "AI STUDIO", ids: ["Relight", "Retouch", "Face", "Makeup"] },
            { label: "CREATIVE TOOLS", ids: ["Color", "Background", "Portrait", "Wedding", "Light", "Object", "Enhance"] },
            { label: "OUTPUT", ids: ["Export"] },
          ].map((group) => (
            <div className="nav-group" key={group.label}>
              <div className="side-label">{group.label}</div>
              {tools.filter(([, , id]) => group.ids.includes(id)).map(([icon, name, id]) => (
                <button
                  key={id}
                  aria-pressed={tool === id}
                  className={tool === id ? "tool active" : "tool"}
                  onClick={() => { setTool(id); setMobileMenu(false); }}
                >
                  <span className="tool-ic">{icon}</span><span className="tool-name">{name}</span>{id === "Relight" && <em>NEW</em>}
                </button>
              ))}
            </div>
          ))}
          <div className="side-bottom">
            <div className="pro-card"><div className="pro-icon">✦</div><b>Winfotografi Pro</b><p>Professional editing tools in one studio.</p><button onClick={() => notify("Fitur AI Pro akan diaktifkan setelah integrasi mesin AI.")}>Explore Pro ↗</button></div>
            <div className="profile"><div className="avatar">W</div><div><b>Winfotografi</b><small>Studio workspace</small></div><span>•••</span></div>
          </div>
        </aside>

        <section className="workspace">
          <div className="workspace-head">
            <div><div className="eyebrow">CREATIVE WORKSPACE</div><h1>Photo <span>Editor</span></h1><p>Studio editing profesional untuk alur kerja foto Anda.</p></div>
            <div className="head-actions">
              <button className="outline-btn" onClick={() => input.current?.click()}>＋ Add photo</button>
              <button className="outline-btn" onClick={() => projectInput.current?.click()}>↗ Open project</button>
              <button className="gold-btn" onClick={saveProject}>▣ Save project</button>
            </div>
          </div>

          <div className="editor-grid">
            <div className="canvas-area">
              <div className="canvas-toolbar">
                <div className="file-title"><span className="file-icon">▧</span><div><b>{file?.name || projectName}</b><small>{file ? `${(file.size / 1024).toFixed(0)} KB · ${file.type || "Image"}` : "No image selected"}</small></div></div>
                <div className="canvas-controls">
                  <button onClick={() => setZoom(Math.max(25, zoom - 10))}>−</button><span>{zoom}%</span><button onClick={() => setZoom(Math.min(200, zoom + 10))}>＋</button><i />
                  <button onClick={() => setCompare(!compare)} className={compare ? "selected" : ""}>◐ Compare</button>
                </div>
              </div>
              <div className={dragging ? "canvas-stage drag-active" : "canvas-stage"}>
                {url ? (
                  <div className="photo-wrap" style={{ transform: `scale(${zoom / 100})` }}>
                    <img src={compare ? url : (aiResultUrl || url)} alt={compare ? "Foto asli" : "Preview hasil edit"} className="photo-original" />
                    {!compare && !aiResultUrl && <img src={url} alt="Preview hasil edit" className="photo-edited" style={{ filter: currentFilter, opacity: strength / 100 }} />}
                    <div className="photo-tag">{compare ? "ORIGINAL" : aiResultUrl ? "AI RELIGHT RESULT" : `PREVIEW · ${look.toUpperCase()}`}</div>
                  </div>
                ) : (
                  <button className="upload-card" onClick={() => input.current?.click()}>
                    <div className="upload-symbol">⇧</div><h2>Mulai dengan foto Anda</h2><p>Tarik foto ke area ini atau pilih dari perangkat.</p><span className="gold-btn">Pilih foto</span><small>JPG, PNG, WEBP · Maksimal 25 MB</small>
                  </button>
                )}
              </div>
              <div className="canvas-footer"><span><i className="live-dot" /> {url ? "Ready to edit" : "Waiting for image"}</span><span>{isPreviewEdited ? "Preview edit aktif" : "Foto asli belum diubah"}</span><button onClick={resetEdits}>↺ Reset</button></div>
            </div>

            <aside className="settings">
              <div className="panel-title"><div><div className="eyebrow">ADJUSTMENT PANEL</div><h3>{tool === "Relight" ? "AI Relight" : tools.find((item) => item[2] === tool)?.[1] || "Editor Tools"}</h3></div><span className="spark">✦</span></div>
              {tool === "Relight" || tool === "Color" || tool === "Wedding" ? (
                <>
                  <div className="section-title">AI RELIGHT LIGHTING MODELS</div>
                  <p className="ai-caption">Pilih karakter cahaya untuk proses AI, terpisah dari preset warna lokal.</p>
                  <div className="preset-categories">
                    {["Direct Flash Editorial", "Film Flash", "Golden Hour", "Softbox Studio", "Moody Low-Key", "Hard Sun Editorial", "Neon Gel", "Backlit Rim", "Window Light", "Beauty Clamshell", "Rembrandt Portrait", "Butterfly Lighting", "Rim + Fill", "Overcast Soft"].map((mode) => <button key={mode} className={relightModel === mode ? "active" : ""} onClick={() => setRelightModel(mode)}>{mode}</button>)}
                  </div>
                  <div className="section-title">RELIGHT CONTROLS</div>
                  <div className="mini-adjust"><div><span>Intensity</span></div><select className="preset-search" value={relightIntensity} onChange={(event) => setRelightIntensity(event.target.value)}><option>Halus</option><option>Sedang</option><option>Kuat</option></select></div>
                  <div className="mini-adjust"><div><span>White balance</span></div><select className="preset-search" value={whiteBalance} onChange={(event) => setWhiteBalance(event.target.value)}><option>Netral</option><option>Hangat</option><option>Dingin</option></select></div>
                  <div className="mini-adjust"><div><span>Skin tone</span></div><select className="preset-search" value={skinTone} onChange={(event) => setSkinTone(event.target.value)}><option>Natural</option><option>Warm beige</option><option>Peach</option><option>Neutral</option></select></div>
                  <div className="mini-adjust"><div><span>Shadow edge</span></div><select className="preset-search" value={shadowStyle} onChange={(event) => setShadowStyle(event.target.value)}><option>Lembut</option><option>Natural</option><option>Tegas</option></select></div>
                  <div className="mini-adjust"><div><span>Shadow pattern</span></div><select className="preset-search" value={lightPattern} onChange={(event) => setLightPattern(event.target.value)}><option>Tanpa</option><option>Jendela</option><option>Krei</option><option>Daun</option></select></div>
                  <div className="divider" />
                  <div className="preset-heading"><div><div className="section-title">SIGNATURE COLOR PRESETS <span>{looks.length} EFFECTS</span></div><p>Eksplorasi karakter warna untuk hasil editorial yang berbeda.</p></div></div>
                  <input className="preset-search" type="search" value={presetSearch} onChange={(event) => setPresetSearch(event.target.value)} placeholder="Cari efek pencahayaan..." aria-label="Cari preset" />
                  <div className="preset-categories">{presetCategories.map((category) => <button key={category} className={presetCategory === category ? "active" : ""} onClick={() => setPresetCategory(category)}>{category}</button>)}</div>
                  <div className="preset-grid">
                    {looks.filter((item) => (presetCategory === "All" || item.category === presetCategory) && item.name.toLowerCase().includes(presetSearch.toLowerCase())).map((item, index) => <button key={item.name} onClick={() => applyPreset(item.name)} className={look === item.name ? "preset active" : "preset"}><div className="preset-swatch" style={{ background: item.swatch }} /><div className="preset-meta"><span>{String(looks.indexOf(item) + 1).padStart(2, "0")}</span><small>{item.category}</small></div><b>{item.name}</b></button>)}
                    {!looks.some((item) => (presetCategory === "All" || item.category === presetCategory) && item.name.toLowerCase().includes(presetSearch.toLowerCase())) && <div className="preset-empty">Tidak ada preset yang cocok.</div>}
                  </div>
                  <div className="setting-row"><div><b>Effect intensity</b><span>Atur kekuatan preset</span></div><strong>{strength}%</strong></div>
                  <input className="range" type="range" min="0" max="100" value={strength} onChange={(event) => changeStrength(event.target.value)} onPointerUp={commitAdjustment} onKeyUp={commitAdjustment} />
                  <div className="range-labels"><span>Subtle</span><span>Strong</span></div>
                  <div className="divider" />
                  <div className="section-title">LIGHT & COLOR CONTROL</div>
                  {[
                    ["exposure", "Exposure", -50, 50],
                    ["contrast", "Contrast", -50, 50],
                    ["warmth", "Warmth", -50, 50],
                    ["saturation", "Saturation", -100, 100],
                  ].map(([key, label, min, max]) => <div className="mini-adjust" key={key}><div><span>{label}</span><small>{adjustments[key] > 0 ? "+" : ""}{adjustments[key]}</small></div><input aria-label={label} type="range" min={min} max={max} value={adjustments[key]} onChange={(event) => changeAdjustment(key, event.target.value)} onPointerUp={commitAdjustment} onKeyUp={commitAdjustment} /></div>)}
                  <div className="panel-bottom">
                    <div className="secure-note">♧ <span><b>Original image protected</b><small>Editing is applied to a separate preview.</small></span><span className="switch on">●</span></div>
                    <button className="apply-btn" disabled={!file || aiBusy} onClick={generateAIRelight}>{aiBusy ? "◌ Processing AI..." : "✦ Generate AI Relight"}</button>
                    <button className="outline-btn full-btn" onClick={() => { setAiResultUrl(""); notify("Preview AI dibersihkan; foto asli dipulihkan."); }}>Restore original</button>
                    <small className="ai-caption">AI requires Cloudflare account credentials configured in Vercel.</small>
                  </div>
                </>
              ) : tool === "Export" ? (
                <div className="export-panel"><h4>Export Studio</h4><p>Unduh hasil edit dalam format pilihan.</p><button className="apply-btn" onClick={() => exportImage("image/jpeg")}>Export JPEG · High Quality</button><button className="outline-btn full-btn" onClick={() => exportImage("image/png")}>Export PNG</button><button className="outline-btn full-btn" onClick={saveProject}>Save editable project</button><small>Resolusi ekspor mengikuti ukuran foto asli.</small></div>
              ) : (
                <div className="coming"><div>✦</div><h4>{tools.find((item) => item[2] === tool)?.[1]}</h4><p>Modul ini belum terhubung ke mesin AI. Panel dan proses khususnya akan diaktifkan pada tahap integrasi berikutnya.</p><button className="outline-btn" onClick={() => setTool("Relight")}>Kembali ke Relight</button></div>
              )}
            </aside>
          </div>
          <div className="bottom-note"><span>W✳ WINFOTOGRAFI EDITOR PHOTO</span><span>Local editing workspace · Desktop & Mobile</span></div>
        </section>
      </div>
      <input ref={input} type="file" accept="image/jpeg,image/png,image/webp,image/*" hidden onChange={(event) => upload(event.target.files?.[0])} />
      <input ref={projectInput} type="file" accept=".json,.winphoto.json,application/json" hidden onChange={(event) => loadProject(event.target.files?.[0])} />
      {dragging && <div className="drop-overlay">Lepaskan foto untuk mulai mengedit</div>}
      {toast && <div className="toast">✦ {toast}</div>}
    </main>
  );
}
