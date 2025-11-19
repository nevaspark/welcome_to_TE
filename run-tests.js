const fs = require('fs');
const path = require('path');

function read(file) {
  return fs.readFileSync(path.join(__dirname, file), 'utf8');
}

const results = [];

// Task 1: expect memo or PureComponent or shouldComponentUpdate
try {
  const t1 = read('task_1/index.tsx');
  const ok = /\bmemo\b/.test(t1) || /PureComponent/.test(t1) || /shouldComponentUpdate/.test(t1);
  results.push({ task: 'task_1', ok, reason: ok ? 'Optimizations detected' : 'No memo/PureComponent/shouldComponentUpdate found' });
} catch (e) {
  results.push({ task: 'task_1', ok: false, reason: 'file missing' });
}

// Task 2: expect useCallback around makeLog
try {
  const t2 = read('task_2/index.jsx');
  const ok = /useCallback\s*\(/.test(t2) || /useMemo\s*\(/.test(t2);
  results.push({ task: 'task_2', ok, reason: ok ? 'Stable callback detected' : 'No useCallback/useMemo found' });
} catch (e) {
  results.push({ task: 'task_2', ok: false, reason: 'file missing' });
}

// Task 3: expect Promise.all or console.log Total public ballons
try {
  const t3 = read('task_3/index.ts');
  const ok = /Promise\.all\(/.test(t3) || /Total public ballons/.test(t3) || /fetchBallonAmount\(/.test(t3);
  results.push({ task: 'task_3', ok, reason: ok ? 'Parallel fetch / sum detected' : 'No Promise.all or summation found' });
} catch (e) {
  results.push({ task: 'task_3', ok: false, reason: 'file missing' });
}

// Task 4: expect GenericBlock or deduplicated implementation
try {
  const t4 = read('task_4/index.jsx');
  const ok = /GenericBlock/.test(t4) || (t4.match(/onMouseEnter/g) || []).length <= 3;
  results.push({ task: 'task_4', ok, reason: ok ? 'GenericBlock/deduplication detected' : 'Duplication seems present' });
} catch (e) {
  results.push({ task: 'task_4', ok: false, reason: 'file missing' });
}

// Task 5: expect ComponentTwo using same SWR key as ComponentOne
try {
  const t5 = read('task_5/index.tsx');
  const compOneKey = /useSWR\(\s*['"]([^'\"]+)['"]\s*,\s*fetchOnePost\s*\)/.exec(t5);
  const compTwoKey = /useSWR\(\s*['"]([^'\"]+)['"]\s*,/.exec(t5);
  const ok = compOneKey && compTwoKey && compOneKey[1] === compTwoKey[1];
  results.push({ task: 'task_5', ok, reason: ok ? 'ComponentTwo uses same SWR key' : 'ComponentTwo key differs from ComponentOne' });
} catch (e) {
  results.push({ task: 'task_5', ok: false, reason: 'file missing' });
}

// Print results
let passed = 0;
console.log('\nTest summary:\n');
results.forEach(r => {
  console.log(`${r.task}: ${r.ok ? 'PASS' : 'FAIL'} - ${r.reason}`);
  if (r.ok) passed++;
});

console.log(`\n${passed}/${results.length} tasks passed.`);

if (passed !== results.length) process.exitCode = 2;
