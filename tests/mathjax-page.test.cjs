const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('mathjax-page.js', 'utf8');
const settle = () => new Promise(resolve => setImmediate(resolve));

function page(math) {
  const listeners = new Map();
  const statusNodes = [];
  const main = {isConnected: true, append(node) {statusNodes.push(node)},
    addEventListener(name, fn, capture) {listeners.set(name, {fn, capture})}};
  const document = {querySelector: () => main,
    getElementById: id => statusNodes.find(node => node.id === id),
    createElement: () => ({setAttribute() {}})};
  vm.runInNewContext(source, {document, window: {MathJax: math}});
  return {main, listeners, statusNodes};
}

test('typesets the inserted lesson only after MathJax startup resolves', async () => {
  let ready;
  const calls = [];
  const math = {startup: {promise: new Promise(resolve => {ready = resolve})}};
  const {main} = page(math);
  await settle();
  assert.equal(calls.length, 0);
  math.typesetPromise = async nodes => calls.push(...nodes);
  ready();
  await settle();
  assert.deepEqual(calls, [main]);
});

test('opening details serializes rendering and closing does not rerender', async () => {
  let release;
  const calls = [];
  const {main, listeners} = page({startup: {promise: Promise.resolve()},
    typesetPromise: nodes => {calls.push(...nodes); return calls.length === 1
      ? new Promise(resolve => {release = resolve}) : Promise.resolve()}});
  await settle();
  const details = {tagName: 'DETAILS', open: true, isConnected: true};
  const toggle = listeners.get('toggle');
  assert.equal(toggle.capture, true);
  toggle.fn({target: details});
  toggle.fn({target: {tagName: 'DETAILS', open: false, isConnected: true}});
  await settle();
  assert.deepEqual(calls, [main]);
  release();
  await settle();
  assert.deepEqual(calls, [main, details]);
});

test('CDN failure shows a readable status even after the catalog removes the footer', async () => {
  const {statusNodes} = page({});
  await settle();
  assert.equal(statusNodes.length, 1);
  assert.equal(statusNodes[0].hidden, false);
  assert.match(statusNodes[0].textContent, /obnov stránku/);
});

test('a failed pass does not block a later successful details render', async () => {
  let attempts = 0;
  const {listeners, statusNodes} = page({startup: {promise: Promise.resolve()},
    typesetPromise: async () => {if (++attempts === 1) throw new Error('temporary failure')}});
  await settle();
  assert.equal(statusNodes[0].hidden, false);
  listeners.get('toggle').fn({target: {tagName: 'DETAILS', open: true, isConnected: true}});
  await settle();
  assert.equal(attempts, 2);
  assert.equal(statusNodes[0].hidden, true);
});
