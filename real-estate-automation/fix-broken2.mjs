import fs from 'fs';
import path from 'path';

const log = fs.readFileSync('build_errors_temp.txt', 'utf16le'); // I will just save the errors to this file first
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
  
  for (let i = 0; i < linesArray.length; i++) {
    let line = linesArray[i];
    
    // Fix: import from "..."
    if (/^\s*import\s*(?:type\s*)?from\s*['"][^'"]+['"];?\s*$/.test(line)) {
      linesArray[i] = '';
    }
    
    // Fix: import { , } from ...
    if (/import\s*\{\s*,\s*\}\s*from/.test(line)) {
      linesArray[i] = '';
    }
    
    // Fix: Image as }
    line = line.replace(/,\s*[a-zA-Z]+\s+as\s*\}/g, ' }');
    line = line.replace(/\{\s*[a-zA-Z]+\s+as\s*\}/g, '{ }');
    
    // Fix: { , Something }
    line = line.replace(/\{\s*,/g, '{');
    line = line.replace(/,\s*,/g, ',');
    
    linesArray[i] = line;
  }
  
  fs.writeFileSync(file, linesArray.join('\n'));
}

console.log('Fixed syntax in', files.size, 'files');
