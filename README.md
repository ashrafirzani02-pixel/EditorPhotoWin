# Winfotografi Editor Photo

Professional photo editing workspace by Winfotografi.

## Stack
- Next.js 15.5.29
- React 18
- Responsive desktop and mobile interface

## Run locally
```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy
Import this repository into Vercel. Framework preset: Next.js. Build command: `npm run build`.

## Current editor features
- Responsive workspace for desktop and mobile
- Drag-and-drop image upload (JPG, PNG, WEBP; up to 25 MB)
- Eight editable preset looks: Original, Golden Hour, Film Flash, Moody Low-Key, Softbox Studio, Editorial, Cool Cinema and Warm Wedding
- Effect intensity control
- Exposure, contrast, warmth and saturation controls
- Original-versus-edit preview
- Zoom controls
- Undo and redo for committed edit steps
- Export edited image to JPEG or PNG at the source image dimensions
- Save and reopen an editable `.winphoto.json` project file
- Export Studio panel and responsive tool navigation

## Processing and privacy notes
The current preset and adjustment engine runs in the browser. The original image is not uploaded to an AI service by these editing controls. A saved project file embeds a resized copy of the source image and edit settings; keep that file private like any other photo.

AI Relight generation, AI Retouch, Face Lock, Makeup Studio, background replacement, and other AI-powered operations are not yet connected to an inference backend. Those features require an AI provider, server-side API credentials, and dedicated image-processing workflows. The menu labels are navigation placeholders until those integrations are completed.
