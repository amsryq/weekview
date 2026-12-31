<div align="center">
	<br />
	<picture>
		<source media="(prefers-color-scheme: dark)" srcset="apps/web/public/images/logo-dark.svg">
		<source media="(prefers-color-scheme: light)" srcset="apps/web/public/images/logo-light.svg">
		<img height="150" alt="weekview" src="apps/web/public/images/logo-light.svg" />
	</picture>
	<br />
	<p align="center">A modern web application for generating and customizing weekly schedules for students.</p>

[![Code Size](https://img.shields.io/github/languages/code-size/amsryq/weekview?color=blue)](https://github.com/amsryq/weekview)
[![License](https://img.shields.io/github/license/amsryq/weekview?color=007ec6)](https://github.com/amsryq/weekview/blob/master/LICENSE)

</div>

---

**weekview** is a web application for generating, organizing, and customizing weekly class schedules for students.

It streamlines timetable creation with direct schedule importing from UiTM portals, intuitive course management, visual customization options, and high-resolution exports.

## Features

- **UiTM Timetable Importer**\
  Import class schedules directly using student IDs or course codes from UiTM iCress and MyStudent portals.

- **Interactive Timetable Grid**\
  View weekly class schedules in a clean, visual grid with automatic time positioning and overlap detection.

- **Course & Session Management**\
  Add, edit, or customize courses, class groups, room locations, and time slots with ease.

- **Visual Customization**\
  Personalize timetable appearance with custom color themes, course color pickers, and light/dark modes.

- **Export & Download**\
  Export timetables directly to high-resolution PNG or SVG images for saving or sharing.

## Getting Started

Use Bun 1.5.0 to install dependencies and run workspace scripts.

1. Install dependencies:
   ```bash
   bun install
   ```

2. Start the development server:
   ```bash
   bun run dev
   ```

3. Open the application in your browser.

## Development

- `bun run dev` starts the web development server.
- `bun run build` builds the application for production.
- `bun run lint` runs Oxlint and anti-slop linter checks.
- `bun run lint:write` automatically fixes fixable lint issues using Oxlint.
- `bun run typecheck` runs tsrs across all workspace packages, locally and in CI.
- `bun run db:up` starts the local Turso / SQLite database.

### License

weekview is licensed under the [MIT License](./LICENSE).

## Deployment targets

The default build targets the `weekview` Cloudflare Worker. Set `CLOUDFLARE_ENV` to `staging` or `production` before building to select a named Worker. Run `bun run cf deploy --prebuilt --dry-run` from `apps/web` to check the build without deploying.

For Node, run `bun run --filter web build:node`. Scraper sessions use process-local memory on Node and D1 on Cloudflare.
