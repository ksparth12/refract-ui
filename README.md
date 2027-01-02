<p align="center">
  <a href="https://refractui.com"><img src=".github/readme/banner.webp" width="100%" alt="Refract UI, Liquid Glass UI components for React"></a>
</p>

<p align="center">
  <a href="https://github.com/ksparth12/refract-ui/actions/workflows/ci.yml"><img src="https://github.com/ksparth12/refract-ui/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT_%2B_Commons_Clause-2563eb" alt="License: MIT with the Commons Clause"></a>
  <a href="https://github.com/ksparth12/refract-ui/stargazers"><img src="https://img.shields.io/github/stars/ksparth12/refract-ui?style=social&amp;label=Stars" alt="Stars on GitHub"></a>
  <a href="https://refractui.com/docs/installation"><img src="https://img.shields.io/badge/React-19-2563eb" alt="React 19"></a>
  <a href="https://refractui.com/docs/styling"><img src="https://img.shields.io/badge/Tailwind_CSS-v4-2563eb" alt="Tailwind CSS v4"></a>
  <a href="packages/refract-ui/API.md"><img src="https://img.shields.io/badge/written_in-TypeScript-2563eb" alt="Written in TypeScript"></a>
</p>

<p align="center">
  Buttons, menus, sheets and more, made of glass that really bends what is behind it.<br>
  Free to use, and added to your project with one command.
</p>

<p align="center">
  <a href="https://refractui.com"><b>Website</b></a> &nbsp;·&nbsp;
  <a href="https://refractui.com/components"><b>Live components</b></a> &nbsp;·&nbsp;
  <a href="https://refractui.com/docs"><b>Docs</b></a> &nbsp;·&nbsp;
  <a href="packages/refract-ui/API.md"><b>API</b></a>
</p>

<p align="center">
  <a href="https://refractui.com/docs"><img src=".github/readme/glass.webp" width="100%" alt="A slider is dragged and a switch is held. Their knobs turn to clear glass and bend what is under them."></a>
</p>

<p align="center"><img src=".github/readme/rule.webp" width="100%" alt=""></p>

## Why Refract UI

<p align="center">
  <img src=".github/readme/card-glass.webp" width="49%" alt="Glass that bends. Drawn live, like a real lens.">
  <img src=".github/readme/card-controls.webp" width="49%" alt="Real controls. Form inputs, keyboard and all.">
  <img src=".github/readme/card-look.webp" width="49%" alt="Your own look. Regular or clear, light or dark.">
  <img src=".github/readme/card-everywhere.webp" width="49%" alt="Works everywhere. Next.js, Vite, React Router.">
</p>

Browsers that can't draw the glass show softly blurred plates that work the same. People who asked their device for less motion or less transparency get calmer, more solid components.

<p align="center"><img src=".github/readme/rule.webp" width="100%" alt=""></p>

## Quick start

You need React 19, in any setup such as Next.js, Vite or React Router. The examples use Tailwind CSS. The library itself doesn't need it.

**1. Add a component.** If your project has no `components.json` yet, run `npx shadcn@latest init -d` first.

```sh
npx shadcn@latest add https://refractui.com/r/button
```

This installs the library and writes an example to `components/glass/button.tsx`. That file is yours to change.

**2. Add the styles** to your main CSS file.

```css
@import "tailwindcss";
@import "refract-ui/styles.css";
```

**3. Put one `GlassProvider` around your app,** with the photo the glass bends.

```tsx
import { GlassProvider } from "refract-ui";

<GlassProvider backdrop="/photo.jpg" className="h-dvh">
  {children}
</GlassProvider>
```

**4. Use any component.**

```tsx
import { Button, Card, Slider, Switch } from "refract-ui";

<Card heading="Living room" description="Nothing is playing">
  <Slider label="Volume" defaultValue={60} showValue />
  <Switch defaultChecked>Warm light</Switch>
  <Button variant="prominent">Play</Button>
</Card>
```

> [!IMPORTANT]
> Don't run an npm install for `refract-ui` by name. On npm, that name belongs to another project. Use the command above.

