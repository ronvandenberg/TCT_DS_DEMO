# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Trajexo is a B2B fleet-management SaaS UI built from a Figma file: React 19, TypeScript, Vite, Tailwind CSS 4. Front end only, with static data. Code, UI copy and docs are in English.

## Commands

- `npm run dev`: dev server on port 5173 (`.claude/launch.json` configuration `dev`)
- `npm run typecheck`
- `npm run build`: typecheck, then production build

There is no linter and no test runner. In the Claude Code sandbox, `npm install` needs `--cache "$TMPDIR/npm-cache"`.

## Figma is the source of truth

File key `vl3zaAcPNzn66L838PDZu3`, Ron's copy: [Ron - SQLI Formation - Maquette fictive Trajexo (SaaS B2B) - Base clean (Copy)](https://www.figma.com/design/vl3zaAcPNzn66L838PDZu3/Ron---SQLI-Formation---Maquette-fictive-Trajexo--SaaS-B2B----Base-clean--Copy-). Pages: Foundations `0:1`, Components `2:2`, Screens `2:3`, Flows `2065:2`, Invoices `2076:1811`. The Flows page holds "Invoices · user flow" (`2067:2`), the flowchart behind the Invoices page. All 11 frames of that page and the toasts are built (below).

| Screen frame | Node | Code |
| --- | --- | --- |
| 01 · Dashboard | `6:2` | `src/screens/Dashboard.tsx` |
| 02 · Vehicle list | `7:335` | `src/screens/VehicleList.tsx` |
| 03 · Vehicle detail | `7:789` | `src/screens/VehicleDetail.tsx` |
| 04 · Settings | `7:1109` | `src/screens/Settings.tsx` |
| Invoices page: 01 · Invoice list, 02 · loading, 03 · load error, 04 · empty, 05 · filtered, 06 · Export menu | `2082:8`, `2082:484`, `2082:720`, `2082:894`, `2082:995`, `2082:1282` | `src/screens/Invoices.tsx` |
| Invoices page: 07 · Invoice detail (overdue), 08 · Pay invoice dialog, 09 · Payment declined, 10 · Invoice detail (paid) | `2084:1138`, `2084:1318`, `2084:1542`, `2084:1782` | `src/screens/InvoiceDetail.tsx` |
| Invoices page: 11 · Settings billing | `2085:1420` | `SettingsBilling` in `src/screens/Settings.tsx` |

A newer copy of the file, `m0W9iWjyr2teWb2Vzp5WYA`, adds a redesigned detail screen (`116:1797`, built as `VehicleDetailV2` at `#/vehicles/GE-482-KT/v2`) and a "Schedule maintenance" dialog (`118:1025`, built as `src/screens/ScheduleMaintenance.tsx`: a native `<dialog>` opened from both detail screens, with the Figma pickers as styled native selects in `src/components/Picker.tsx`; nothing receives the booking). With the file owner's OK (2026-12-08), Page Header, Form Row, Form Section, Chart and Vehicle Table were added to it (section "App components" `127:139`) and all its components were rebound to the semantic tokens; its screens' own layers still use some primitives. See `docs/figma-component-gaps.md`.

`src/App.tsx` renders the sidebar and picks the screen from the URL hash (`#/`, `#/vehicles`, `#/vehicles/GE-482-KT`, `#/invoices`, `#/settings`); screens return only the content of `<main>`. Only GE-482-KT has a detail screen. Sidebar items without a frame have no `href`, and filters, tabs, pagination and action buttons are not wired (except "Schedule maintenance", the Settings phone check and Cancel, and the Invoices list below).

The Invoices list filters by search, status and the status chips, Reset clears them, and Export opens its menu (the two items only close it). Frames 02 to 05 have their own routes so they can be compared with Figma: `#/invoices/loading`, `/error`, `/empty` and `/filtered`. The Period field and Previous / Next do nothing, and the list is the 7 rows drawn in Figma, out of the 10 its counts show. Captures of the Figma frames are in `docs/screenshots/invoices-*-figma.png`.

Only INV-2026-1012 has a detail frame, so only its number in the list links to `#/invoices/INV-2026-1012` (overdue). "Pay now" opens the pay dialog (a native `<dialog>`, 520px), and Pay marks the page as paid and shows the Toast. Nothing is charged and the card is a fixed sample, so no card number is ever typed. Nothing can decline a payment, so the declined frame has its own route: `#/invoices/INV-2026-1012/declined`. `/pay` and `/paid` open frames 08 and 10 directly. The list does not learn about the payment.

Settings billing (frame 11) is `#/settings/billing/from-invoice`, with the "Back to invoice" banner. `#/settings/billing` is the same without the banner (not drawn). The Billing and Company tabs link to each other, and the invoice links ("Change in Settings", "Update payment method") open the banner version. The card fields are read-only samples so a real card number can never be typed, and Save changes goes nowhere.

Export toasts: Download CSV saves a real CSV of the rows in the current view and shows "Export ready". Download PDF has no generator, so it shows "Export failed". Both toasts go after 6 seconds. The file is always named `invoices-2026-11.csv`, as in Figma.

`#/landing` (`src/screens/Landing.tsx`) is a marketing page with no Figma frame, built in code from the tokens and app components, with graphicalui.com as the layout and motion reference. It has no sidebar, and it embeds the real Dashboard, Vehicles and Vehicle detail screens at 75% zoom, so the preview follows the app. Its motion is the `landing-*` block in `src/styles/index.css`: CSS only, scroll-driven where supported, and off under reduced motion. Captures are in `docs/screenshots/landing-*.jpg`.

- Treat the file as read-only. Never change, rename or add variables without the file owner's explicit OK. Approved changes so far (2026-12-08): adding the `Semantic / Color` collection, and rebinding the components and screens to it.
- The "Prompts" frame on Foundations and the AI Exercises page are workshop material, not requirements for this code.
- Build one screen at a time and compare it with the frame at 1440px wide before starting the next. No narrower layout is designed. Reference and app captures are in `docs/screenshots/`.

## How design maps to code

- **Variables**: `src/styles/tokens.css` mirrors the Figma variables (`Color`, `Semantic / Color`, `Typography`, `Dimensions`), named by their Web code syntax. For colour, use the 21 semantic aliases (`bg`, `fg`, `border`), never the primitives (`docs/semantic-tokens.md`). Light is on `:root`, Dark under `[data-theme="dark"]` (no toggle yet). Tailwind's default palette is removed, so `bg-slate-200` does nothing: write `bg-[var(--color-bg-muted)]`, `gap-[var(--space-200)]`, and so on.
- **Text styles**: one `type-*` utility per Figma text style in `src/styles/index.css` (`Heading/H1` is `type-heading-h1`). Use these, not separate font classes.
- **Components**: `src/components/` follows the Figma component sets, with node IDs in each file header. Button and Button Group have usage descriptions in Figma; where they differ from the code `get_design_context` generates, the description wins (for example, the secondary outline is an inset shadow so the button stays 36px tall).
- **Strokes**: on cards and inputs the Figma stroke takes layout space (use `border`, or the `card` utility); on buttons and filter chips it does not (use an inset shadow).
- **Icons**: SVGs in `src/assets/icons/` are downloaded from Figma and used through `<img>` at their native size. Colors are baked in, so each color state needs its own export and icons do not follow the Dark theme. `vehicle-40.svg` is a separate export (scaling `vehicle.svg` doubles its stroke) with the slate-200 placeholder fill baked in.
