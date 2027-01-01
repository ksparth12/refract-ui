# Refract UI: notes for whoever works on it

A Liquid Glass component library for React and its site, https://refractui.com. `README.md` explains what it is and lists the commands.

- `app`: the site (React Router, rendered on the server). `workers`: the Cloudflare Worker around it.
- `app/previews`: one file for each component's example, and `index.ts`, the list that everything else is made from.
- `packages/refract-ui`: the library, ready built in `dist`. Its source isn't in this repository. Where it is missing, `npm run build` uses `dist` as it is.

## When a component is added

1. **Example:** add `app/previews/<id>.tsx`, with a default export.
2. **List:** add it to its group in `app/previews/index.ts`. The comments there give the length of each text. Its page, the sitemap, the shadcn command, the search and every number of components on the site follow from this list. Never write that number by hand.
3. **Reference:** if the library got a new component, describe its props in `packages/refract-ui/API.md`.
4. **README:** add it to the table under "Components".
5. **Picture for shared links:** run `npm run share -- <id>` with the site running (`npm run dev`). It also retakes the picture of all components, which shows their number. If the component has to be opened first or needs a wider window, say so in `OPEN` or `WIDTHS` in `scripts/share.mjs`. Look at the picture afterwards.
6. **Check:** run `npm run seo` with the site running. It finds a component that is missing from the README, texts of the wrong length and broken links, and dates the pages that changed.
7. **By hand, by the owner:** the number of components in the description of the GitHub repository. Remind them, with the new number.
8. **Once it is live:** `npm run indexnow` tells search engines about the new page.

When one is removed or gets another id, do the same, delete its picture in `public/share`, and run `npm run share -- components`.

## When a sponsor is added

Add it to `app/sponsors.tsx`. The home page, `/sponsors`, the page of all components and the page of each component follow from that list. There are two plans, gold and silver (`PLANS`). Gold is on every page and has five places (`MOST`). Silver is only on the home page, `/sponsors` and in the README, there with a smaller icon. What each plan gets is in `PLACES` in `app/routes/sponsors.tsx`. Remind the owner of the shout-out on X, which both get. Add it to "Sponsors" in `README.md` too, with its icon in `.github/readme`, the same for light and dark. Then run `npm run seo` with the site running.

## When the library changes

- Raise `version` in `packages/refract-ui/package.json`, then run `npm install --package-lock-only`. Never change a version that is already online: projects that have installed it know its checksum, and their next install would fail.
- Keep the package of every version that was online: save it from `https://refractui.com/refract-ui-<version>.tgz` to `public` and add a line for it in `.gitignore`, as for 0.1.0.
- Run `npm run build` before committing, so that `dist` is up to date.

## Text

- Simple words and short sentences. No long dashes.
- Page titles start with what people search for and end with `| Refract UI`.
- Refract UI is free to use, but don't call it open source: the license is MIT with the Commons Clause and a credit condition.
- Never tell anyone to run `npm install refract-ui`: on npm, that name belongs to another project.

## Before a push or a deploy

- Ask the owner first, each time.
- Run `npm run build`, `npm run typecheck`, `npm test` and `npm run seo`. GitHub runs the build and the type check again on each push (`.github/workflows/ci.yml`).
- `npm run deploy` builds the site and puts it online. It signs in with what `.env` holds. Never print or commit that file.
- Visits are counted by the owner's Plausible through this site's own Worker (`app/visits.ts`, `workers/visits.ts`). It has to pass on the visitor's address in `X-Plausible-IP`. Without it, everyone is one visitor from the wrong country with an endless visit. Copied install commands are counted as the goal "Copy command", for the page of the component.
- The number of stars comes from GitHub by itself (`workers/stars.ts`). The Worker asks with the secret `GITHUB_TOKEN`, which `npm run secret` sends there from `.env`. Without it, or once it has expired, the number comes from GitHub's page.
- The list of AI crawlers in `app/routes/robots.ts` has a twin: a firewall rule at Cloudflare. Change both.