The [installation guide](https://refractui.com/docs/installation) has more, also for projects without the shadcn CLI or Tailwind CSS.

<p align="center"><img src=".github/readme/rule.webp" width="100%" alt=""></p>

## Components

<p align="center">
  <a href="https://refractui.com/components/tab-bar"><img src=".github/readme/clip-tab-bar.webp" width="49%" alt="Tab bar: a drop of glass is dragged from tab to tab"></a>
  <a href="https://refractui.com/components/expanding-panel"><img src=".github/readme/clip-expanding-panel.webp" width="49%" alt="Expanding panel: a small button grows into a music player"></a>
  <a href="https://refractui.com/components/dropdown-menu"><img src=".github/readme/clip-dropdown-menu.webp" width="49%" alt="Dropdown menu: a glass menu opens out of its button"></a>
  <a href="https://refractui.com/components/date-picker"><img src=".github/readme/clip-date-picker.webp" width="49%" alt="Date picker: a glass calendar opens over maple leaves"></a>
  <a href="https://refractui.com/components/segmented-control"><img src=".github/readme/clip-segmented-control.webp" width="49%" alt="Segmented control: the glass thumb is dragged between day, week and month"></a>
  <a href="https://refractui.com/components/toast"><img src=".github/readme/clip-toast.webp" width="49%" alt="Toast: glass messages slide in over koi"></a>
</p>

Each one has its own page with a live example, its code and its command.

| Group | Components |
| --- | --- |
| **Foundations** | [Card](https://refractui.com/components/card), [Glass text](https://refractui.com/components/glass-text), [Expanding panel](https://refractui.com/components/expanding-panel), [Accordion](https://refractui.com/components/accordion), [Progress bar](https://refractui.com/components/progress-bar), [Compare slider](https://refractui.com/components/compare-slider) |
| **Inputs** | [Button](https://refractui.com/components/button), [Floating action button](https://refractui.com/components/floating-action-button), [Checkbox and radio](https://refractui.com/components/checkbox), [Switch](https://refractui.com/components/switch), [Slider](https://refractui.com/components/slider), [Slide to confirm](https://refractui.com/components/slide-to-confirm), [Star rating](https://refractui.com/components/star-rating), [Number input](https://refractui.com/components/number-input), [Segmented control](https://refractui.com/components/segmented-control), [Select](https://refractui.com/components/select), [Combobox](https://refractui.com/components/combobox), [Date picker](https://refractui.com/components/date-picker), [Color picker](https://refractui.com/components/color-picker), [Text input](https://refractui.com/components/text-input), [OTP input](https://refractui.com/components/otp-input), [Search bar](https://refractui.com/components/search-bar) |
| **Navigation** | [Tab bar](https://refractui.com/components/tab-bar), [Tabs](https://refractui.com/components/tabs), [Toolbar](https://refractui.com/components/toolbar), [Sidebar](https://refractui.com/components/sidebar), [Dock](https://refractui.com/components/dock) |
| **Overlays** | [Command palette](https://refractui.com/components/command-palette), [Dropdown menu](https://refractui.com/components/dropdown-menu), [Context menu](https://refractui.com/components/context-menu), [Tooltip](https://refractui.com/components/tooltip), [Hover card](https://refractui.com/components/hover-card), [Popover](https://refractui.com/components/popover), [Dialog](https://refractui.com/components/dialog), [Drawer](https://refractui.com/components/drawer), [Bottom sheet](https://refractui.com/components/bottom-sheet), [Toast](https://refractui.com/components/toast) |

<p align="center"><img src=".github/readme/rule.webp" width="100%" alt=""></p>

## Sponsors

<p align="center">
  <a href="https://ui.wensity.com"><img src=".github/readme/sponsor-wensity.webp" width="72" height="72" align="absmiddle" alt=""></a>&nbsp;&nbsp;&nbsp;<a href="https://ui.wensity.com"><b>Wensity UI</b></a> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://skimbly.com"><img src=".github/readme/sponsor-skimbly.svg" width="72" height="72" align="absmiddle" alt=""></a>&nbsp;&nbsp;&nbsp;<a href="https://skimbly.com"><b>Skimbly</b></a>
</p>

<p align="center">
  <br>
  <a href="https://ranky.dev"><img src=".github/readme/sponsor-ranky.svg" width="32" height="32" align="absmiddle" alt=""></a>&nbsp;&nbsp;<a href="https://ranky.dev">Ranky</a> &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://doblique.com"><img src=".github/readme/sponsor-doblique.svg" width="32" height="32" align="absmiddle" alt=""></a>&nbsp;&nbsp;<a href="https://doblique.com">Doblique</a> &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://layro.dev"><img src=".github/readme/sponsor-layro.svg" width="32" height="32" align="absmiddle" alt=""></a>&nbsp;&nbsp;<a href="https://layro.dev">Layro</a>
</p>

<p align="center">
  <br>
  Want your logo here? <a href="https://refractui.com/sponsors">See how it works</a> or write to <a href="mailto:hello@refractui.com?subject=Sponsoring%20Refract%20UI">hello@refractui.com</a>.
</p>

<p align="center"><img src=".github/readme/rule.webp" width="100%" alt=""></p>

## For AI coding tools

Point your tool to [refractui.com/llms.txt](https://refractui.com/llms.txt). It lists every component with its command. Any page is also there as Markdown: add `.md` to its address.

## Development

<details>
<summary>Run the site on your computer</summary>

<br>

Requires Node.js 22.22 or later.

```sh
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the local dev server |
| `npm run typecheck` | Generate types and run TypeScript |
| `npm run pack:lib` | Pack the library into `public`, where the command above gets it |
| `npm run seo` | Check the running site as search engines and AI tools see it, and date the pages that changed |
| `npm run indexnow` | Tell search engines which pages are new, once the site is live |
| `npm run preview` | Build everything and preview in the Workers runtime |
| `npm run deploy` | Build and deploy to Cloudflare |

The site is in `app`. The library is in `packages/refract-ui`, ready built.

</details>

## License

Free to use, with the source of the site and the ready-built library here to see. It is not open source: reselling it is not allowed.

- **Use it** in your own, your employer's and your clients' websites and apps, paid ones too. No visible credit needed.
- **Don't sell it**, not the library or its glass engine, changed or not.
- **Give credit if you republish it.** A library, kit or template with its code in it must show `Uses Refract UI by Parth Sharma (https://refractui.com)` in its README and on its website.

The [license](LICENSE) has the exact terms: MIT with the Commons Clause and a credit condition.

<p align="center">
  <br>
  Made by Parth Sharma &nbsp;·&nbsp; <a href="mailto:hello@refractui.com">hello@refractui.com</a> &nbsp;·&nbsp; <a href="https://buymeacoffee.com/ksparth12">Buy me a coffee</a>
</p>
