import fs from 'fs';
const raw = fs.readFileSync('eslint.json', 'utf16le');
const data = JSON.parse(raw.replace(/^\uFEFF/, ''));
data.forEach(d => {
  d.messages.forEach(m => {
    console.log(`${d.filePath.split('\\').pop()}:${m.line} - ${m.ruleId}`);
  });
});
