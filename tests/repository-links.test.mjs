import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {correctionUrl} from '../scripts/lib/correction-context.mjs';
import {passageCorrectionHref} from '../public/correction-links.js';

// The repository moved from streamentry to RunLumi on 2026-12-27. GitHub redirects the old
// address only until someone creates a repository there, so nothing readers use may rely on it.
const REPOSITORY='/RunLumi/LitMundi';
const root=new URL('../',import.meta.url);
const read=file=>readFileSync(new URL(file,root),'utf8');
const CURRENT=['src','public','scripts','.github','CONTRIBUTING.md'];
// The publication gate compares this address with the review evidence recorded in the
// catalogue. Those records keep the address they were written with.
const RECORDED_EVIDENCE='scripts/lib/quality.mjs';

const currentFiles=()=>execFileSync('git',['ls-files','-z','--',...CURRENT],{cwd:root,encoding:'utf8'})
  .split('\0').filter(file=>/\.(?:astro|css|html|js|json|md|mjs|py|ts|txt|ya?ml)$/.test(file)&&file!==RECORDED_EVIDENCE);

test('links and checks in current files name the repository at its RunLumi address',()=>{
  const files=currentFiles();
  assert.ok(files.length>50,'The file list must not be empty');
  const stale=files.filter(file=>/streamentry\/LitMundi/i.test(read(file)));
  assert.deepEqual(stale,[]);
});

test('every correction link and the deployed-site check use the same issue form',()=>{
  const expected='https://github.com'+REPOSITORY+'/issues/new';
  for(const href of [correctionUrl('w','e'),passageCorrectionHref('w','e','s')]){
    const url=new URL(href);
    assert.equal(url.origin+url.pathname,expected);
  }
  assert.ok(read('scripts/verify-deployed.py').includes('"'+REPOSITORY+'/issues/new"'));
});
