# pratyushmaini.github.io

Personal site of Pratyush Maini built with Jekyll on top of the al-folio theme.  
This repository now contains only the pieces that are actually used for the site so it is much easier to navigate than the upstream template.

## Repository layout

- `_config.yml` – global site configuration, navigation, analytics, and plugin settings.
- `_pages/` – content pages such as `about.md`, `blog.md`, `publications.md`, and `teaching.md`.
- `_posts/` – blog posts written in Markdown (see the existing examples from 2023 and 2025).
- `_bibliography/papers.bib` – publication metadata consumed by the Publications page.
- `_includes/`, `_layouts/`, `_sass/`, `_plugins/` – theme building blocks and custom Liquid/Ruby helpers.
- `assets/` – images, css, js, pdfs, and notebooks referenced throughout the site.
- `blog/` – static resources (plots, screenshots, etc.) that belong to individual posts.
- `docs/error-log.md` – running list of the outstanding issues and the fixes applied so far.

## Local development

The production workflow (see `.github/workflows/deploy.yml`) builds the site with Ruby 3.2.2 and Bundler 2.5.7. Reproducing that environment locally avoids subtle dependency differences.

### Prerequisites

1. Ruby 3.2.x (matching GitHub Actions) and a working `gem` command.
2. Bundler `2.5.7` installed for that Ruby (`gem install bundler -v 2.5.7`).
3. Node.js (optional, only needed if you plan to run Prettier).

### Install dependencies

```bash
bundle install
# optional – install Prettier for local formatting checks
npm install
```

> **Heads-up:** At the time of writing the Codex sandbox cannot download Bundler 2.5.7, so the build fails inside this environment. See `docs/error-log.md` for details and workarounds.

### Run the site locally

```bash
bundle exec jekyll serve --livereload
```

The site will be available at `http://127.0.0.1:4000`. The `_site/` folder is generated automatically and is no longer tracked in git.

### Formatting helpers

```bash
# format Liquid/Markdown/HTML snippets
npx prettier . --write
```

Prettier only relies on the two packages listed in `package.json`.

## Content workflow

- **Landing page:** `_pages/about.md` controls the main content, including the talks, publications grid, and interactive dropdowns.
- **Blog posts:** add Markdown files to `_posts/` using the existing front-matter as a template. Place large assets under `blog/<year>/<slug>/`.
- **Publications:** keep `_bibliography/papers.bib` in sync. The page uses tags such as `selected=true` and `keywords` to populate the tabs.
- **Teaching / other pages:** edit the corresponding files under `_pages/`.
- **Static assets:** drop new images, pdfs, or json files under `assets/` and reference them with `{% link %}` or `{% asset_path %}` helpers.

## Deployment

Every push to the `main` branch triggers `.github/workflows/deploy.yml`, which:

1. Installs Ruby 3.2.2 and the specified gems.
2. Builds the site with `bundle exec jekyll build`.
3. Runs `purgecss` to trim unused CSS.
4. Deploys the resulting `_site` folder to `gh-pages`.

No other GitHub Actions remain—anything unrelated to deploying this personal site has been removed.

## Maintenance & troubleshooting

- Track open issues and confirmed fixes in `docs/error-log.md`.
- Keep `_config.yml` tidy by removing options you are not using; this prevents the site from attempting to load third-party services (e.g., Disqus) with placeholder values.
- When adding a new dependency, prefer editing `Gemfile` or `package.json` rather than committing generated folders such as `_site/` or `node_modules/`.

Feel free to open an issue or start a discussion in this repository if you need to revisit any of the removed infrastructure (Docker, lighthouse, etc.) in the future.
