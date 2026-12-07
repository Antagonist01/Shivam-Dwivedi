import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import { projects, galleryProjects, themes, validTheme, filterProjects, searchPortfolio, contactLink, profile } from '../assets/content.js';
import { sculpturePoint } from '../assets/sculpture.js';

test('each workflow sculpture is distinct, closed and stays inside its drawing bounds', () => {
  const shapes = [];
  for (const stage of ['brief', 'build', 'verify', 'ship']) {
    const shape = [];
    for (let strand = 0; strand < 36; strand++) {
      const v = strand / 36 * Math.PI * 2;
      const first = sculpturePoint(stage, 0, v);
      const last = sculpturePoint(stage, Math.PI * 2, v);
      first.forEach((value, axis) => assert.ok(Math.abs(value - last[axis]) < 1e-9));
      for (let point = 0; point <= 128; point++) {
        const position = sculpturePoint(stage, point / 128 * Math.PI * 2, v);
        assert.ok(position.every(value => Number.isFinite(value) && Math.abs(value) < 205));
        shape.push(...position);
      }
    }
    shapes.push(JSON.stringify(shape));
  }
  assert.equal(new Set(shapes).size, 4);
});

test('theme preferences accept only the three supported palettes', () => {
  for (const theme of themes) assert.equal(validTheme(theme), theme);
  for (const value of [null, '', '__proto__', 'javascript:alert(1)', 'red']) assert.equal(validTheme(value), 'violet');
});

test('project filters preserve all work and separate web products from Python/data work', () => {
  assert.equal(projects.length, 6);
  assert.equal(new Set(projects.map(item => item.id)).size, 6);
  assert.deepEqual(filterProjects('web').map(item => item.id), ['paisa', 'drift']);
  assert.deepEqual(filterProjects('data').map(item => item.id), ['ops-review', 'carbon', 'sales', 'records']);
  assert.equal(filterProjects().length, 6);
  assert.deepEqual(filterProjects('unknown'), []);
});

test('quick find supports case-insensitive multiple terms and empty or unmatched searches', () => {
  assert.ok(searchPortfolio(' PYTHON   STREAMLIT ').some(item => item.id === 'carbon'));
  assert.deepEqual(searchPortfolio('paisa typescript').map(item => item.id), ['paisa']);
  assert.ok(searchPortfolio('mca').some(item => item.id === 'about'));
  assert.ok(searchPortfolio('email').some(item => item.id === 'contact'));
  assert.ok(searchPortfolio('ops review azure').some(item => item.id === 'ops-review'));
  assert.equal(searchPortfolio('').length, 26);
  assert.deepEqual(searchPortfolio('<script>alert(1)</script>'), []);
});

test('contact drafts encode visitor text and keep names out of email headers', () => {
  const link = contactLink('  Sam\r\nBcc:other@example.test ', 'A & B?\nKeep #draft + details.');
  const url = new URL(link);
  assert.equal(url.protocol, 'mailto:');
  assert.equal(url.pathname, profile.email);
  assert.equal(url.searchParams.get('subject'), 'Portfolio enquiry from Sam Bcc:other@example.test');
  assert.match(url.searchParams.get('body'), /A & B\?\nKeep #draft \+ details\./);
  assert.deepEqual([...url.searchParams.keys()], ['subject', 'body']);
});

test('project destinations are HTTPS and descriptions distinguish prototypes from employer systems', () => {
  for (const project of projects) {
    if (project.source) assert.ok(project.source.startsWith('https://github.com/Antagonist01/'));
    else assert.ok(project.live, 'Private-source projects link to their public app');
    if (project.live) assert.equal(new URL(project.live).protocol, 'https:');
    assert.ok(project.decisions.length >= 3);
  }
  assert.match(projects.find(item => item.id === 'records').note, /separate from the employer MS SQL/);
  assert.match(projects.find(item => item.id === 'carbon').note, /prototype/);
  assert.match(projects.find(item => item.id === 'sales').note, /one Amazon dashboard/);
});

test('the static page preserves source links and has a card and case-study control for every project', () => {
  const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  for (const project of projects) {
    assert.ok(html.includes('data-project-card="' + project.id + '"'));
    assert.ok(html.includes('data-project="' + project.id + '"'));
    assert.ok(html.includes('href="' + (project.source || project.live) + '"'));
    if (project.live) assert.ok(html.includes('href="' + project.live + '"'));
    if (project.screenshot) assert.ok(fs.statSync(new URL('../' + project.screenshot, import.meta.url)).size > 0);
  }
  const resume = fs.readFileSync(new URL('../resume.html', import.meta.url), 'utf8');
  assert.ok(![html, resume].some(page => page.includes('https://github.com/Antagonist01/Expense-Tracker')), 'Private source is not presented as a public link');
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(ids.length, new Set(ids).size, 'No duplicate IDs');
  for (const [, target] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(target), target);
  for (const theme of themes) assert.ok(html.includes('name="theme" value="' + theme + '"'));
});


test('the project archive has public HTTPS links, local captures and static descriptions', () => {
  const html=fs.readFileSync(new URL('../index.html', import.meta.url),'utf8');
  const combined=[...projects,...galleryProjects];
  assert.equal(new Set(combined.map(p=>p.id)).size,combined.length);
  for(const p of galleryProjects){
    assert.equal(new URL(p.live).protocol,'https:');
    assert.ok(p.source.startsWith('https://github.com/Antagonist01/'));
    assert.ok(html.includes('data-project="'+p.id+'"'));
    assert.ok(html.includes('href="'+p.live+'"'));
    assert.ok(fs.statSync(new URL('../'+p.screenshot,import.meta.url)).size>2500);
    assert.ok(searchPortfolio(p.title).some(i=>i.id===p.id));
  }
  assert.equal(galleryProjects.filter(p=>p.group==='portfolio').length,4);
  assert.match(galleryProjects.find(p=>p.id==='jinwoo').note,/fictional/i);
});
