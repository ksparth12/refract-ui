# API

One import for the components, one for the styles:

```tsx
import { Button, Card, GlassProvider } from "refract-ui";
import "refract-ui/styles.css";

<GlassProvider backdrop="/photo.jpg">
	<Card heading="Koi pond"><Button>Open</Button></Card>
</GlassProvider>;
```

## Rules that hold everywhere

| | |
|---|---|
| **State** | Every value works controlled and uncontrolled: `value` / `defaultValue` / `onValueChange`, `checked` / `defaultChecked` / `onCheckedChange`, `open` / `defaultOpen` / `onOpenChange`. Callbacks get the value, never an event. |
| **Native props** | All native props and the `ref` go to the element that has the focus and the form value (the `<input>` of a switch, the `<button>` of a button). `className` and `style` go to the outermost element. |
| **Forms** | Controls are real inputs with `name`, `form`, `required` and `disabled`. An uncontrolled one goes back to its first value on form reset. |
| **Names** | A visible label is `children` for a switch, checkbox or radio and `label` for fields and groups. Without one, give `aria-label` or `aria-labelledby`. |
| **States** | `disabled`, `readOnly`, `invalid`. Read-only controls keep focus and are read out, but don't change. |
| **Material** | `material="regular" \| "clear"` on every piece of glass. Left out, it is the provider's. |
| **Element** | `render={<a href="/x" />}` changes the element of a button, menu item or tab bar item, for links and routers. |
| **On glass** | Glass doesn't lie on glass. Inside a card, menu or panel, buttons, segmented controls and number fields turn flat by themselves. Outside, they bring their own glass, so that their labels can be read on a photo. |
| **Styling** | All rules are in the cascade layer `components`, so utility classes and your own unlayered rules win. Colors and sizes are custom properties, listed at the end. A corner radius set in CSS is followed by the glass. |
| **Languages** | Layouts, drags and arrow keys follow `dir`. |
| **Server** | Everything renders on the server, looks finished without JavaScript, and becomes glass in the browser. |
| **Preferences** | Less motion: state changes happen at once. Less transparency: nearly solid plates, white or dark gray with a hint of the photo. Forced colors: system colors and outlines. No WebGL 2: blurred plates with the same layout. |

Shared types: `Material = "regular" | "clear"`, `Tone = "neutral" | "accent" | "danger"`, `Size = "small" | "regular" | "large"`.

## GlassProvider

The area whose background the glass bends. Put one around the page, or several around separate areas.

| prop | type | |
|---|---|---|
| `backdrop` | `string` | URL of the picture behind everything. A new one fades in once it has loaded, and only the latest counts, so you can give a tiny version first and then the full one. Without it the glass lies over the page itself, and the browser supplies what is behind. |
| `backdropCrossOrigin` | `"anonymous" \| "use-credentials"` | For a picture from another site that allows it. If its pixels can't be read, the glass falls back to lying over the page. |
| `material` | `Material` | Default `"regular"`. |
| `theme` | `"auto" \| "light" \| "dark"` | `auto` follows the page: a `dark` class or `data-theme="dark"` above it, otherwise the CSS `color-scheme`. |
| `lightAngle` | `number` | Where the light comes from, in degrees clockwise from the top. Default `0`. |
| `overlays` | `"page" \| "area"` | Where dialogs, sheets, lists and messages may go. `page`, the default: the whole window. `area`: only this element. |

**Overlays in an area.** With `overlays="area"`, everything that opens stays in the provider and is cut off at its rounded corners. Sizes, places, detents, drags and the choice between phone and desktop follow its box instead of the window. Give it a size of its own, and don't let it scroll itself; put a scroller inside.

- When a dialog is open, the rest of the area is `inert`, and the page around it isn't: something that covers a part of a page must not lock the rest. So the dialog doesn't claim `aria-modal`, the page still scrolls, and Tab goes on from its last control to the page.
- Escape counts when the focus is in the area, or nowhere. A press on the page around closes menus and lists and still does what it was meant to do; dialogs stay.
- If only a part of the area can be seen, menus and lists open in that part, unless it is too small for them. Once open they scroll with the page.
- The key of a command palette works while the focus or the pointer is in the area, so the page can have a palette of its own.

