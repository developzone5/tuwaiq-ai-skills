# Setup Guide

Step-by-step instructions to set up your own knowledge base using the Tuwaiq AI Skills system.

## Step 1: Clone or Fork

```bash
# Option A: Clone (for personal use)
git clone https://github.com/YOUR_USERNAME/tuwaiq-ai-skills.git my-skills
cd my-skills

# Option B: Fork on GitHub (if you want to contribute back)
# Click "Fork" on GitHub, then clone your fork
```

## Step 2: Plan Your Categories

Think about what you're learning or working with. Each category gets its own folder:

```
concepts/
├── dotnet/          # .NET / C# patterns
├── react/           # React / TypeScript
├── python/          # Python
├── devops/          # Docker, CI/CD, cloud
├── databases/       # SQL, Redis, Elasticsearch
├── security/        # Auth, encryption, OWASP
└── anything-else/
```

Create folders for the topics you care about:
```bash
mkdir concepts/dotnet concepts/react
```

## Step 3: Create Category READMEs

Each category needs a `README.md` that serves as the learning path:

```bash
cp concepts/CATEGORY-TEMPLATE.md concepts/dotnet/README.md
cp concepts/CATEGORY-TEMPLATE.md concepts/react/README.md
```

Edit each README to list the concepts you plan to cover.

## Step 4: Write Concepts

```bash
cp concepts/CONCEPT-TEMPLATE.md concepts/dotnet/01-controllers.md
```

Fill in each section. Tips:
- **Start with "What Is It?"** — force yourself to explain simply
- **Old Way vs New Way** — this is the most valuable section for AI tools
- **Real code** — paste from your actual project, not invented examples
- **Checklist** — be honest about what you actually understand

## Step 5: Configure AI Tools

The root files (`CLAUDE.md`, `.cursorrules`, `.github/copilot-instructions.md`) are pre-configured to point to `concepts/`. Just update them with your category names.

For **other projects** that should reference this knowledge base, add to their AI config:

```markdown
## Knowledge Base
Reference: /absolute/path/to/my-skills/concepts/
Format: Each concept has What/OldVsNew/Code/Steps/Mistakes/Checklist sections
```

## Step 6: Set Up the HTML Viewer (Optional)

The `docs/index.html` file provides a browser-based viewer. To use it:

1. Open `docs/index.html` in your browser
2. It auto-discovers concept files based on the configured categories
3. Features: search, dark mode, progress tracking (via localStorage)

To add your categories to the viewer, edit the category configuration in `docs/index.html`.

## Step 7: Build the Habit

The system only works if you use it:

1. **Learn something new** → Write a concept file immediately
2. **Solve a hard bug** → Document the pattern in a concept
3. **Start a new project** → Point its AI config at your knowledge base
4. **Review weekly** → Go through checklists, update what you've mastered

## Folder Structure Reference

```
my-skills/
├── README.md                    # What this is (you can customize)
├── setup.md                     # This file (delete after setup)
├── CLAUDE.md                    # Claude Code auto-reads this
├── .cursorrules                 # Cursor auto-reads this
├── .github/
│   └── copilot-instructions.md  # Copilot auto-reads this
├── .gitignore
├── LICENSE
├── CONTRIBUTING.md
├── concepts/
│   ├── CONCEPT-TEMPLATE.md      # Copy this for each new concept
│   ├── CATEGORY-TEMPLATE.md     # Copy this for each new category
│   ├── _examples/               # Sample concepts (delete when ready)
│   │   ├── 01-example-backend.md
│   │   └── 01-example-frontend.md
│   ├── your-category/
│   │   ├── README.md            # Learning path + index
│   │   ├── 01-first-concept.md
│   │   ├── 02-second-concept.md
│   │   └── ...
│   └── another-category/
│       └── ...
└── docs/
    ├── index.html               # HTML viewer
    └── shared/                  # CSS + JS
```
