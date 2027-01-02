# Mohamed Benbah — Personal Site

Personal portfolio site for [@BENBAHmed](https://github.com/BENBAHmed), hosted
at <https://benbahmed.github.io/mohamedbenbah.github.io/>.

This site reuses the ECO-SYS portfolio starter. The upstream project and its
license attribution are listed in [LICENSE.md](./LICENSE.md).

## Features

- Responsive React and Vite site with Home, About, and Timeline pages
- Dark/light theme preferences and installable PWA support
- GitHub profile links and project starter examples
- Browser-local music player; cross-device sync is optional and disabled until
  a client-owned Worker URL is configured
- Optional API modules for GitHub sign-in and profile-click tracking; these
  require a client-owned API deployment and secrets

## Local development

This repository is designed to run as a submodule of the ECO-SYS workspace,
which provides the `eco-monorepo` local dependency:

```powershell
git submodule update --init --recursive
npm ci
npm run dev
```


Build the static site with:

```powershell
npm run build
```

The language metric table is regenerated as part of the build:

<!-- language-metrics:start -->
| Language | Equal starter share | Measured source share | Files | File types | Starter |
|----------|---------------------|-----------------------|-------|------------|---------|
| 🦀 Rust | 12.5% | 1.0% | 1 | `.rs` | [Open](./starters/rust/README.md) |
| 🐹 Go | 12.5% | 0.9% | 2 | `.go` | [Open](./starters/go/README.md) |
| 🐍 Python | 12.5% | 2.1% | 4 | `.py` | [Open](./starters/python/README.md) |
| 🔷 TypeScript | 12.5% | 53.5% | 24 | `.ts, .tsx` | [Open](./starters/typescript/README.md) |
| ⚡ JavaScript | 12.5% | 12.4% | 6 | `.js, .mjs, .cjs` | [Open](./starters/javascript/README.md) |
| 🗃️ SQL | 12.5% | 0.7% | 5 | `.sql` | [Open](./starters/sql/README.md) |
| 🎨 CSS | 12.5% | 28.7% | 5 | `.css` | [Open](./starters/css/README.md) |
| 🌐 HTML | 12.5% | 0.7% | 2 | `.html, .htm` | [Open](./starters/html/README.md) |
<!-- language-metrics:end -->

## Deployment and configuration

GitHub Pages is configured through the workflow in
[`.github/workflows/pages.yml`](./.github/workflows/pages.yml). Enable GitHub
Actions as the Pages source in this repository’s settings.

The static site builds without API credentials. Optional sign-in, follow
network, profile-click tracking, and music sync remain unavailable until their
client-owned services are deployed and configured. Put secrets only in the
service’s secret settings; never commit them or add them to public `VITE_*`
variables.

See [SECURITY.md](./SECURITY.md), [TERMS.md](./TERMS.md), and
[COOKIE_POLICY.md](./COOKIE_POLICY.md) for site policies.

ECOSYSTEM recommends learning all languages and starters.
