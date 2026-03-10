# Tuwaiq AI Skills

**A system for organizing developer knowledge that any AI tool can understand.**

You learn things every day — new patterns, new tools, new ways of doing things. But where do you put that knowledge so you (and your AI tools) can actually find and use it later?

Tuwaiq AI Skills is a methodology + starter kit for building your own portable developer knowledge base.

## The Problem

- You learn something → it's lost in chat history
- You start a new project → you re-explain the same patterns to your AI tool
- You switch between AI tools → each one starts from zero
- You want to share knowledge → it's scattered across notes, bookmarks, and memory

## The Solution

One repo, one format, works everywhere:

```
your-knowledge-base/
├── concepts/
│   ├── your-topic/           # e.g., dotnet/, react/, devops/, python/
│   │   ├── README.md         # Learning path for this topic
│   │   ├── 01-first-thing.md
│   │   ├── 02-second-thing.md
│   │   └── ...
│   └── another-topic/
├── docs/                     # HTML viewer (browse in browser)
│   └── index.html
├── CLAUDE.md                 # Claude Code reads this automatically
├── .cursorrules              # Cursor reads this automatically
└── .github/
    └── copilot-instructions.md  # Copilot reads this automatically
```

## The Format

Every concept file follows the same structure so AI tools can parse it consistently:

```markdown
# 01 - Concept Name

## What Is It?
One paragraph explanation.

## Old Way vs New Way
| Old Way | New Way |
|---------|---------|
| ...     | ...     |

## Real Code Example
Actual working code — not hello-world.

## How It Works (Step by Step)
1. Step one
2. Step two

## Common Mistakes
What to watch out for.

## Checklist
- [ ] I understand what this does
- [ ] I can explain it simply
- [ ] I've used it in real code
```

This format works because:
- **AI tools** can find answers fast (consistent headings = easy to search)
- **Humans** can skim quickly (Old Way vs New Way is instant context)
- **Learning sticks** (checklists force you to verify understanding)

## Quick Start

### 1. Clone this repo

```bash
git clone https://github.com/developzone5/tuwaiq-ai-skills.git my-knowledge-base
cd my-knowledge-base
```

### 2. Create your first category

```bash
mkdir concepts/react  # or dotnet, python, devops, whatever you're learning
```

### 3. Copy the concept template

```bash
cp concepts/CONCEPT-TEMPLATE.md concepts/react/01-components.md
```

### 4. Write your first concept

Open `concepts/react/01-components.md` and fill it in. Use the `_examples/` folder for reference.

### 5. Point your AI tool

- **Claude Code**: Already configured via `CLAUDE.md` at root
- **Cursor**: Already configured via `.cursorrules` at root
- **Copilot**: Already configured via `.github/copilot-instructions.md`
- **ChatGPT**: Copy contents of any concept file into your conversation

### 6. Browse visually

Open `docs/index.html` in your browser for a searchable concept viewer with dark mode and progress tracking.

## How It Works With AI Tools

When you add `CLAUDE.md` (or `.cursorrules`, etc.) to a project, your AI tool knows:
- Where to find your concepts
- What format they're in
- How to teach you (explain, don't just write code)

Example — in any project's `CLAUDE.md`:
```markdown
## Knowledge Base
Concepts are at: /path/to/my-knowledge-base/concepts/
Read concept-index in each category's README.md to find relevant topics.
```

Now when you ask your AI "how does JWT auth work?", it can reference YOUR notes with YOUR examples instead of giving generic answers.

## Customization

### Add a new category
1. `mkdir concepts/python`
2. Copy `concepts/CATEGORY-TEMPLATE.md` → `concepts/python/README.md`
3. Start adding numbered concept files

### Add a new concept
1. Copy `concepts/CONCEPT-TEMPLATE.md` → `concepts/python/01-topic.md`
2. Fill in the sections
3. Optionally add an HTML page in `docs/`

### Connect to another project
Add to that project's `CLAUDE.md` / `.cursorrules`:
```
Knowledge base: /path/to/this/repo/concepts/
```

## Examples

The `concepts/_examples/` folder has 2 sample concepts showing the format:
- `01-example-backend.md` — A backend concept (dependency injection)
- `01-example-frontend.md` — A frontend concept (state management)

These show what a well-written concept looks like. Delete them once you've written your own.

## Philosophy

- **TEACH, don't just do** — AI should explain WHY, not just write code
- **Real code > toy code** — Use examples from actual projects
- **Old Way vs New Way** — Context makes concepts stick
- **Checklists** — If you can't check it off, you haven't learned it
- **One repo, all tools** — Same knowledge works in Claude, Cursor, Copilot, ChatGPT

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## باللغة العربية

نظام لتنظيم معرفتك البرمجية بحيث أي أداة ذكاء اصطناعي تقدر تفهمها.

- استنسخ الريبو
- أنشئ مجلد لكل تقنية تتعلمها (`concepts/python/` مثلاً)
- انسخ القالب واكتب مفاهيمك
- افتح الريبو في Claude Code أو Cursor — الأداة تقرأ ملفاتك تلقائياً

كل ملف مفهوم يتبع نفس الهيكل: **ما هو؟ → الطريقة القديمة vs الجديدة → كود حقيقي → خطوات → أخطاء شائعة → تشيكلست**

## License

[MIT](LICENSE)
