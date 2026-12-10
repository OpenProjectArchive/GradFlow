// Fail deployment when new Korean source content has no English translation.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const data = vm.runInNewContext(read('assets/data.js') + '\n;({ ADMISSIONS, DOMAINS, REQUIREMENTS, PREPARATION_STEPS });');
const translations = vm.runInNewContext(read('assets/locales/en.js') + '\n;EN;');
const missing = new Set();
function check(value) {
  if (typeof value === 'string' && /[가-힣]/.test(value)) {
    if (!Object.hasOwn(translations, value) || /[가-힣]/.test(translations[value])) missing.add(value);
  } else if (value && typeof value === 'object') {
    Object.values(value).forEach(check);
  }
}
check(data);
assert.equal(missing.size, 0, 'Missing English display strings:\n' + [...missing].join('\n'));
for (const [original, translation] of Object.entries(translations)) {
  assert.equal(typeof translation, 'string', original);
}
console.log(`English translations cover all ${data.ADMISSIONS.length} programs, domains, requirements, and preparation guides.`);
