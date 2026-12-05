# PULSE Korea

A business education and intelligence workspace connecting universities, researchers, companies, markets and opportunities, with a Korea-first focus.

## Design contract

The approved Faculty Intelligence concept is the visual source of truth: neutral paper-white surfaces, carbon-black sans-serif typography, deep crimson used selectively, flat navigation with a thin active indicator, open information rows, restrained dividers and an oversized layered paper Wave Field (Continuum V5). No gold glow, glossy cards, beige color wash or decorative metrics.

The application homepage is an intelligence workspace, not a marketing landing page. Strategic Continuum is an interactive navigation aid, not the sole way to access modules.

## Initial scope

- Home: Strategic Continuum, intelligence brief, continue exploring, opportunity radar, cross-module discovery and recent activity.
- Faculty Intelligence: research discovery, filters, selection, detail views, saved researchers and comparison.
- Other modules remain explicitly planned until their workflows are implemented.
- Example records are fictional/demo data, not verified academic records or current news.

The frontend is static HTML, CSS and JavaScript with no backend or dependencies. Serve the repository root with `python -m http.server 8000` and open http://localhost:8000 No credentials or personal user data belong in this repository.

## Verification

Run `node tests/smoke.cjs` for dependency-free render and state-transition smoke tests. These use a minimal DOM stub and do not replace browser, accessibility or screenshot testing.

The wave is a standalone SVG interpretation of the approved artwork, not a photorealistic reproduction. Search, filters, map, comparison, and local saved records are implemented for the faculty demo. Home links to planned modules; those modules deliberately show an honest planned state. No authentication, backend, live feeds or deployment have been configured.
