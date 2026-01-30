## Project Summary
EcoLife is a student-centric web application designed to measure, track, and help reduce students' daily carbon footprint. It features deterministic carbon calculations for transport, electricity, food, and water, supplemented by AI for parsing miscellaneous activities and providing personalized insights.

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Database/Auth**: Supabase
- **Charts**: Recharts
- **AI**: OpenAI/Anthropic (via Next.js API)
- **State Management**: React Hooks

## Architecture
- `src/app`: Next.js pages and API routes
- `src/components`: UI components (including Shadcn UI)
- `src/lib`: Core logic, constants, and utilities
  - `src/lib/calculations.ts`: Deterministic calculation engine
  - `src/lib/constants.json`: Emission factors for India
- `src/hooks`: Custom React hooks

## User Preferences
- No comments unless requested
- Deterministic calculations for core modules
- Academic transparency in assumptions

## Project Guidelines
- All carbon calculations must be deterministic and based on the provided JSON emission factors.
- AI should only be used for assistive tasks (parsing misc activities, explaining results).
- AI Architecture: Downstream only. Deterministic Calculator -> Stored Results -> AI (Read-Only).
- AI MUST: Explain results, answer "why", suggest reductions, compare categories, explain trends.
- AI MUST NOT: Recalculate emissions, invent numbers, or modify stored results.
- Ensure high accessibility and mobile-responsive design for students.

## Common Patterns
- Use Shadcn UI for standard components.
- Use Recharts for data visualization (Pie charts for breakdown, Bar charts for trends).
- Use Framer Motion for multi-step form transitions.
- API routes in `src/app/api` for AI chat and parsing.
- Deterministic calculation engine in `src/lib/calculations.ts` using `src/lib/constants.json`.
- Supabase for Auth and persistent storage of daily logs.
- AI Payload Contract: AI receives structured JSON including totals, breakdown, percentages, highest category, and assumptions.
- AI System Prompt: Locked into "Explainer Mode" with strict rules against computation.
