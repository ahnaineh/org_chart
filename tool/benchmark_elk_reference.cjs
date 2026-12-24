// node tool/benchmark_elk_reference.cjs /tmp/dgramz-elk-reference/node_modules/elkjs
// Run qualify_elk_reference.dart first. No package runtime dependency is added.
const fs = require('node:fs');
const path = require('node:path');
const { performance } = require('node:perf_hooks');
const moduleDir = path.resolve(process.argv[2]);
const loadStart = performance.now();
const ELK = require(path.join(moduleDir, 'lib/elk.bundled.js'));
const elk = new ELK();
const initializationMs = performance.now() - loadStart;
const version = JSON.parse(fs.readFileSync(path.join(moduleDir, 'package.json'))).version;
const fixtures = JSON.parse(fs.readFileSync('/tmp/dgramz-elk-fixtures.json')).fixtures;
const placement = process.argv[3] || 'BRANDES_KOEPF';
if (!['BRANDES_KOEPF','NETWORK_SIMPLEX'].includes(placement)) throw Error('Unsupported trial placement');
const options = {
  'elk.layered.nodePlacement.strategy': placement,
  'elk.algorithm': 'layered', 'elk.direction': 'DOWN',
  'elk.edgeRouting': 'ORTHOGONAL', 'elk.randomSeed': '1',
  'elk.spacing.nodeNode': '35', 'elk.layered.spacing.nodeNodeBetweenLayers': '90',
  'elk.spacing.edgeNode': '16', 'elk.layered.spacing.edgeNodeBetweenLayers': '16',
  'elk.spacing.edgeEdge': '12', 'elk.layered.spacing.edgeEdgeBetweenLayers': '12',
  'elk.spacing.edgeLabel': '6', 'elk.spacing.labelLabel': '6',
};
function input(f) {
  const children = f.nodes.map(n => ({...n,ports:[],layoutOptions:{'elk.portConstraints':'FIXED_POS'}}));
  const nodes = new Map(children.map(n=>[n.id,n]));
  const edges = f.edges.map(e=> {
    const source=nodes.get(e.source),target=nodes.get(e.target);
    const s=`${e.id}:source`,t=`${e.id}:target`;
    source.ports.push({id:s,x:e.sourcePortX,y:source.height,width:0,height:0,layoutOptions:{'elk.port.side':'SOUTH'}});
    target.ports.push({id:t,x:e.targetPortX,y:0,width:0,height:0,layoutOptions:{'elk.port.side':'NORTH'}});
    return {id:e.id,sources:[s],targets:[t],labels:[{id:`${e.id}:label`,text:`Relation ${e.id}`,width:e.labelWidth,height:e.labelHeight,
      layoutOptions:{'elk.edgeLabels.placement':'CENTER','elk.edgeLabels.inline':'true'}}]};
  });
  return {id:'root',layoutOptions:options,children,edges};
}
function normalize(result) {
  return {nodes:result.children.map(({id,x,y,width,height})=>({id,x,y,width,height})),
    edges:result.edges.map(e=>{
      if(e.sections?.length!==1 || e.labels?.length!==1) throw Error(`Unexpected topology ${e.id}`);
      const s=e.sections[0],l=e.labels[0];
      return {id:e.id,points:[s.startPoint,...(s.bendPoints||[]),s.endPoint],
        label:{x:l.x,y:l.y,width:l.width,height:l.height}};
    })};
}
(async()=> {
  const known = new Set((await elk.knownLayoutOptions()).map(o=>o.id));
  for(const key of [...Object.keys(options),'elk.portConstraints','elk.port.side','elk.edgeLabels.placement','elk.edgeLabels.inline']) {
    if(!known.has(key.replace(/^elk\./,'org.eclipse.elk.'))) throw Error(`Unknown option ${key}`);
  }
  const records=[];
  for(const f of fixtures) {
    let scene,stable=true;
    const samples=[];
    for(let run=0;run<(f.warmup?1:5);run++) {
      const start=performance.now();
      const graph=input(f);
      const converted=performance.now();
      const result=await elk.layout(graph);
      const computed=performance.now();
      const geometry=normalize(result);
      const finished=performance.now();
      if(scene && JSON.stringify(scene)!==JSON.stringify(geometry)) stable=false;
      scene=geometry;
      samples.push({adapterMs:converted-start,layoutMs:computed-converted,normalizeMs:finished-computed,totalMs:finished-start});
    }
    if(!f.warmup) records.push({count:f.count,crossLinks:f.crossLinks,samples,stableGeometry:stable,scene});
    console.log(`ELK ${f.count} crossLinks=${f.crossLinks}: ${samples.map(s=>s.totalMs.toFixed(1)).join(', ')} ms`);
  }
  fs.writeFileSync('/tmp/dgramz-elk-results.json',JSON.stringify({version,nodeVersion:process.version,initializationMs,options,
    scope:'Node/V8 ELK versus separate Flutter test-VM baseline. Same measured dimensions and fixed relative ports; different layout objectives and runtimes. No UI, browser, worker transport or rendering. 30-node warmups then five samples per scenario.',records},null,2));
})().catch(e=>{console.error(e);process.exitCode=1;});
