# IoT Sensor Dashboard

## Tech Stack

- React 19 + TypeScript
- Vite 7
- Tailwind CSS 4
- Framer Motion (animations)
- Radix UI (accessible components)
- Lucide React (icons)

## Prerequisites

- Node.js 18+
- WebSocket server running on `ws://localhost:5001`

## Installation

```bash
npm install
```

## Configuration

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Adjust the WebSocket URL if needed:

```
VITE_WS_URL=ws://localhost:5001
```

## Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build

```bash
npm run build
```

## Linting

```bash
npm run lint
```
