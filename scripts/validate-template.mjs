import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const raw=readFileSync(new URL('../workflow.json',import.meta.url),'utf8');
const workflow=JSON.parse(raw);
assert.equal(workflow.active,false,'Workflow must be inactive');
assert.equal(workflow.nodes.length,11);
const names=new Set(workflow.nodes.map(n=>n.name));
assert.equal(names.size,11,'Unique node names');
assert.equal(new Set(workflow.nodes.map(n=>n.id)).size,11,'Unique node IDs');
let edges=0;
for(const [from,groups] of Object.entries(workflow.connections)){
 assert(names.has(from), 'Unknown source: '+from);
 for(const [type,ports] of Object.entries(groups))for(const endpoint of ports.flat()){
  assert(names.has(endpoint.node),'Unknown destination: '+endpoint.node);
  assert.equal(endpoint.type,type);
  edges++;
 }
}
assert.equal(edges,10);
assert.equal(Object.keys(workflow.pinData).length,0);
assert(!workflow.id&&!workflow.versionId&&!workflow.meta,'Instance metadata must not be exported');
for(const n of workflow.nodes){
 assert(!n.credentials&&!n.webhookId,'Credential or webhook reference present: '+n.name);
 if(n.parameters.documentId){
  assert.equal(n.parameters.documentId.value,'REPLACE_WITH_TEST_SPREADSHEET_ID');
  assert(!n.parameters.documentId.cachedResultUrl);
  assert(!n.parameters.documentId.cachedResultName);
 }
}
for(const name of ['WSAPI Webhook','Order','Send WSAPI Reply']){
 assert.equal(workflow.nodes.find(n=>n.name===name).disabled,true,name+' must be disabled');
}
assert.equal(workflow.nodes.find(n=>n.name==='Send WSAPI Reply').parameters.url,'https://example.invalid/REPLACE_WITH_SANDBOX_REPLY_ENDPOINT');
assert.equal(workflow.nodes.find(n=>n.name==='Order').parameters.columns.value.Status,'Pending');
assert.deepEqual(raw.match(/https?:\/\/[^\s"\\]+/g),['https://example.invalid/REPLACE_WITH_SANDBOX_REPLY_ENDPOINT']);
console.log('PASS: valid inactive JSON, 11 unique nodes, 10 edges, no credential refs or live URLs, three sensitive nodes disabled.');
