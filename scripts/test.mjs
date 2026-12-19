import {test} from 'node:test';
import assert from 'node:assert/strict';
import {guides,categories,shortcuts,themes,themeToml} from '../public/data.js';
test('content integrity',()=>{
 assert.equal(new Set(guides.map(x=>x.id)).size,guides.length);
 for(const g of guides){assert.ok(categories.some(c=>c[0]===g.cat));assert.ok(g.steps.length);assert.ok(g.title&&g.desc&&g.undo);assert.match(g.source,/^https:\/\//);}
 assert.ok(guides.length>=50);assert.ok(shortcuts.length>=40);
});
test('theme exports use unique TOML tables and valid colours',()=>{
 for(const t of themes){
 const output=themeToml(t,.9,12);
 const sections=output.match(/^\[[^\]]+\]$/gm);
 assert.equal(new Set(sections).size,sections.length);
 assert.match(output,/opacity = 0.90/);assert.match(output,/size = 12.0/);
 for(const k of ['bg','fg','red','blue','accent','green','yellow','black','cyan','white'])assert.match(t[k],/^#[a-f0-9]{6}$/i);
 }
});
