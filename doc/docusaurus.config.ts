import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const baseUrl = process.env.DOCS_BASE_URL ?? '/org_chart/';

const config: Config = {
  title: 'dgramz',
  tagline: 'Diagrams for Flutter',
  favicon: 'img/dgramz.svg',
  url: process.env.DOCS_URL ?? 'https://ahnaineh.github.io',
  baseUrl,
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
  markdown: {hooks: {onBrokenMarkdownLinks: 'throw'}},
  themeConfig: {
    colorMode: {defaultMode: 'light', respectPrefersColorScheme: true},
    navbar: {
      title: 'dgramz',
      logo: {alt: 'dgramz', src: 'img/dgramz.svg'},
      items: [
        {type: 'docSidebar', sidebarId: 'guides', label: 'Guides', position: 'left'},
        {href: `pathname://${baseUrl}gallery/`, label: 'Gallery', position: 'left'},
        {href: 'https://github.com/ahnaineh/org_chart', label: 'Source', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {label: 'Getting started', to: '/docs/getting-started'},
        {label: 'Coming from org_chart', to: '/docs/from-org-chart'},
        {label: 'Report an issue', href: 'https://github.com/ahnaineh/org_chart/issues'},
      ],
    },
    prism: {theme: prismThemes.github, darkTheme: prismThemes.dracula,
      additionalLanguages: ['dart', 'yaml', 'bash']},
    docs: {sidebar: {hideable: true, autoCollapseCategories: true}},
    tableOfContents: {minHeadingLevel: 2, maxHeadingLevel: 3},
  } satisfies Preset.ThemeConfig,
};
export default config;
