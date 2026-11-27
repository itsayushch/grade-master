# GradeMaster BS

A grade calculator, eligibility checker, and target score predictor for **IIT Madras BS in Data Science** and **BS in Electronic Systems** courses.

## Features

- **Multi-Program & Level Support**: Covers Foundation, Diploma (Programming, Data Science, Electronic Systems), and Degree level courses across both `BS_DS` and `BS_ES`.
- **Target Score Predictor**: Leave the End Term score blank to see the minimum End Term marks needed for grades `S` through `E` at a glance, along with Quiz 2 what-if scenarios.
- **Final Grade Calculator**: Enter your End Term score to calculate total marks (`T`), letter grade, grade points, bonus additions, and an itemized formula breakdown highlighting the winning formula branch.
- **Eligibility Verification**: Surfaces course-specific eligibility rules and warnings (such as minimum quiz/OPPE/End Term requirements).
- **Responsive & Persistent UI**: Built with `shadcn/ui` and Tailwind CSS, featuring synchronized numeric inputs and sliders, dark/light theme toggle (dark by default), a sticky mobile live-summary bar, and automatic `localStorage` persistence.

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **UI**: [React 19](https://react.dev/), [Tailwind CSS v4](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/), [Lucide Icons](https://lucide.dev/)
- **Language & Tooling**: TypeScript, ESLint, [Bun](https://bun.sh/)

## Project Structure

```text
├── app/
│   ├── globals.css          # Tailwind v4 setup and light/dark OKLCH theme tokens
│   ├── layout.tsx           # Root layout, Geist fonts, metadata, TooltipProvider
│   └── page.tsx             # Dynamic client entry point
├── components/
│   ├── GradeCalculatorApp.tsx
│   └── ui/                  # shadcn/ui primitives
└── lib/
    ├── courses-data.ts      # Course schemas, components, formulas, eligibility rules
    ├── grading-engine.ts    # Grade scale & End Term target prediction logic
    └── utils.ts             # Class name helpers
```

## Getting Started

Install dependencies and start the development server:

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

| Command | Description |
| --- | --- |
| `bun run dev` | Start the Next.js development server |
| `bun run build` | Build the production bundle |
| `bun run start` | Start the production server |
| `bun run lint` | Run ESLint |

## Disclaimer & Credits

Calculations are based on the official IITM BS Grading Document.

Built by **Ayush Chowdhury**.
