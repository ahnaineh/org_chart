import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    {type: 'category', label: 'Start here', collapsed: false, items: [
      '1.0.0-introduction/01-welcome',
      '2.0.0-getting-started/01-installation',
      '1.0.0-introduction/03-comparison',
      '1.0.0-introduction/02-features',
      '6.0.0-examples/01-live-playground',
    ]},
    {type: 'category', label: 'Core guides', collapsed: false, items: [
      '2.0.0-getting-started/02-basic-usage',
      'guides/surface', 'guides/layout', 'guides/routing',
      'guides/editing', 'guides/workers',
    ]},
    {type: 'category', label: 'Organization diagrams', items: [
      '3.0.0-orgchart/01-overview', '3.0.0-orgchart/02-controller',
      '3.0.0-orgchart/03-widget',
    ]},
    {type: 'category', label: 'Family diagrams', items: [
      '4.0.0-genogram/01-overview', '4.0.0-genogram/02-controller',
      '4.0.0-genogram/03-widget',
    ]},
    {type: 'category', label: 'Extend and migrate', items: [
      'diagram-architecture', 'guides/extensions', '2.0.0-getting-started/04-migration-guide',
      'roadmap', '7.0.0-changelog',
    ]},
  ],
};
export default sidebars;
