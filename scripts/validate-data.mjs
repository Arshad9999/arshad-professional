import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');

const FORBIDDEN_PATTERNS = [
  /jeevamakeupstudio\.github\.io/i,
  /zeva-makeup-studio/i,
  /behance\.net/i,
  /heygen\.com/i
];

describe('Portfolio Projects Data Validation', () => {
  it('validates data/projects.json matches schema and mirrors data/projects.js', async () => {
    const schemaPath = path.join(repoRoot, 'data', 'projects.schema.json');
    const jsonPath = path.join(repoRoot, 'data', 'projects.json');
    const jsPath = path.join(repoRoot, 'data', 'projects.js');

    assert.ok(fs.existsSync(schemaPath), 'Missing data/projects.schema.json');
    assert.ok(fs.existsSync(jsonPath), 'Missing data/projects.json');
    assert.ok(fs.existsSync(jsPath), 'Missing data/projects.js');

    const rawJson = fs.readFileSync(jsonPath, 'utf8');
    const rawJs = fs.readFileSync(jsPath, 'utf8');
    for (const re of FORBIDDEN_PATTERNS) {
      assert.ok(!re.test(rawJson), `projects.json contains forbidden reference: ${re}`);
      assert.ok(!re.test(rawJs), `projects.js contains forbidden reference: ${re}`);
    }

    const catalog = JSON.parse(rawJson);
    const mod = await import(pathToFileURL(jsPath).href);

    assert.equal(catalog.schemaVersion, mod.portfolioMeta.schemaVersion);
    assert.deepEqual(mod.projects, catalog.projects);
    assert.ok(catalog.projects.length >= 6);
    assert.equal(new Set(catalog.projects.map((p) => p.id)).size, catalog.projects.length);
    assert.ok(mod.getProjectsByPortfolio('my-portfolio-site').length >= 1);
    assert.ok(mod.getProjectsByPortfolio('arshad-professional').length >= 1);
    assert.ok(mod.getProjectById('study-gate-exam'));
    assert.ok(mod.getProjectById('jaalnetra'));
    assert.ok(mod.getProjectById('mtech-cse-cas-course'));
    assert.ok(mod.getProjectById('era-university-siemens-itt'));
  });
});
