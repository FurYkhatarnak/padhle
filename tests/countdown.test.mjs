import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const script = html.match(/<script>([\s\S]+?)<\/script>/)[1];
new vm.Script(script);
const timer = script.slice(script.indexOf('const examInput ='), script.indexOf('/* ===', script.indexOf('function updateCountdownChip')));
function setup(value) {
  const nodes = {};
  for (const id of ['examDate', 'cdD', 'cdH', 'cdM', 'cdS', 'topbarLiveTimer']) {
    assert.ok(html.includes(`id="${id}"`));
    nodes[id] = { addEventListener(_, callback) { this.change = callback; } };
  }
  const context = vm.createContext({
    document: { getElementById: id => nodes[id] },
    localStorage: { getItem: () => value, setItem: (_, v) => { value = v; } }
  });
  vm.runInContext(timer, context);
  return {nodes, tick: context.updateCountdownChip, saved: () => value};
}
test('counts down to 09:00 IST and clears the tiles on expiry', () => {
  const {nodes, tick} = setup('2027-05-02');
  tick(new Date('2027-05-01T03:29:59Z'));
  assert.equal(nodes.topbarLiveTimer.textContent, '[1d 00h 00m 01s]');
  tick(new Date('2027-05-02T03:30:00Z'));
  assert.equal(nodes.cdD.textContent, '--');
  assert.match(nodes.topbarLiveTimer.textContent, /LIVE/);
});
test('saving and clearing a date updates the stored preference', () => {
  const {nodes, saved} = setup('');
  for (const value of ['2028-03-11', '']) {
    nodes.examDate.value = value;
    nodes.examDate.change();
    assert.equal(saved(), value);
  }
  assert.equal(nodes.cdS.textContent, '--');
});
