# React App (Vite + TypeScript)

This project is pre-structured with a conventional React + TypeScript + Vite layout.

## Structure

```
react-app/
  public/
    favicon.ico
    robots.txt
  src/
    assets/
      fonts/
      icons/
      images/
    components/
    context/
    hooks/
    pages/
    routes/
    services/
    styles/
    types/
    utils/
    App.tsx
    main.tsx
    index.css
  .editorconfig
  .gitignore
  index.html
  package.json
  tsconfig.json
  tsconfig.node.json
  vite-env.d.ts
```

## Getting Started

1. Install dependencies:

```bash
cd react-app
npm install
```

2. Start the dev server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Preview the production build:

```bash
npm run preview
```

## Notes
- Uses Vite, React 18, and TypeScript.
- Aliases: `@/*` maps to `src/*`.

## JD ⇄ CV Matcher

This app includes a Compare page to paste a candidate CV and a job description and get a structured match result using a mock scoring service.

### Anthropic Integration Plan

For robustness and security, the browser will not call Anthropic directly. We'll add a small backend (or serverless function) that exposes `POST /api/compare` and holds the API key.

- Backend responsibilities:
  - Validate input and enforce rate limits
  - Call Anthropic Messages API with a strict JSON schema response
  - Translate the LLM response into the `ComparisonResult` shape
  - Return typed JSON to the client

- Client responsibilities:
  - Call `/api/compare` with `{ candidateText, jobDescriptionText }`
  - Display `overallScore`, `breakdown`, and guidance

During development, the UI uses a deterministic mock service (`src/services/matchService.ts`). Replace the call with the backend endpoint once available.
