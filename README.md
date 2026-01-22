# Creative Agency Automation System

This is a Next.js application built with Vanilla CSS for a premium "Glassmorphism" aesthetic.

## Setup Instructions

⚠️ **Note**: Because the development environment lacked `node/npm`, the project structure was created manually. You must install dependencies before running.

1.  **Install Dependencies**:
    ```bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    ```

2.  **Run Development Server**:
    ```bash
    npm run dev
    ```

3.  Open [http://localhost:3000](http://localhost:3000) with your browser.

## Project Structure

- `app/`: Next.js App Router pages and layouts.
- `app/globals.css`: Core design system variables and glassmorphism utilities.
- `components/`: Reusable UI components (Sidebar, Header, etc.).
- `components/project/`: Stage-specific views (CreativeView, PromptView).
- `hooks/`: Custom hooks for simulation logic.

## Features

- **Master Creative Brief**: Multi-step wizard to ingest project requirements.
- **Agent Pipeline**: Visual timeline of the AI workflow.
- **Creative Director Agent**: Visual mood board and design rule generation.
- **Prompt Engineering Agent**: Production-ready image prompts (Midjourney/DALL-E).
- **Glassmorphism UI**: High-end dark mode aesthetics.

## Tech Stack

- **Framework**: Next.js 14
- **Styling**: Vanilla CSS + CSS Variables
- **Icons**: Lucide React
