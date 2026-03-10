# Tuwaiq AI Skills — Knowledge Base System

This repo is a system for organizing developer knowledge. Users create concept files in `concepts/` following a consistent format.

## Structure
- `concepts/` — All knowledge, organized by category (e.g., `concepts/react/`, `concepts/dotnet/`)
- `concepts/CONCEPT-TEMPLATE.md` — Format for new concepts
- `concepts/CATEGORY-TEMPLATE.md` — Format for new categories
- `concepts/_examples/` — Sample concepts showing the format
- `docs/index.html` — HTML viewer for browsing concepts in a browser
- `setup.md` — How to set up your own knowledge base

## Concept Format
Every concept file has these sections:
1. **What Is It?** — Plain explanation
2. **Old Way vs New Way** — Comparison table
3. **Real Code Example** — Working code from a real project
4. **How It Works** — Numbered steps
5. **Common Mistakes** — Pitfalls and fixes
6. **Checklist** — Self-assessment

## Rules
- TEACH, don't just do — explain the WHY before writing code
- Use real code examples, not toy examples
- When referencing a concept, link to the actual file
- Each category has a README.md with its learning path
