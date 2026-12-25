import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

const guides = [
  {number: '01', title: 'Start with a few lines', text: 'Turn a list of items into an org chart, a process or a family tree. Your own widgets are the nodes.', to: '/docs/getting-started'},
  {number: '02', title: 'Lines that stay readable', text: 'Edges go around nodes, labels and each other, also while people move things.', to: '/docs/nodes-and-edges'},
  {number: '03', title: 'Let people edit', text: 'Selection, ports, connections, groups, copy and paste, and undo for every change.', to: '/docs/editing'},
];

function DiagramPreview() {
  return <div className={styles.preview} aria-label="Diagram showing a document connected to layout and routing, then to a shared surface" role="img">
    <div className={styles.previewBar}><span className={styles.statusDot} /> One document. Many connections.<span>DG / 01</span></div>
    <svg viewBox="0 0 620 380" aria-hidden="true">
      <defs><pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="currentColor" opacity=".14" /></pattern></defs>
      <rect width="620" height="380" fill="url(#dots)" />
      <g fill="none" stroke="currentColor" strokeWidth="2" className={styles.connections}>
        <path d="M164 190H198Q210 190 210 178V102Q210 90 222 90H258M164 190H198Q210 190 210 202V278Q210 290 222 290H258" />
        <path d="M398 90H422Q434 90 434 102V178Q434 190 446 190H466M398 290H422Q434 290 434 278V202Q434 190 446 190H466" />
      </g>
      <g className={styles.diagramNode}><rect x="24" y="150" width="140" height="80" rx="12"/><rect x="258" y="50" width="140" height="80" rx="12"/><rect x="258" y="250" width="140" height="80" rx="12"/><rect x="466" y="150" width="130" height="80" rx="12"/></g>
      <g className={styles.nodeText} fontSize="15" fontWeight="600"><text x="44" y="185">Document</text><text x="278" y="85">Layout</text><text x="278" y="285">Routing</text><text x="486" y="185">Surface</text></g>
      <g className={styles.nodeCaption} fontSize="11"><text x="44" y="205">Nodes + connections</text><text x="278" y="105">Place with purpose</text><text x="278" y="305">Make paths readable</text><text x="486" y="205">Build interactions</text></g>
      <g fill="currentColor" className={styles.connections}><circle cx="164" cy="190" r="4"/><circle cx="258" cy="90" r="4"/><circle cx="258" cy="290" r="4"/><circle cx="466" cy="190" r="4"/></g>
    </svg>
    <div className={styles.previewFooter}><span>Organization</span><span>Process</span><span>Family</span><span>Node editor</span></div>
  </div>;
}

export default function Home(): ReactNode {
  return <Layout title="dgramz — Flutter diagrams" description="Org charts, process diagrams, family trees and node editors for Flutter.">
    <main>
      <section className={`container ${styles.hero}`}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}><span /> FLUTTER DIAGRAM TOOLKIT</p>
          <Heading as="h1">Give your ideas<br /><em>connections.</em></Heading>
          <p className={styles.intro}>Org charts, process diagrams, family trees and node editors for Flutter, from one package.</p>
          <div className={styles.buttons}>
            <Link className="button button--primary button--lg" to="/docs/getting-started">Start building <span aria-hidden="true">↗</span></Link>
            <Link className={styles.secondaryLink} to={`pathname://${useBaseUrl('/gallery/')}`}>Explore the gallery <span aria-hidden="true">→</span></Link>
          </div>
          <p className={styles.releaseNote}>Alpha · Built for Flutter</p>
        </div>
        <DiagramPreview />
      </section>
      <section className={styles.guideSection}>
        <div className="container">
          <div className={styles.sectionHeading}><p className={styles.eyebrow}>GUIDES</p><Heading as="h2">Simple to start, room to grow.</Heading></div>
          <div className={styles.guides}>{guides.map(guide => <Link className={styles.guide} to={guide.to} key={guide.title}><span className={styles.guideNumber}>{guide.number}</span><Heading as="h3">{guide.title}</Heading><p>{guide.text}</p><span className={styles.guideLink}>Read the guide <span aria-hidden="true">↗</span></span></Link>)}</div>
        </div>
      </section>
    </main>
  </Layout>;
}
