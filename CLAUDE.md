# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Trajexo is a B2B fleet-management SaaS UI built from a Figma file: React 19, TypeScript, Vite, Tailwind CSS 4. Front end only, with static data. Code, UI copy and docs are in English.

## Commands

- `npm run dev`: dev server on port 5173 (`.claude/launch.json` configuration `dev`)
- `npm run typecheck`
- `npm run build`: typecheck, then production build

There is no linter and no test runner. In the Claude Code sandbox, `npm install` needs `--cache "$TMPDIR/npm-cache"`.

## Figma is the source of truth

File key `uC0ACB4yhernJAawU82n00`. Pages: Foundations `0:1`, Components `2:2`, Screens `2:3`, AI Exercises `57:2`.

| Screen frame | Node | Code |
| --- | --- | --- |
| 01 · Dashboard | `6:2` | `src/screens/Dashboard.tsx` |
| 02 · Vehicle list | `7:335` | `src/screens/VehicleList.tsx` |
| 03 · Vehicle detail | `7:789` | `src/screens/VehicleDetail.tsx` |
| 04 · Settings | `7:1109` | `src/screens/Settings.tsx` |
| 05 · Fuel (file `Ah0GNHKU7tNXkfRbK0AgeR`) | `145:1053` | `src/screens/Fuel.tsx` |

A newer copy of the file, `m0W9iWjyr2teWb2Vzp5WYA`, adds a redesigned detail screen (`116:1797`, built as `VehicleDetailV2` at `#/vehicles/GE-482-KT/v2`) and a "Schedule maintenance" dialog (`118:1025`, built as `src/screens/ScheduleMaintenance.tsx`: a native `<dialog>` opened from both detail screens, with the Figma pickers as styled native selects in `src/components/Picker.tsx`; nothing receives the booking). With the file owner's OK (2026-12-08), Page Header, Form Row, Form Section, Chart and Vehicle Table were added to it (section "App components" `127:139`) and all its components were rebound to the semantic tokens; its screens' own layers still use some primitives. See `docs/figma-component-gaps.md`.

A third copy, `Ah0GNHKU7tNXkfRbK0AgeR`, adds the Fuel screen: frames "05 · Fuel" (`145:1053`) and "05 · Fuel · Fleet collapsed" (`157:2354`) on Screens, built as `src/screens/Fuel.tsx` at `#/fuel`. Its new components are in the section "Fuel components" (`146:280`) on Components: Station Marker (`146:311`), Vehicle Marker (`154:362`), Fleet Fuel Row (`146:349`) and KPI Compact (`154:336`), plus Icon/close, Icon/chevron-right, Icon/battery-charge and Icon/minus. In code they are `MapMarkers.tsx`, `FleetFuelRow.tsx` and `KpiCompact.tsx`. The map is schematic art (`src/assets/map-lyon-fuel.svg`) with markers placed at the frame's coordinates for the 1192 × 698 map at 1440px. Unlike the other screens, Fuel is interactive: fuel type, station selection, fleet filters, vehicle selection, the collapsible fleet panel and zoom all work on static data; "Send to driver", "Directions" and the header buttons are not wired. Captures: `docs/screenshots/fuel-*.{png,jpg}`.

`src/App.tsx` renders the sidebar and picks the screen from the URL hash (`#/`, `#/vehicles`, `#/vehicles/GE-482-KT`, `#/fuel`, `#/settings`); screens return only the content of `<main>`. Only GE-482-KT has a detail screen. Sidebar items without a frame have no `href`, and filters, tabs, pagination and action buttons are not wired (except "Schedule maintenance", the Settings phone check and Cancel, and the Fuel screen).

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
