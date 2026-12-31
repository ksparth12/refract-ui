# Refract UI

A Liquid Glass UI component library for React. [refractui.com](https://refractui.com)

## Add a component

```sh
npx shadcn@latest add https://refractui.com/r/button
```

This writes an example to `components/glass/button.tsx` and installs the library. Every component's page has its own command, and [refractui.com/llms.txt](https://refractui.com/llms.txt) lists them for coding agents. Don't install `refract-ui` from npm: that name belongs to another project there.

Add the styles to your CSS:

```css
@import "tailwindcss";
@import "refract-ui/styles.css";
```

Then put your app inside one `GlassProvider`, with the picture the glass shall bend:

```tsx
import { GlassProvider } from "refract-ui";

<GlassProvider backdrop="/photo.jpg">{children}</GlassProvider>
```

## Development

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

Every component and its props are in [API.md](packages/refract-ui/API.md).

## License

Refract UI is free to use. It is not open source: the library comes ready built, and reselling it is not allowed.

- **Use it** in your own, your employer's and your clients' websites and apps, paid ones too. No visible credit needed.
- **Don't sell it.** Not the library or its glass engine, changed or not.
- **Give credit if you republish it.** A library, kit or template with its code in it must show `Uses Refract UI by Parth Sharma (https://refractui.com)` in its README and on its website.

The [license](LICENSE) has the exact terms: MIT with the Commons Clause and a credit condition.
