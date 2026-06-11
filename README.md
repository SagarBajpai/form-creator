# Keychain

A modern form builder built with React, TypeScript, and Vite.

## Tech Stack

- React
- TypeScript
- Vite
- ESLint

## Getting Started

```bash
npm install
npm run dev
```

## Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run lint     # Run linting
npm run preview  # Preview production build
```

## Project Status

This repository is under active development. Additional documentation covering architecture, design decisions, state management, testing strategy, and performance optimizations will be added as the project evolves.

Builder Mode
────────────

Create Fields
↓

FormTemplate
↓

Save To localStorage

Fill Mode
─────────

Load FormTemplate
↓

Render Fields
↓

Evaluate Conditions
↓

Compute Runtime State
↓

Validate
↓

Save FormResponse

Responses
─────────

FormResponse[]
↓

Generate PDF
