# Contributing

## Adding a New Concept

1. **Pick a category** — Find or create a folder in `concepts/` (e.g., `concepts/python/`)
2. **Copy the template** — `cp concepts/CONCEPT-TEMPLATE.md concepts/python/01-your-topic.md`
3. **Fill in every section** — Don't skip Old Way vs New Way or the Checklist
4. **Use real code** — Paste from a real project, not made-up examples
5. **Update the category README** — Add your concept to the learning path table

## Adding a New Category

1. `mkdir concepts/your-category`
2. `cp concepts/CATEGORY-TEMPLATE.md concepts/your-category/README.md`
3. Edit the README with your category's learning path
4. Start adding numbered concept files

## Naming Convention

- Files: `##-topic-name.md` (e.g., `01-controllers.md`, `14-caching.md`)
- Lowercase with hyphens
- Numbers set the suggested reading order

## Quality Checklist

Before submitting:
- [ ] Every section of the template is filled in
- [ ] Code examples are from real projects (not hello-world)
- [ ] Old Way vs New Way table has at least 3 rows
- [ ] Checklist has at least 4 items
- [ ] Common Mistakes has at least 2 entries
