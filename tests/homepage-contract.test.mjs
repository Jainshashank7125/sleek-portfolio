import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const root = process.cwd();
const read = (relativePath) =>
  readFileSync(path.join(root, relativePath), 'utf8');

test('homepage content uses the approved positioning and qualitative proof', () => {
  const hero = read('src/config/Hero.tsx');
  const fieldNotes = JSON.parse(read('src/config/field-notes-content.json'));

  assert.match(hero, /Product-Oriented Full-Stack Engineer/);
  assert.equal(fieldNotes.proof.headline, 'Complex workflows, made reliable.');
  assert.deepEqual(
    fieldNotes.proof.items.map((item) => item.title),
    ['End-to-end ownership', 'Built for recovery'],
  );
  assert.equal(
    fieldNotes.featuredWorkflow.title,
    'Scaling Healthcare Document Ingestion',
  );
  assert.equal(fieldNotes.homepageProjects.length, 3);
});

test('homepage selections point to three healthcare projects and two published notes', () => {
  const fieldNotes = JSON.parse(read('src/config/field-notes-content.json'));
  const projects = read('src/config/Projects.tsx');

  for (const slug of fieldNotes.homepageProjects) {
    assert.match(projects, new RegExp(slug.replaceAll('/', '\\/')));
  }

  for (const slug of [
    'idempotent-webhook-pipeline',
    'per-pr-ephemeral-databases',
  ]) {
    const sourcePath = path.join(root, `src/data/blog/${slug}.mdx`);
    assert.ok(existsSync(sourcePath));
    assert.match(read(`src/data/blog/${slug}.mdx`), /isPublished:\s*true/);
  }
});

test('homepage composition renders the kinetic redesign with every section once', () => {
  const page = read('src/app/page.tsx');
  const redesign = read('src/components/redesign/Redesign.tsx');
  const css = read('src/components/redesign/redesign.css');

  assert.match(page, /<Redesign\s*\/>/);
  for (const id of ['top', 'own', 'results', 'work', 'story', 'experience', 'writing', 'contact']) {
    const matches = redesign.match(new RegExp(`id="${id}"`, 'g')) ?? [];
    assert.equal(matches.length, 1, `section #${id} appears once`);
  }
  assert.match(redesign, /id="splash"/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  assert.match(redesign, /href="\/projects\/healthcare-document-ingestion"/);
  assert.match(redesign, /href="\/blog\/per-pr-ephemeral-databases"/);
});
