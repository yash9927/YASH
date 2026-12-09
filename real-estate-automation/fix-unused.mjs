import fs from 'fs';
import path from 'path';

const log = fs.readFileSync('tsc_errors4.txt', 'utf16le');
const lines = log.split('\n');

const files = {};

for (let line of lines) {
  line = line.trim();
  const match = line.match(/^src[\\\/](.+?)\((\d+),(\d+)\):\s*error TS6133:\s*'(.+?)'\s*is declared but its value is never read\./);
  if (match) {
    const file = path.join('c:/Mine/real-estate-automation/src', match[1]);
    const lineNum = parseInt(match[2]) - 1;
    const varName = match[4];
    
    if (!files[file]) {
      files[file] = { fixes: [] };
    }
    files[file].fixes.push({ lineNum, varName });
  }
}

for (const [file, data] of Object.entries(files)) {
  if (!fs.existsSync(file)) continue;
  let lines = fs.readFileSync(file, 'utf8').split('\n');
  
  for (const { lineNum, varName } of data.fixes) {
    let line = lines[lineNum];
    if (line.includes(`import `)) {
      // It's an import, try to remove the varName
      line = line.replace(new RegExp(`\\b${varName}\\s*,?\\s*`), '');
      line = line.replace(/,\s*}/, ' }');
      line = line.replace(/{\s*}/, '');
      if (line.trim() === 'import from "";' || line.trim().startsWith('import ""') || line.trim() === 'import \'\';' || /import\s+(?:type\s+)?['"][^'"]+['"];?$/.test(line)) {
        // empty import
        if (!line.includes('css')) {
           line = '';
        }
      }
      lines[lineNum] = line;
    } else {
       // it's a map((_, i) => ...) or similar
       line = line.replace(new RegExp(`\\b${varName}\\b`), `_${varName}`);
       lines[lineNum] = line;
    }
  }
  
  fs.writeFileSync(file, lines.join('\n'));
}

console.log('Fixed unused variables in', Object.keys(files).length, 'files');
