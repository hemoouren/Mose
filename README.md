
<p align="center">
  <a href="https://mose.lol">
    <img src="./.github/mose-cover.png" alt="Mose - Interactive Web Components" width="100%" />
  </a>
</p>

<h1 align="center">Mose</h1>

<p align="center">
  <strong>Beautiful interactions. Better web experiences.</strong>
</p>

<p align="center">
  100+ handcrafted, interactive and customizable web components.<br />
  Built for developers, designers, and AI builders.
</p>

<p align="center">
  <a href="https://mose.lol">Website</a> ·
  <a href="https://mose.lol">Explore Components</a> ·
  <a href="https://github.com/hemoouren/Mose/issues">Feedback</a>
</p>

<p align="center">
  <a href="https://github.com/hemoouren/Mose/stargazers">
    <img src="https://img.shields.io/github/stars/hemoouren/Mose?style=flat-square&color=bef264" alt="GitHub stars" />
  </a>
  <img src="https://img.shields.io/badge/Components-100%2B-bef264?style=flat-square" alt="Components" />
  <img src="https://img.shields.io/badge/MCP-Supported-bef264?style=flat-square" alt="MCP" />
  <a href="./LICENSE">
    <img src="https://img.shields.io/github/license/hemoouren/Mose?style=flat-square&color=bef264" alt="License" />
  </a>
</p>

---

## Live site source

The files at the repository root build and deploy [mose.lol](https://mose.lol) on Cloudflare Workers. Previous library packaging files are kept in `legacy-library/`.

```bash
npm install --ignore-scripts
node build.mjs
npx wrangler deploy
```

## What is Mose?

Mose is an open-source collection of thoughtfully designed web
components, created by a UI/UX designer who cares about motion,
interaction, and the little details that make interfaces feel alive.

From animated buttons and interactive cards to immersive backgrounds,
Mose helps you build visually distinctive web experiences.

## Showcase

https://github.com/user-attachments/assets/b6e5a7fb-0fff-4655-ad42-e4e544cc15c3

[Explore all components →](https://mose.lol)

## Why Mose?

- **100+ Interactive Components** — A growing collection of
  creative UI components and visual effects.
- **Designer-crafted** — Thoughtfully designed with attention
  to motion, aesthetics, and interaction.
- **Fully Customizable** — Adjust parameters and preview
  changes in real time.
- **Flexible Integration** — Vanilla JavaScript, React,
  and TypeScript support.
- **AI-ready** — MCP support and component-specific AI prompts.
- **Continuously Evolving** — More components, animations,
  and improvements over time.
- **Open Source** — Project code released under the MIT License.

## Getting Started

1. Visit [mose.lol](https://mose.lol).
2. Explore and preview the components.
3. Customize the parameters to fit your project.
4. Copy the code or download the component.
5. Integrate it into your website.

### Vanilla JavaScript

Each component can be used independently as a Web Component.

```html
<script src="/ui/task-card.js"></script>

<motion-task-card
  heading="Today"
  checked="1">
</motion-task-card>
```

Components use Shadow DOM to isolate their styles.

### React & TypeScript

Each component includes a React / TypeScript adapter.

```tsx
import MotionTaskCard from "./components/task-card/MotionTaskCard";

export default function Example() {
  return (
    <MotionTaskCard
      heading="Today"
      checked={1}
    />
  );
}
```

## Built for AI Workflows

Mose is designed for modern AI-assisted development.

Use component-specific AI prompts and MCP integration
to bring carefully crafted UI components into your
AI coding workflow.

## Development

Clone the repository and use Node.js 24.

```bash
git clone https://github.com/hemoouren/Mose.git
cd Mose
node build.cjs --site-only
node test-gallery.cjs
```

To generate the complete distribution package:

```bash
node build.cjs
```

## Community

Have an idea for a component?
Found a bug or want to suggest an improvement?

[Open an issue](https://github.com/hemoouren/Mose/issues).

If you enjoy Mose, consider giving this repository a star.
It helps more people discover the project.

## License

The project code is licensed under the [MIT License](./LICENSE).
Third-party assets are subject to their respective licenses.
See [NOTICES.txt](./NOTICES.txt) for details.

---

<p align="center">
  Designed with care. Built for the web.
  <br />
  <a href="https://mose.lol">mose.lol</a>
</p>