A provider without `backdrop` inside another one shares its picture and changes only `material`.

`useGlass()` returns `{ dark, material }`.

## Foundations

**Card** `heading`, `headingLevel` (2), `description`, `actions`, `material`. A `div`.

**DisplayText** `children: string | number`, `glyphs` (characters that may come later, made ready in advance, such as `"0123456789:"`), `material`. A `span`; size and weight come from CSS. The words stay real text.

**ExpandingPanel** `open…`, `compact` (what the small control shows), `label` (name of the control and the panel), `align` (`"auto" | "start" | "center" | "end"`), `children: ReactNode | ({ close }) => ReactNode`.

**Accordion** `type` (`"single" | "multiple"`), `value…` (`string | null` or `string[]`), `headingLevel` (3), `disabled`. Holds **AccordionItem** `value`, `heading`, `icon`, `disabled`.

**Progress** `value: number | null` (`null`: not known yet), `max` (100), `shape` (`"bar" | "ring"`), `label`, `showValue`, `formatValue(value, max)`.

**Compare** `before`, `after` (URLs), `beforeLabel`, `afterLabel`, `value…` (0 to 100, the share that shows the first picture), `crossOrigin`. Name it with `aria-label`. Its height is that of the first picture unless you set one. The page has to be allowed to read the pictures for the drop to bend them; from another site without that permission it is frosted.

## Inputs

**Button** `variant` (`"glass" | "prominent" | "plain"`), `tone`, `tint` (any CSS color; fills a prominent button, colors the label of a glass one), `size`, `shape` (`"capsule" | "circle"`), `material`, `render`; as a toggle `pressed` / `defaultPressed` / `onPressedChange`.

**ActionButton** `label`, `icon`, `open…`, `side` (`"top" | "bottom"`), `align` (`"end" | "start"`), `material`. Holds up to seven of **ActionItem** `icon`, `children`, `onClick(event)` (`event.preventDefault()` keeps it open), `disabled`.

**SplitButton** All of Button, plus `menu: ReactNode` (menu items) and `menuLabel`.

**Switch** `checked…`, `children` (label), `readOnly`, `invalid`. Ref: `HTMLInputElement`.

**Checkbox** `checked…`, `indeterminate`, `children`, `description`, `readOnly`, `invalid`.

**RadioGroup** `value…` (`string | null`), `label`, `name`, `orientation`, `disabled`, `readOnly`, `required`, `invalid`. Holds **Radio** `value`, `children`, `description`, `disabled`.

**Slider** `value…` (`number`), `onValueCommit` (once, when let go), `min` (0), `max` (100), `step` (1), `marks` (a dot at each step, and rests only there), `label`, `showValue`, `formatValue(value)`, `readOnly`.

**NumberField** `value…` (`number | null`), `min`, `max`, `step` (1), `largeStep` (10 steps), `format` (`Intl.NumberFormatOptions`: currency, unit, decimals), `locale`, `label`, `help`, `error`, `decrementLabel`, `incrementLabel`, `readOnly`, `required`.

**SegmentedControl** `value…`, `label`, `name`, `disabled`, `readOnly`, `required`, `material`. Holds **Segment** `value`, `children`, `disabled`.

**Select** `value…` (`string | null`), `placeholder`, `label`, `emptyText` (what a list without options says), `help`, `error`, `name`, `required`, `readOnly`. Holds **SelectOption** `value`, `icon`, `description`, `disabled`, `textValue`; **SelectGroup** `label`. Options may stand in fragments and groups, but not inside components of your own: the list is read from `children`. The control turns into the list, with the chosen row where the control was; a mouse can press, draw to a row and let go.

**Combobox** Like Select, with the same options, plus `inputValue` / `onInputValueChange`, `filter(option, text)`, `emptyText`, `allowCustomValue`, `listLabel`, `countText(count)` (read out as one types).

**DatePicker** `value…` (`Date | null`), `mode` (`"date" | "time" | "datetime"`), `min`, `max`, `isDateDisabled(date)`, `locale` (also sets the direction of the calendar), `weekStartsOn`, `minuteStep`, `placeholder`, `label`, `help`, `error`, `name`, `required`, `readOnly`, `texts` (words for screen readers). A form gets `2024-01-31`, `09:41` or `2024-01-31T09:41`, in local time.

