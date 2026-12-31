import type { ComponentType } from "react";
import type { SceneId } from "~/scenes";
import Accordion from "./accordion";
import ActionButton from "./floating-action-button";
import Button from "./button";
import Card from "./card";
import Checkbox from "./checkbox";
import CodeField from "./otp-input";
import ColorPicker from "./color-picker";
import Combobox from "./combobox";
import CommandPalette from "./command-palette";
import Compare from "./compare-slider";
import ContextMenu from "./context-menu";
import DatePicker from "./date-picker";
import Dialog from "./dialog";
import Dock from "./dock";
import Fields from "./search-bar";
import HoverCard from "./hover-card";
import Menu from "./dropdown-menu";
import Morph from "./expanding-panel";
import Notifications from "./toast";
import NumberField from "./number-input";
import Popover from "./popover";
import Progress from "./progress-bar";
import Rating from "./star-rating";
import Segmented from "./segmented-control";
import Select from "./select";
import Sheet from "./bottom-sheet";
import SideDrawer from "./drawer";
import Sidebar from "./sidebar";
import SlideToConfirm from "./slide-to-confirm";
import Slider from "./slider";
import Switch from "./switch";
import TabBar from "./tab-bar";
import Tabs from "./tabs";
import Text from "./glass-text";
import TextInput from "./text-input";
import Toolbar from "./toolbar";
import Tooltip from "./tooltip";

export interface DemoEntry {
	id: string;
	title: string;
	/** What it is, in the page's heading: "Liquid Glass … for React". */
	name: string;
	/** The title in search results, with the words people search for. Up to 49 letters, as the site's name comes behind it. */
	searchTitle: string;
	/** What it does and is for, below the heading. Two lines there: 88 to 112 letters. Its first sentence stands alone in the list of all. */
	description: string;
	/** The same for search results: 135 to 160 letters. */
	about: string;
	/** What is behind it, unless the reader picks another. */
	scene: SceneId;
	Demo: ComponentType;
}

