# Component gaps between Figma and code

Goal: every React component also exists as a Figma component.

Checked on 2026-12-08: `src/` against the Figma file `m0W9iWjyr2teWb2Vzp5WYA` (pages Components `2:2` and Screens `2:3`).

**Today: of 21 React UI components, 18 are matched and 3 are missing.** The three missing ones belong to the landing page, which has no Figma frame; without it, 18 of 18 are matched. `App` and the screen components (including the "Schedule maintenance" dialog) are not counted: screens are frames in Figma. Banner and Toast exist in Figma only and are not part of this count (section 4).

## Colour tokens

This file is not the one named in `CLAUDE.md` (`vl3zaAcPNzn66L838PDZu3`).

- Every component on the Components page binds the semantic tokens, with no primitive left (rebound on 2026-12-08; component and screen renders unchanged).
- The screens' own layers still bind primitives in places: screens 01 to 04 and "Frame 1" (the dialog has none).
- Light and Dark live on the `Color` primitives and the semantic aliases follow, so primitive-bound layers switch theme too. The gap is naming, not theming.
- The screen frames still draw these blocks as loose frames, not as instances of the new components (section "App components" `127:139`).

## 1. Gaps to close

| Status | React component | In Figma today | To create |
| --- | --- | --- | --- |
| ✗ Missing | `Chip` (`screens/Landing.tsx`) | Nothing (landing page) | **Word Chip**: Label (text), Icon (instance swap) |
| ✗ Missing | `Preview` (`screens/Landing.tsx`) | Nothing (landing page) | **Product Preview**: Screen = Dashboard / Vehicles / Vehicle detail |
| ✗ Missing | `SectionTitle` (`screens/Landing.tsx`) | Nothing (landing page) | **Section Title**: Title (text) |

Creating these three components gives 100% (21 of 21).

## 2. Already matched

| Status | React component | Figma component | Note |
| --- | --- | --- | --- |
| ✓ | `Button` | Button `3:88` | Code adds a link mode (`href`). Hover, focus and disabled are designed on neither side. |
| ✓ | `ButtonGroup` | Button Group `67:1164` | |
| ✓ | `StatusBadge` | Status Badge `3:75` | |
| ✓ | `KpiCard` | KPI Card `3:121` | Names differ: `label` is Title, `period` is Caption. |
| ✓ | `ListItem` | List Item `3:191` | Code hides the last divider itself (Figma: Show Divider). |
| ✓ | `TextField` | Text Field `3:154` | |
| ✓ | `FilterChip` | Filter Chip `3:179` | |
| ✓ | `Tab` | Tab `3:186` | |
| ✓ | `DataPair` | Data Pair `5:75` | |
| ✓ | `Avatar` (in `Sidebar.tsx`) | Avatar `3:104` | |
| ✓ | `SidebarItem` (in `Sidebar.tsx`) | Sidebar Item `3:106` | |
| ✓ | `Sidebar` | Sidebar `4:36` | No properties: set the current page on the nested Sidebar Item. |
| ✓ | `Picker` | Date list picker `119:1123`, Hours and time picker `119:1161`, Picker option `119:1081` | One code component for all three. It does not use the option icon or the Disabled state. |
| ✓ | `PageHeader` | Page Header `127:204` | Title, Subtitle, Actions slot. Turn off Show actions for Settings. |
| ✓ | `Row` (in `Settings.tsx`) | Form Row `127:140` | Fields slot (1 to 3). |
| ✓ | `Section` (in `Settings.tsx`) | Form Section `127:160` | Title, Description, Content slot of Form Rows. |
| ✓ | `ChartSkeleton` (in `Dashboard.tsx`) | Chart `127:323`, State=Loading | The sheen animation is in code only. State=Default is the chart written inline in `Dashboard`. |
| ✓ | `VehicleTable` | Vehicle Table `127:324` | Header and Rows slot. As in code, the card and pagination belong to the screen. |

To fix in Figma:

- The Open variant of Date list picker shows a garbled value ("Wed, Dec 16 Wed, Dec 16Wed, Dec").
- "Schedule maintenance" draws date and time as two Text Fields. Use the two picker components there.
- The Button Group slot accepts preferred values only, and its preferred key matches no component on the Components page (not the local Button `3:88`).