**ColorPicker** `value…` (hex `string`), `onValueCommit`, `label`, `swatches: string[]` (five by default, `[]` for none), `children` (words at the start of the button, which is then as wide as its place), `beside` (a ref to what is being colored: where there is room, the panel opens next to it, so it stays in view), `alpha` (adds opacity, and two digits to the value), `nameColor(hex)` (what screen readers call a color), `name`, `readOnly`, `texts`. The color and its code are always in view, to copy or to write over; then the saved colors; then a grid, a spectrum, or red, green and blue, all of one height. In a window narrower than 700 px it is a bottom sheet.

**TextField** All of `<input>`, `value…` (`string`), `label`, `help`, `error`, `leading`, `trailing`. **TextArea** the same, plus `minRows`, `maxRows`; grows as you type.

**SearchField** `value…`, `onSearch(text)`, `placeholder`, `clearLabel`, `loading`. **MessageField** `value…`, `onSend(text)`, `sendLabel`, `minRows`, `maxRows`, `leading`.

**CodeField** `value…` (`string`), `onComplete(code)`, `length` (6, up to 8), `letters`, `status` (`"accepted" | "rejected"`), `label`, `help`, `error`. Check the code in `onComplete` and answer with `status`: accepted it turns green and holds the code, rejected it turns red and shakes, and the next character starts a new one. Phones offer the code from a message.

**Rating** `value…` (`number`, 0 is none yet), `max` (5), `label`, `help`, `error`, `formatValue(value, max)`, `readOnly` (may then show parts of a star, as 4.5). The color is `--vitre-star`.

**SlideToConfirm** `confirmed…`, `label`, `doneLabel`, `tone` (its color once confirmed: `"neutral"` is green), `material`. A tap does nothing. With a keyboard or a screen reader it is a plain button.

## Navigation

**TabBar** `value…`, `label`, `material`. A `nav`. Holds **TabBarItem** `value`, `icon`, `children`, `badge`, `disabled`, `render`.

**Tabs** `value…`. Holds **TabList** `label`, `material`; **Tab** `value`, `disabled`; **TabPanel** `value`. Panels share one place as large as the largest, so nothing around them moves.

**Toolbar** `label`, `material`. Holds **ToolbarGroup** (one piece of glass) and buttons. **TopBar** `title`, `leading`, `trailing`, `largeTitle`, `scrollContainer` (ref).

**Sidebar** `open…`, `label`, `side`, `material`. Holds **SidebarGroup** `label`; **SidebarItem** `icon`, `current`, `disabled`, `badge`, `render`. In a window narrower than 700 px it lies over the page as a drawer and leaves when a place is chosen. `useSidebar({ defaultOpen })` returns `{ open, setOpen, toggle, props }` for a button outside it, and keeps one state for each of the two forms.

**Dock** `label`, `magnify` (`true`), `material`. A `nav`. Holds **DockItem** `label`, `children` (an icon or a picture), `color`, `current`, `disabled`, `render`. `--vitre-dock-size` is the size of one (54px).

## Overlays

All: `open…`. Focus moves in and comes back, Escape closes only the newest, and they are drawn on top of the provider's area.

**Menu** `trigger: ReactElement` (usually a Button, which turns into the menu; a mouse can press, draw to a row and let go), `label`, `align`, `material`. Holds
- **MenuItem** `icon`, `shortcut`, `tone`, `disabled`, `onSelect(event)` (`event.preventDefault()` keeps the menu open), `render`
- **MenuCheckboxItem** `checked…`; **MenuRadioGroup** `value…`, `label` with **MenuRadioItem** `value`
- **MenuGroup** `label`; **MenuSeparator**
- **Submenu** `label`, `icon`, `disabled`

**ContextMenu** `menu: ReactNode` (the same items), `label`, `disabled`, `onOpenChange`, `children` (one element). Right click, menu key, or a finger held for half a second, which may then slide to a row.

**Popover** `trigger`, `label`, `side`, `align`, `arrow`, `children: ReactNode | ({ close }) => ReactNode`.

**Tooltip** `content`, `side`, `align`, `delay` (450), `open`, `onOpenChange`, `children` (one element). Once one has shown, the next takes its place at once. **TooltipGroup** `delay` sets it for all in it.