export const DEMOS: { title: string; items: DemoEntry[] }[] = [
	{
		title: "Foundations",
		items: [
			{
				id: "card",
				title: "Card",
				name: "card",
				searchTitle: "Liquid Glass Card for React, Glassmorphism UI",
				description: "A glass card that bends the photo behind it, with room for a title, your content and a row of actions.",
				about: "A Liquid Glass card for React that goes past glassmorphism: it bends the photo behind it instead of only blurring it. Live demo, code and one shadcn command.",
				scene: "boats",
				Demo: Card,
			},
			{
				id: "glass-text",
				title: "Glass text",
				name: "text effect",
				searchTitle: "Liquid Glass Text Effect for React",
				description: "Large letters cut from Liquid Glass for clocks, weather and headlines. They bend the photo and stay real text.",
				about: "Turn headlines, clocks and numbers into Liquid Glass text in React. The letters refract the photo behind them and stay real text that can be read aloud.",
				scene: "ridges",
				Demo: Text,
			},
			{
				id: "expanding-panel",
				title: "Expanding panel",
				name: "expanding panel",
				searchTitle: "Liquid Glass Expanding Panel and Card for React",
				description: "One piece of glass that grows from a small control into a full panel. Good for players, timers and settings.",
				about: "A Liquid Glass panel for React that grows out of a small control and folds back again. Made for music players, rides, timers and quick settings. Try it live.",
				scene: "blacksand",
				Demo: Morph,
			},
			{
				id: "accordion",
				title: "Accordion",
				name: "accordion",
				searchTitle: "Liquid Glass Accordion for React and Next.js",
				description: "Titles that open to show what is under them, one at a time or several. The glass grows with the text.",
				about: "A Liquid Glass accordion for React and Next.js. Open one item or several while the glass grows and shrinks with the text. Live demo and full code to copy.",
				scene: "coast",
				Demo: Accordion,
			},
			{
				id: "progress-bar",
				title: "Progress bar",
				name: "progress bar",
				searchTitle: "Liquid Glass Progress Bar and Ring for React",
				description: "Show how far something is with a bar or a circular ring. When that isn't known yet, it keeps moving.",
				about: "A Liquid Glass progress bar and circular progress ring for React, with a moving state for when the end is not known. Live demo, code and one install command.",
				scene: "facade",
				Demo: Progress,
			},
			{
				id: "compare-slider",
				title: "Compare slider",
				name: "image compare slider",
				searchTitle: "Liquid Glass Before and After Slider for React",
				description: "Compare two images with a drop of glass on the line between them. Drag it or use the arrow keys.",
				about: "A before and after image slider for React with a drop of Liquid Glass on the line. Drag it or use the arrow keys to compare two pictures. Copy the code.",
				scene: "maple",
				Demo: Compare,
			},
		],
	},
	{
		title: "Inputs",
		items: [
			{
				id: "button",
				title: "Button",
				name: "button",
				searchTitle: "Liquid Glass Button for React and Tailwind CSS",
				description: "Plain, prominent, tinted, round, toggle and split buttons. They bend whatever lies behind them.",
				about: "Liquid Glass buttons for React: plain, prominent, tinted, round, toggle and split. They bend what is behind them. Try them live and add them with one command.",
				scene: "leaves",
				Demo: Button,
			},
			{
				id: "floating-action-button",
				title: "Floating action button",
				name: "floating action button",
				searchTitle: "Liquid Glass Floating Action Button for React",
				description: "One round button for the main things to do. Press it and up to seven actions drip out of the glass.",
				about: "A Liquid Glass floating action button for React, also known as a speed dial. Press it and up to seven actions drip out of the glass. Live demo and code.",
				scene: "leaves",
				Demo: ActionButton,
			},
			{
				id: "checkbox",
				title: "Checkbox and radio",
				name: "checkbox and radio button",
				searchTitle: "Liquid Glass Checkbox and Radio Button, React",
				description: "Checkboxes to pick any number of things, and a radio group to pick one. Real form inputs, made of glass.",
				about: "Liquid Glass checkboxes and radio buttons for React. Real form inputs with labels, descriptions and keyboard support. See them live and copy the code.",
				scene: "ridges",
				Demo: Checkbox,
			},
			{
				id: "switch",
				title: "Switch",
				name: "toggle switch",
				searchTitle: "Liquid Glass Toggle Switch for React",
				description: "An on and off switch whose thumb turns to glass while you hold it. For settings that take effect at once.",
				about: "An iOS-style Liquid Glass toggle switch for React. The thumb turns to clear glass while you drag it, and it is a real form input. Live demo and code.",
				scene: "stairs",
				Demo: Switch,
			},
			{
				id: "slider",
				title: "Slider",
				name: "slider",
				searchTitle: "Liquid Glass Slider, React Range Slider",
				description: "Pick a value from a range by dragging a thumb that turns to clear glass. Set the limits, steps and marks.",
				about: "A Liquid Glass range slider for React with a thumb that turns to clear glass as you drag it. Set limits, steps and marks. Live demo and full code to copy.",
				scene: "maple",
				Demo: Slider,
			},
			{
				id: "slide-to-confirm",
				title: "Slide to confirm",
				name: "slide to confirm button",
				searchTitle: "Liquid Glass Slide to Confirm Button for React",
				description: "For paying, ordering or deleting. The knob has to reach the end, so nothing happens by mistake.",
				about: "A slide to confirm button for React, made of Liquid Glass. The knob has to be drawn all the way, so nobody pays, orders or deletes by mistake. Try it live.",
				scene: "boats",
				Demo: SlideToConfirm,
			},
			{
				id: "star-rating",
				title: "Star rating",
				name: "star rating",
				searchTitle: "Liquid Glass Star Rating for React",
				description: "Stars with a lens that lifts under the finger and moves from one to the next. Works with the keyboard too.",
				about: "A Liquid Glass star rating for React. A lens lifts under your finger and moves from star to star, and it stays a real form input. Live demo and code.",
				scene: "stairs",
				Demo: Rating,
			},
			{
				id: "number-input",
				title: "Number input",
				name: "number input",
				searchTitle: "Liquid Glass Number Input for React",
				description: "Type a number, or hold plus and minus to change it. It takes limits, steps, currencies and units.",
				about: "A Liquid Glass number input for React with plus and minus buttons, limits, steps, currencies and units. Hold a button and it keeps counting. Copy the code.",
				scene: "leaves",
				Demo: NumberField,
			},
			{
				id: "segmented-control",
				title: "Segmented control",
				name: "segmented control",
				searchTitle: "Liquid Glass Segmented Control for React",
				description: "Choose one of a few options with a click, or drag the glass pill across. Good for views and filters.",
				about: "An iOS-style segmented control for React, made of Liquid Glass. Click an option or drag the glass pill across to switch views and filters. Try it live.",
				scene: "coast",
				Demo: Segmented,
			},
			{
				id: "select",
				title: "Select",
				name: "select",
				searchTitle: "Liquid Glass Select, React Dropdown Select",
				description: "Pick one option from a glass list that opens right over its control. Options can have groups and icons.",
				about: "A Liquid Glass select for React. The dropdown list opens right over its control, with groups, icons, descriptions and keyboard support. Live demo and code.",
				scene: "wave",
				Demo: Select,
			},
			{
				id: "combobox",
				title: "Combobox",
				name: "combobox",
				searchTitle: "Liquid Glass Combobox, React Autocomplete",
				description: "A select you can type in. The list narrows to what matches, accents or not, and works from the keyboard.",
				about: "A Liquid Glass combobox for React with autocomplete. Type and the list narrows to what matches, with or without accents. Live demo and full code to copy.",
				scene: "boats",
				Demo: Combobox,
			},
			{
				id: "date-picker",
				title: "Date picker",
				name: "date picker",
				searchTitle: "Liquid Glass Date Picker, React Date and Time",
				description: "Pick a date from a glass calendar and a time from spinning wheels. Works with a plain JavaScript Date.",
				about: "A Liquid Glass date picker for React with a calendar and iOS-style time wheels. It works with a plain JavaScript Date and many languages. Try it live.",
				scene: "maple",
				Demo: DatePicker,
			},
			{
				id: "color-picker",
				title: "Color picker",
				name: "color picker",
				searchTitle: "Liquid Glass Color Picker for React",
				description: "Pick a color from a grid, a spectrum or sliders, with opacity and saved colors. You get a hex value.",
				about: "A Liquid Glass color picker for React with a grid, a spectrum, sliders, opacity and saved colors. It gives you a hex value on every change. Copy the code.",
				scene: "stairs",
				Demo: ColorPicker,
			},
			{
				id: "text-input",
				title: "Text input",
				name: "text input and textarea",
				searchTitle: "Liquid Glass Input and Textarea for React",
				description: "One line or many, with a label, help and errors that are read aloud. The textarea grows as you type.",
				about: "A Liquid Glass text input and an auto-growing textarea for React, with labels, help text and errors that screen readers announce. Live demo and code.",
				scene: "blacksand",
				Demo: TextInput,
			},
			{
				id: "otp-input",
				title: "OTP input",
				name: "OTP input",
				searchTitle: "Liquid Glass OTP and PIN Input for React",
				description: "A drop of glass for each digit of a code. They join when it is complete and shake when it is wrong.",
				about: "A Liquid Glass OTP input for React: one drop of glass for each digit of a PIN or one-time code. The drops join when it is complete. Live demo and code.",
				scene: "wave",
				Demo: CodeField,
			},
			{
				id: "search-bar",
				title: "Search bar",
				name: "search bar",
				searchTitle: "Liquid Glass Search Bar for React",
				description: "A glass search field with a clear button and a loading state, and a message field for chats and notes.",
				about: "A Liquid Glass search bar for React with a clear button and a loading state, plus a chat message input that grows as you type. Live demo and full code to copy.",
				scene: "leaves",
				Demo: Fields,
			},
		],
	},
	{
		title: "Navigation",
		items: [
			{
				id: "tab-bar",
				title: "Tab bar",
				name: "tab bar",
				searchTitle: "Liquid Glass Tab Bar, React Bottom Navigation",
				description: "Move between the main parts of an app on floating glass, like the bottom navigation on an iPhone.",
				about: "An iOS-style Liquid Glass tab bar for React. Bottom navigation with icons, labels and badges, on glass you can drag from tab to tab. Try it live.",
				scene: "coast",
				Demo: TabBar,
			},
			{
				id: "tabs",
				title: "Tabs",
				name: "tabs",
				searchTitle: "Liquid Glass Tabs Component for React",
				description: "Panels that share one place, with a glass pill that slides or drags from tab to tab. Nothing else moves.",
				about: "Liquid Glass tabs for React with a pill that slides or can be dragged from tab to tab. The panels share one size, so the page never jumps. Copy the code.",
				scene: "koi",
				Demo: Tabs,
			},
			{
				id: "toolbar",
				title: "Toolbar",
				name: "toolbar and navbar",
				searchTitle: "Liquid Glass Toolbar and Navbar for React",
				description: "Groups of buttons on floating glass, and a top navbar whose large title shrinks as the page scrolls.",
				about: "A Liquid Glass toolbar for React with grouped buttons, plus a navbar whose large title shrinks as the page scrolls. Live demo, code and one install command.",
				scene: "wave",
				Demo: Toolbar,
			},
			{
				id: "sidebar",
				title: "Sidebar",
				name: "sidebar",
				searchTitle: "Liquid Glass Sidebar for React and Next.js",
				description: "The places in an app on a floating glass panel, with the current one marked. On phones it is a drawer.",
				about: "A floating Liquid Glass sidebar for React and Next.js, with groups, icons and badges. On small screens it becomes a drawer. Live demo and full code to copy.",
				scene: "ridges",
				Demo: Sidebar,
			},
			{
				id: "dock",
				title: "Dock",
				name: "dock",
				searchTitle: "Liquid Glass Dock for React, macOS Style",
				description: "A row of apps on glass, like the one on a Mac. The icon under the pointer grows and the rest make room.",
				about: "A macOS-style dock for React, made of Liquid Glass. The icon under the pointer grows and the glass makes room for it. Try the live demo and copy the code.",
				scene: "ridges",
				Demo: Dock,
			},
		],
	},
	{
		title: "Overlays",
		items: [
			{
				id: "command-palette",
				title: "Command palette",
				name: "command palette",
				searchTitle: "Liquid Glass Command Palette, React Cmd+K Menu",
				description: "Press ⌘K, type a few letters and run anything. With groups, shortcuts and extra words to search by.",
				about: "A Liquid Glass command palette for React. Press Cmd+K or Ctrl+K, type a few letters and run anything, with groups and shortcuts. Live demo and code.",
				scene: "facade",
				Demo: CommandPalette,
			},
			{
				id: "dropdown-menu",
				title: "Dropdown menu",
				name: "dropdown menu",
				searchTitle: "Liquid Glass Dropdown Menu for React",
				description: "A list of actions that opens out of its button, with submenus, separators and a style for risky ones.",
				about: "A Liquid Glass dropdown menu for React that opens out of its button, with submenus, checkboxes, shortcuts and separators. Live demo and full code to copy.",
				scene: "boats",
				Demo: Menu,
			},
			{
				id: "context-menu",
				title: "Context menu",
				name: "context menu",
				searchTitle: "Liquid Glass Context Menu, React Right Click",
				description: "Actions for an item, opened with a right click or a long press. The glass opens right at the pointer.",
				about: "A Liquid Glass context menu for React. Open it with a right click, the menu key or a long press on a phone. See it live and add it with one command.",
				scene: "blacksand",
				Demo: ContextMenu,
			},
			{
				id: "tooltip",
				title: "Tooltip",
				name: "tooltip",
				searchTitle: "Liquid Glass Tooltip for React",
				description: "A few words about a control on a drop of glass, for the pointer and the keyboard. The next comes at once.",
				about: "A Liquid Glass tooltip for React that opens on hover and on keyboard focus. Once one has shown, the next takes its place at once. Live demo and code.",
				scene: "maple",
				Demo: Tooltip,
			},
			{
				id: "hover-card",
				title: "Hover card",
				name: "hover card",
				searchTitle: "Liquid Glass Hover Card for React",
				description: "A preview of a person, a place or a link that opens on hover and stays while you move onto the card.",
				about: "A Liquid Glass hover card for React that previews a person, a place or a link. It stays open while the pointer moves onto it. Live demo and full code to copy.",
				scene: "coast",
				Demo: HoverCard,
			},
			{
				id: "popover",
				title: "Popover",
				name: "popover",
				searchTitle: "Liquid Glass Popover for React",
				description: "A small glass panel that points at the control that opened it. Put settings or a short note inside.",
				about: "A Liquid Glass popover for React that points at the control that opened it. Put a slider, a few settings or a note inside. Live demo and full code to copy.",
				scene: "stairs",
				Demo: Popover,
			},
			{
				id: "dialog",
				title: "Dialog",
				name: "modal dialog",
				searchTitle: "Liquid Glass Modal Dialog for React",
				description: "A glass modal for a question that needs an answer before going on, such as deleting a photo.",
				about: "A Liquid Glass modal dialog for React, for questions that need an answer first. Focus moves in and comes back, and Escape closes it. Live demo and code.",
				scene: "ridges",
				Demo: Dialog,
			},
			{
				id: "drawer",
				title: "Drawer",
				name: "drawer",
				searchTitle: "Liquid Glass Drawer and Side Panel for React",
				description: "A tall glass panel that slides in from the left or the right side, for filters, details or a whole menu.",
				about: "A Liquid Glass drawer for React that slides in from the left or the right. Use the side panel for filters, details or a menu. Live demo and full code to copy.",
				scene: "leaves",
				Demo: SideDrawer,
			},
			{
				id: "bottom-sheet",
				title: "Bottom sheet",
				name: "bottom sheet",
				searchTitle: "Liquid Glass Bottom Sheet for React",
				description: "A glass panel that slides up and stops at the heights you set. Drag it up for more or down to close it.",
				about: "An iOS-style bottom sheet for React, made of Liquid Glass. It stops at the heights you set and follows your finger up and down. Try the live demo.",
				scene: "facade",
				Demo: Sheet,
			},
			{
				id: "toast",
				title: "Toast",
				name: "toast",
				searchTitle: "Liquid Glass Toast Notifications for React",
				description: "Short messages on glass that stack up and can be dismissed, each with a title, text and an action.",
				about: "Liquid Glass toast notifications for React. They stack up, wait while you read them and can hold an action. Live demo, code and one install command.",
				scene: "koi",
				Demo: Notifications,
			},
		],
	},
];

export const ENTRIES = DEMOS.flatMap((group) => group.items);

export const findEntry = (id: string) => ENTRIES.find((entry) => entry.id === id);

/** The page with all of them. */
export const ALL_PATH = "/components";

export const componentPath = (id: string) => `/components/${id}`;

export const headingOf = ({ name }: DemoEntry) => `Liquid Glass ${name} for React`;