## 3. Blocks that are a component on neither side

Plain frames in Figma, inline markup in code. They are outside the count above, but a complete library would have them.

| Block | Used on | Note |
| --- | --- | --- |
| Card | Every screen | `card` utility in CSS. Most useful one to create: every panel sits on it. |
| Card header with action | Dashboard, vehicle detail | "Maintenance history / View all" |
| Breadcrumb | Vehicle detail (both versions) | |
| Detail header | Vehicle detail (both versions) | Title, status badge, actions |
| Next service card | Vehicle detail v2 | Could be a KPI Card variant |
| Filter bar | Vehicle list | |
| Pagination | Vehicle list | |
| Tab bar | Settings (Company, Billing) | Only the single `Tab` exists. Code: `Tab` now also renders as a link when it has a screen (Company, Billing). Frame 04 draws a divider under the bar and frame 11 does not. |
| Image placeholder | Vehicle detail (03) | |
| Skeleton blocks | Invoices (loading, load error) | Plain frames in Figma. Code: `Skeleton`, `KpiSkeleton` and `InvoiceTableSkeleton`. |
| Empty state | Invoices (04) | Code: `EmptyState`. |
| Export menu | Invoices (06) | Code: `ExportMenu`, which also holds the open and close behaviour. |
| Invoice table | Invoices (01 to 06) | Figma reuses Table Row `3:214` with invoice labels. Code: `InvoiceTable`, next to `VehicleTable` with the same column widths. |
| Select field | Invoices (Status, Period), pay dialog (Payment method) | Figma draws a Text Field with a leading chevron. Code: `SelectField`, a native select on the `.picker` rules, with an Invalid state (red border and message) for the declined payment. |
| Invoice summary card | Invoice detail (07, 10) | Card with a title and two rows of three Data Pairs. Code: inline in `InvoiceDetail`. |
| Line items table | Invoice detail (07, 10) | Header, rows and a total row. Plain frames in Figma. Code: inline in `InvoiceDetail`. |
| Amount card | Invoice detail (07, 10) | Label, large amount and a status line (overdue or paid). Code: inline. |
| Payment method card | Invoice detail (07, 10) | Label, card name, detail and an optional ghost button. Code: inline. |
| Pay invoice dialog | Pay (08, 09) | 520px dialog with header, summary box, two fields and footer. Frame 09 adds a Banner and the field error. Code: a native `<dialog>` in `InvoiceDetail`, like the Schedule maintenance one but narrower. |
| Summary box | Pay invoice dialog | Two label and value rows on a subtle background. Code: inline. |

The "Schedule maintenance" dialog (`118:1025`, `screens/ScheduleMaintenance.tsx`) adds four more, all plain frames in Figma: dialog (header and footer), close button, vehicle summary row, map card.

## 4. In Figma, not in code

Banner and Toast are in the file named in `CLAUDE.md` (`vl3zaAcPNzn66L838PDZu3`), in the "App components" section of the Components page. They are not in the `m0W9iWjyr2teWb2Vzp5WYA` copy checked above.

| Figma component | Note |
| --- | --- |
| Avatar2 `94:3813` (MD, SM) | Sizes the code `Avatar` does not have. Property is spelled "SIze". Could be merged into Avatar. |
| "Frame 1" `94:3826` | A stack of four Avatar2. Needs a real name: the new screen is also called "Frame 1". |
| `Icon/*` | SVG files in code, not React components, by design. |
| Banner `2078:44` (Type Info, Danger) | Added 2026-12-08 for the Invoices screens: load error, payment declined and the Settings billing notice. Properties Title, Message and Show action. It holds a Secondary Button whose label is set per instance. Built as `Banner` (`src/components/Banner.tsx`), used for the load error, the payment declined message in the pay dialog and the Settings billing notice. |
| Toast `2078:51` (Type Success, Error) | Added 2026-12-08 for the export result and the payment received message. Properties Title and Message. Built as `Toast` (`src/components/Toast.tsx`), used for payment received. Also used for the two export results (Export ready, Export failed) in the Invoices list. Figma shows no timing: the payment toast stays until the page changes and the export toasts go after 6 seconds. |
