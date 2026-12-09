import fs from 'fs';
import path from 'path';

const log = fs.readFileSync('build_errors_temp.txt', 'utf16le'); 
const lines = log.split('\n');

const files = new Set();
for (const line of lines) {
  const match = line.match(/^src[\\\/](.+?)\(/);
  if (match) {
    files.add(path.join('c:/Mine/real-estate-automation/src', match[1]));
  }
}

for (const file of files) {
  if (!fs.existsSync(file)) continue;
  let content = fs.readFileSync(file, 'utf8');
  let linesArray = content.split('\n');
  let changed = false;
  
  for (let i = 0; i < linesArray.length; i++) {
    let line = linesArray[i];
    
    // Fix: import from "..."
    if (/^\s*import\s*(?:type\s+)?\s*from\s*['"][^'"]+['"];?\s*$/.test(line)) {
      linesArray[i] = '';
      changed = true;
    }
    
    // Fix: import { , } from ...
    if (/import\s*\{\s*,\s*\}\s*from/.test(line)) {
      linesArray[i] = '';
      changed = true;
    }

    if (line.includes('import  from') || line.includes('import type  from')) {
        linesArray[i] = '';
        changed = true;
    }
  }
  
  if (changed) {
    fs.writeFileSync(file, linesArray.join('\n'));
  }
}

console.log('Fixed syntax in', files.size, 'files');
