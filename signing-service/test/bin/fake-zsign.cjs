#!/usr/bin/env node
const fs = require('fs');
const a = process.argv.slice(2);
const get = f => a[a.indexOf(f) + 1];
const pass = get('-p');
if (a.includes('-C')) {
  if (pass === 'WRONG') { console.log('>>> OCSP:\tError'); process.exit(1); }
  console.log('>>> Name:\tiPhone Distribution: Test\n>>> Team:\tABCDE12345\n>>> OCSP:\tValid (ocsp.apple.com)');
  process.exit(0);
}
if (pass === 'WRONG') { console.error('invalid password'); process.exit(1); }
fs.writeFileSync(get('-o'), 'SIGNED:' + fs.readFileSync(get('-k')).length);
// تسجيل الخيارات للاختبار
if (process.env.FAKE_ZSIGN_LOG) fs.writeFileSync(process.env.FAKE_ZSIGN_LOG, JSON.stringify(a));
