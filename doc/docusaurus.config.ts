import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Dgramz',
  tagline: 'Connected interfaces, built with Flutter',
  favicon: 'img/dgramz.svg',
  url: process.env.DOCS_URL ?? 'https://ahnaineh.github.io',
  baseUrl: process.env.DOCS_BASE_URL ?? '/org_chart/',
  trailingSlash: true,
  organizationName: 'ahnaineh',
  projectName: 'org_chart',
  deploymentBranch: 'gh-pages',
  onBrokenLinks: 'throw',
  i18n: {defaultLocale: 'en', locales: ['en']},
  presets: [['classic', {
    docs: {sidebarPath: './sidebars.ts', breadcrumbs: true},
    blog: false,
    theme: {customCss: './src/css/custom.css'},
  } satisfies Preset.Options]],
  markdown: {mermaid: true, hooks: {onBrokenMarkdownLinks: 'throw'}},
  themes: ['@docusaurus/theme-mermaid'],
  plugins: [() => ({
    name: 'dart-source-examples',
    configureWebpack: () => ({module: {rules: [
      {test: /\.dart$/, resourceQuery: /raw/, type: 'asset/source'},
    ]}}),
  })],
  themeConfig: {
    colorMode: {defaultMode: 'light', respectPrefersColorScheme: true},
    announcementBar: {
      id: 'diagram-alpha-checkout',
      content: `Dgramz is in preparation. This preview documents the current alpha. <a href="${process.env.DOCS_BASE_URL ?? '/org_chart/'}docs/7.0.0-changelog/">Release status</a>`,
      backgroundColor: '#eef2fc', textColor: '#243c74', isCloseable: true,
    },
    navbar: {
      title: 'Dgramz',
      logo: {alt: 'Dgramz', src: 'img/dgramz.svg'},
      items: [
        {type: 'docSidebar', sidebarId: 'tutorialSidebar', label: 'Guides', position: 'left'},
        {to: '/docs/6.0.0-examples/01-live-playground', label: 'Gallery', position: 'left'},
        {to: '/docs/roadmap', label: 'Roadmap', position: 'left'},
        {href: 'https://github.com/ahnaineh/org_chart', label: 'Source', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {title: 'Learn', items: [
          {label: 'Installation', to: '/docs/2.0.0-getting-started/01-installation'},
          {label: 'Gallery', to: '/docs/6.0.0-examples/01-live-playground'},
          {label: 'Architecture', to: '/docs/diagram-architecture'},
        ]},
        {title: 'Project', items: [
          {label: 'Migration', to: '/docs/2.0.0-getting-started/04-migration-guide'},
          {label: 'Release status', to: '/docs/7.0.0-changelog'},
          {label: 'Report an issue', href: 'https://github.com/ahnaineh/org_chart/issues'},
        ]},
      ],
    },
    prism: {theme: prismThemes.github, darkTheme: prismThemes.dracula,
      additionalLanguages: ['dart', 'yaml', 'bash']},
    docs: {sidebar: {hideable: true, autoCollapseCategories: true}},
    tableOfContents: {minHeadingLevel: 2, maxHeadingLevel: 3},
    mermaid: {theme: {light: 'neutral', dark: 'dark'}},
  } satisfies Preset.ThemeConfig,
};
export default config;
