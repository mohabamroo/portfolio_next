// Run after npm run build
const assert = require('node:assert/strict');
const html = require('node:fs').readFileSync('.next/server/app/index.html', 'utf8');
assert.equal(html.match(/<h1\b/g)?.length, 1);
assert.ok(html.includes('href="#projects"') && html.indexOf('id="projects"') < html.indexOf('id="services"'), 'Work is reachable directly and precedes services');
assert.equal(html.match(/<article\b/g)?.length, 8);
assert.ok(!html.includes('tel:+110****8725'));
for (const [,id] of html.matchAll(/href="#([\w-]+)"/g)) assert.ok(html.includes(`id="${id}"`), id);
