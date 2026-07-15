#!/usr/bin/env node
/**
 * Todo App Diagnostic Script
 * Checks for common issues causing "Failed to save todo" error
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const results = [];

console.log('🔍 Todo App Diagnostic Tool\n');
console.log('='.repeat(50));

// Check 1: Node.js version
console.log('\n✓ Check 1: Node.js Version');
console.log(`  Node: ${process.version}`);
results.push({ check: 'Node.js', status: '✓' });

// Check 2: Files exist
console.log('\n✓ Check 2: Required Files');
const requiredFiles = [
  'backend/server.js',
  'backend/package.json',
  'backend/db/memoryDB.js',
  'backend/controllers/todoController.js',
  'frontend/src/pages/TodoPage.js',
  'frontend/src/api/todoAPI.js'
];

let filesOk = true;
requiredFiles.forEach(file => {
  const exists = fs.existsSync(path.join(__dirname, file));
  console.log(`  ${exists ? '✓' : '✗'} ${file}`);
  if (!exists) filesOk = false;
});
results.push({ check: 'Required Files', status: filesOk ? '✓' : '✗' });

// Check 3: .env files
console.log('\n✓ Check 3: Environment Files');
const backendEnv = fs.existsSync(path.join(__dirname, 'backend/.env'));
console.log(`  ${backendEnv ? '✓' : '✗'} backend/.env${backendEnv ? '' : ' (MISSING - copy from .env.example)'}`);
results.push({ check: 'Backend .env', status: backendEnv ? '✓' : '⚠' });

// Check 4: Backend connectivity
console.log('\n✓ Check 4: Backend Connectivity');
console.log('  Testing http://localhost:5000/api/health...');

const req = http.get('http://localhost:5000/api/health', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    try {
      const json = JSON.parse(data);
      console.log(`  ✓ Backend responding (${res.statusCode})`);
      console.log(`    ${JSON.stringify(json)}`);
      results.push({ check: 'Backend Connectivity', status: '✓' });
    } catch {
      console.log(`  ✗ Invalid response`);
      results.push({ check: 'Backend Connectivity', status: '✗' });
    }
    printReport();
  });
}).on('error', (err) => {
  console.log(`  ✗ Cannot connect: ${err.message}`);
  console.log('    → Is backend running on port 5000?');
  console.log('    → Try: cd backend && npm start');
  results.push({ check: 'Backend Connectivity', status: '✗' });
  printReport();
});

req.setTimeout(3000, () => {
  console.log('  ✗ Backend timeout (no response in 3s)');
  console.log('    → Is backend running?');
  results.push({ check: 'Backend Connectivity', status: '✗' });
  req.destroy();
  printReport();
});

function printReport() {
  console.log('\n' + '='.repeat(50));
  console.log('📋 Diagnostic Report');
  console.log('='.repeat(50));
  
  results.forEach(r => {
    console.log(`${r.status} ${r.check}`);
  });

  console.log('\n' + '='.repeat(50));
  
  const allOk = results.every(r => r.status === '✓');
  if (allOk) {
    console.log('✅ All checks passed! Everything looks good.');
    console.log('\nIf you still see "Failed to save todo":');
    console.log('1. Check browser console (F12) for errors');
    console.log('2. Check Network tab for API response');
    console.log('3. Read TROUBLESHOOTING.md for detailed help');
  } else {
    console.log('❌ Some checks failed. See above for details.');
  }
  
  console.log('\n' + '='.repeat(50));
}
