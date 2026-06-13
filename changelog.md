# Changelog

All notable changes to the Hanasaku Cycle Tracker project will be documented in this file.

## [1.2.0] - 2026-06-13

### Added
- **Kuromi Gothic-Cute Theme**: Replaced the Matrix Green theme with a high-fidelity retro MySpace/FriendProject layout inspired by gothic cute design aesthetics:
  - **Tileable Background**: Custom-generated dark gothic repeating wallpaper (`kuromi_bg.png`) featuring cute character icons, skulls, hearts, and crossbones.
  - **Layout Wrap**: Integrated a retro dual-column profile layout (grid with 280px left sidebar and flexible main container).
  - **Navigation Header**: Custom MySpace/FriendProject navigation top bar with logo, account shortcuts, and text-based sub-menus.
  - **Profile Sidebar**: Left-hand sidebar displaying Hana's details table (female, 22, Japan, member since 2026), customized interests lists (Music, Movies, Groups), contacting quick links, and a pulse-green "Online Now!" indicator.
  - **Canvas Shader Animation**: Integrated floating particles in `ThemeShader` dynamically drawing neon-pink sparkles, purple gothic hearts, and light-pink cute skulls drifting down.
  - **Theme Colors & Styles**: Gothic charcoal backgrounds, thick `3px solid #ff66cc` neon pink borders, serif Georgia headers, and reverse-color hover button states.
  - **Mobile Adaptations**: Responsive column collapsing (sidebar stacks under main content) and horizontal tab scroll views.

## [1.1.0] - 2026-06-12

### Added
- **Dynamic Theme Layouts & Shaders**: Completely unique visual layouts, styles, and animations for each theme:
  - **Sakura Pink**: Cute round boxes, pink accents, and falling cherry blossom petals.
  - **Cyber Grape**: 2000s Spacehey/MySpace retro social network theme. Features flat boxes with solid borders, standard system fonts (`Verdana`/`Georgia`), customSpacehey topbar/navigation header bar (with retro search form and text links separated by `|`), and a custom-generated seamless dark purple damask wallpaper background (`grape_damask.png`).
  - **Matrix Green**: A retro green terminal web browser interface frame wrapper. Features a window titlebar with window manager control buttons (`-`, `[ ]`, `X`), a retro address bar row showing URL `https://hanasaku.com/`, pixelated terminal tab selections, and glowing neon-green monospaced fonts (`Press Start 2P`, `Courier New`).
  - **ThemeShader Backdrop**: High-performance `<canvas>` rendering component in `App.jsx` dynamically drawing custom backdrop graphics: cherry blossom drifts (`sakura`), floating purple sparkles (`grape`), or terminal digital code streams (`matrix`).

### Changed
- **Content Area Width Fix**: Expanded layout wrap maximum width from `1100px` to `1400px` (utilizing `96%` viewport width) to resolve excessive empty space on the left and right sides of large displays.
- **Mobile Responsiveness Overhaul**: Created mobile-first responsive layout rules for all three themes. Optimized top navigations (added horizontal-swipe scroll containers for Spacehey and Matrix tabs), centered top bar elements, adjusted grid stacks for cards and logging fields, and scaled down calendar cell sizes for small viewports.
- **User Profile Renaming**: Updated default user name from "Priya" to "Hana" in the dashboard welcome text and sidebar profile header as requested.

### Fixed
- **JSX Compilation Errors**: Fixed 11 compilation issues in [src/App.jsx](file:///e:/hanasaku/src/App.jsx) caused by duplicate `className` declarations. All duplicate class declarations have been cleanly merged (e.g., `className="body ..."`).
- **Cleanup**: Deleted unused, scaffolded `src/App.css` styling sheet.

## [1.0.0] - 2026-06-12

### Added
- **Initial React Port**: Scaffolded a new Vite + React environment from the static HTML cycle tracker demo in the Downloads folder.
- **State Integration**: Ported all layout pages and interactive tabs, the daily logging system forms (moods, symptoms, BBT, discharge, notes), calendar grids, analytics trends/common symptoms charts, and medication taken/skip check-offs to modern React state management.
- **Production Build Testing**: Verified and compiled clean web bundle using `npm run build`.
