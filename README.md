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


## Cloudflare Workers AI setup

The AI Relight endpoint uses Cloudflare Workers AI model `@cf/black-forest-labs/flux-2-klein-4b`. The API token is read only by the server route at `/api/ai/relight`; it is never sent to the browser.

Add these variables in Vercel → Project Settings → Environment Variables, for Production, Preview, and Development:

- `CLOUDFLARE_ACCOUNT_ID`: your Cloudflare account ID
- `CLOUDFLARE_API_TOKEN`: an API token with Workers AI access (Workers AI Read/Write permissions as required by the account)

After adding or changing variables, redeploy the project. Do not commit real credentials to GitHub or share them in chat.

The AI endpoint accepts one image (up to 10 MB) and a prompt. The current AI Relight control sends the original uploaded image and asks the model to preserve the same people, identity, expression, pose, clothing, objects and composition while changing lighting. Generative image models can still alter details; review results before using them professionally. This is not a guaranteed face-identity lock.
