# Dgramz documentation

These guides describe the current unreleased diagram checkout. Viewer releases
have their own version lifecycle. The existing numbered directory names are
legacy URL identifiers, not separate documentation versions; they are retained
so links continue to resolve. Navigation is organized by task in `sidebars.ts`.

## Develop and verify

From this directory:

```sh
npm ci
npm start -- --no-open
npm run typecheck
npm run build
```

From the repository root, after `flutter pub get`:

```sh
dart tool/check_doc_examples.dart
```

Every Dart code fence in `docs/` must be a complete library that analyzes against
the checkout. Examples may expose a factory or function taking a caller-owned
controller; prose must explain ownership and required inputs. Do not add ellipses,
undefined application types, or pseudo-code inside a Dart fence. The checker
extracts fences into ignored `.dart_tool/documentation_examples` and reports
source paths in generated files. CI runs both this check and the site build.

## Content ownership

- Installation owns the complete first-widget example and lifecycle pattern.
- Core guides own data, sizing/camera, placement, routing, editing, and execution.
- Organization/family pages document only domain-specific data and conventions.
- Architecture owns extension boundaries, not exhaustive constructor tables.
- `../ROADMAP.md` describes project direction. Internal mandatory release work is
  tracked in `../PRE_HOSTING_WORK.md` and must finish before hosting.
- Release status distinguishes the diagram checkout from the published viewer.
- Migration is the only place where removed APIs are recommended as search terms.

Read the current Dart source before documenting defaults, validation, and failure
behavior. Tests and builds are evidence for their checked scope, not proof of
universal routing quality. Do not manufacture release dates or copy historical
agent completion reports into user documentation.

Broken links fail the build. The previous external search configuration was
removed because its index was not qualified for these rewritten alpha docs.
The site uses native sidebar/navigation and browser Find until a current index
is available.

## Preview and publication

`npm run build` writes documentation to `build/`. From the repository root,
`dart tool/build_site.dart` builds both docs and the gallery, copying the gallery
to `doc/build/gallery/`. This produces one static artifact and never deploys. Use `npm run serve -- --host 127.0.0.1 --port 8123`
for local review. Dgramz branding is independent of the existing repository URL.
The default base is `/org_chart/`, matching the actual GitHub repository. Set
`DOCS_URL` and `DOCS_BASE_URL` for another verified hosting destination; the base
must start and end with `/`. No new domain or repository is assumed to exist.

Pushes no longer deploy this unfinished alpha. The manual Pages workflow checks
`release/readiness.json` through `tool/check_release_readiness.py` before building
an artifact or deploying. All five required slices and final release validation
must have reviewed evidence. These are internal release gates, not future roadmap
promises. Do not bypass the gate with the Docusaurus `deploy` command.

Docusaurus packages are pinned together at 3.10.2. The explicit TypeScript config
supports TypeScript 7, which removed the `baseUrl` option still present in the
Docusaurus shared configuration. Module aliases use relative `paths` instead.
