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
  { name: "Original", filter: "none" },
  { name: "Golden Hour", filter: "sepia(.2) saturate(1.18) brightness(1.05)" },
  { name: "Film Flash", filter: "contrast(1.16) saturate(.9) brightness(1.08)" },
  { name: "Moody Low-Key", filter: "brightness(.78) contrast(1.22) saturate(.82)" },
  { name: "Softbox Studio", filter: "brightness(1.1) contrast(.94) saturate(1.03)" },
  { name: "Editorial", filter: "contrast(1.18) saturate(1.08)" },
  { name: "Cool Cinema", filter: "hue-rotate(8deg) saturate(.82) contrast(1.06)" },
  { name: "Warm Wedding", filter: "sepia(.13) saturate(1.1) brightness(1.04)" },
];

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
    notify("Mengirim foto ke FLUX.2 Klein 4B...");
    try {
      const form = new FormData();
      form.append("image", file, file.name || "photo.jpg");
      const stylePrompts = {
        "Original": "professionally relight this exact photograph with balanced natural studio lighting",
        "Golden Hour": "warm cinematic golden hour lighting, soft sunlight, natural realistic skin tones",
        "Film Flash": "premium direct on-camera editorial flash photography, crisp highlights, natural skin texture",
        "Moody Low-Key": "moody low-key cinematic lighting, controlled shadows, preserve facial detail",
        "Softbox Studio": "softbox studio portrait lighting, soft flattering light, even exposure",
        "Editorial": "high-end fashion editorial lighting, refined contrast, realistic photographic finish",
        "Cool Cinema": "cool cinematic lighting, subtle blue ambience, natural realistic skin tones",
        "Warm Wedding": "romantic warm wedding photography lighting, soft highlights, elegant natural skin tones",
      };
      const prompt = `Edit the supplied photograph, do not create a new scene. ${stylePrompts[look] || stylePrompts.Original}. Preserve the same people, facial identity, face shape, expression, pose, clothing, objects, composition and background. Do not beautify or alter identity. Only improve lighting and photographic color. Photorealistic result.`;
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
                  <div className="section-title">SIGNATURE PRESETS <span>8 LOOKS</span></div>
                  <div className="preset-grid">
                    {looks.map((item, index) => <button key={item.name} onClick={() => applyPreset(item.name)} className={look === item.name ? "preset active" : "preset"}><div className={`preset-thumb thumb${index}`}>{url && <img src={url} alt="" /> }<span>{["◌", "☀", "▧", "◐", "✧", "◈", "◍", "♡"][index]}</span></div><b>{item.name}</b></button>)}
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
