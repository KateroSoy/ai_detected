# AICAG - AI Content Authenticity Guard

A polished, responsive UI demo for detecting AI-generated content vs human-created content. This is a **frontend-only demo** with mock detection logic that simulates a full content authenticity verification system.

## Features

- **Multi-Content Analysis**: Support for text and image analysis (audio/video coming soon)
- **Mock Detection**: Client-side simulation of AI detection with deterministic results
- **Certificate System**: Unique certificates for each analysis with embeddable badges
- **Local History**: Persistent scan history stored in localStorage
- **Keyboard Shortcuts**: Quick access via Cmd/Ctrl+Enter (analyze) and Cmd/Ctrl+K (command palette)
- **Dark Mode**: Full support for system/light/dark themes
- **Responsive Design**: Mobile-first design that works across all devices

## Tech Stack

- **Next.js 13** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui** components
- **Lucide** icons

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the demo.

## Build

```bash
npm run build
npm run start
```

## Deploy

This project is ready to deploy to Vercel:

```bash
vercel deploy
```

## Routes

- `/` - Landing page with feature overview
- `/demo` - Main analysis interface
- `/history` - View past scans

## Key Features

### Detection Flow

1. Select content type (Text/Image)
2. Upload or paste content
3. Click "Analyze" or press Cmd/Ctrl+Enter
4. View results with confidence score and model detection
5. Generate certificate and embeddable badge
6. History automatically saved to localStorage

### Keyboard Shortcuts

- `Cmd/Ctrl+Enter` - Analyze content on active tab
- `Cmd/Ctrl+K` - Open command palette

### Mock Detection Logic

The demo uses deterministic mock detection based on content hash:
- Consistent results for the same input
- Simulates various AI models (GPT-4, Claude, Llama, DALL-E, etc.)
- Confidence scores between 63-98%
- 1.2-2.0 second analysis simulation

## Notes

- All processing happens client-side
- No data leaves your device
- History limited to 100 scans
- Mock detection only - not real AI detection

## License

Demo project - feel free to use and modify.