**HoverCard** `content`, `side`, `openDelay`, `closeDelay`, `children` (one element). A finger opens it by holding the element.

**Dialog** `trigger?`, `title`, `description`, `actions`, `children`, `dismissible` (`true`), `role` (`"dialog" | "alertdialog"`). `actions` and `children` may be `({ close }) => ReactNode`. `data-autofocus` on an element gives it the focus at the start.

**SideDrawer** Like Dialog, plus `side` (`"start" | "end"`). **BottomSheet** Like Dialog, plus `detents: (number | "content")[]` (shares of the height), `detent` / `defaultDetent` / `onDetentChange` (index), `gripLabel`.

**CommandPalette** `open…`, `hotkey` (`"mod+k"`), `placeholder`, `label`, `emptyText`, `filter`, `countText`. Holds **CommandGroup** `label`; **CommandItem** `icon`, `shortcut`, `keywords: string[]`, `onSelect`.

**Toaster** once per provider: `position` (`"bottom"`), `limit` (3), `label`, `closeLabel`. `toast({ title, description, tone, icon, action, duration })` returns an id; `toast.dismiss(id)`, `toast.update(id, options)`. Messages wait while the pointer or the focus is on them.

## Custom properties

Best set on `:root`: that reaches everything. They also work on the provider (`.vitre-provider` or its `style`), or on any one component. They reach everything inside, also pieces with a `material` of their own and what opens over the page: dialogs, menus, lists, tooltips and messages. A change shows at once, corners of the glass included. The library gives fixed values to `--vitre-accent-fill`, `--vitre-on-accent`, `--vitre-danger-fill`, `--vitre-switch-on`, `--vitre-radius` and `--vitre-font`, on `:root` and with the lowest weight, so yours win. It never sets the others: reading `--vitre-ink` gives nothing unless the page has set it, and the color in use is `--vitre-now-ink`, `--vitre-now-accent` and so on.

### Another color in dark mode

Every color in the table below can have a second one for dark mode: the same name with `-dark` behind it. Without one, the first counts in both.

```css
:root {
	--vitre-accent: #a3215b;
	--vitre-accent-dark: #ff9ec4;
}
```

The library picks the right one wherever it stands: with a `dark` class, `data-theme="dark"`, the CSS `color-scheme` or the `theme` of a provider. The system's dark mode counts once your page allows it with `color-scheme: light dark`. If your page has a selector for dark mode, you can also set the plain name again in there (`.dark { --vitre-accent: #ff9ec4; }`), but then a `theme` on the provider doesn't count.

Don't write `light-dark()` for these in a style sheet. Many build tools, Vite's production build among them, rewrite it into something that only works in rules that also set `color-scheme`, and the color is lost. In the `style` prop of a provider or component it is safe, as no tool changes it there.

While dark mode or the material changes, the library's own words wait until the glass is halfway. A color of your own with a `-dark` one changes at the start.

### A content security policy

The colors that depend on dark mode come in a small `<style>` element that the library puts into the head, once, on the server too. If your policy forbids inline styles, give the provider your `nonce`. Without that sheet everything has the colors of light mode.

| | |
|---|---|
| `--vitre-ink`, `--vitre-ink-soft` | text, second text |
| `--vitre-accent` | labels and icons that are chosen |
| `--vitre-chosen` | the chosen tab of a tab bar, if it shall differ from that |
| `--vitre-accent-fill`, `--vitre-on-accent` | prominent buttons, checks, slider and progress; and what lies on them |
| `--vitre-danger`, `--vitre-danger-fill` | risky actions |
| `--vitre-switch-on` | a switch that is on |
| `--vitre-fill`, `--vitre-line` | flat controls on glass, and thin lines |
| `--vitre-radius` | corners of cards and panels |
| `--vitre-font` | all text but display text |
| `--vitre-ring`, `--vitre-ring-gap` | the two colors of the focus ring |

## License

Free to use in your own, your employer's and your clients' websites and apps, paid ones too. You may not sell Refract UI itself. If you publish a library, kit or template with its code in it, show a credit to Refract UI. The exact terms are in [LICENSE](LICENSE).
