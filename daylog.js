#!/usr/bin/env node
/**
 * daylog - Quick view of memory/daylog entries
 * Usage: daylog [days] [--today]
 */

const fs = require('fs');
const path = require('path');

const MEMORY_DIR = path.join(process.env.HOME || process.env.USERPROFILE, 'memory');

function getDateStr(offset = 0) {
  const d = new Date();
  d.setDate(d.getDate() - offset);
  return d.toISOString().split('T')[0]; // YYYY-MM-DD
}

function readDaylog(dateStr) {
  const filepath = path.join(MEMORY_DIR, `${dateStr}.md`);
  if (!fs.existsSync(filepath)) {
    return null;
  }
  return fs.readFileSync(filepath, 'utf8');
}

function formatDaylog(dateStr, content) {
  const lines = content.split('\n');
  const output = [`📅 ${dateStr}`, '─'.repeat(30)];
  
  let inSection = null;
  for (const line of lines) {
    if (line.startsWith('## ')) {
      inSection = line.replace('## ', '');
      output.push(`\n### ${inSection}`);
    } else if (line.trim()) {
      output.push(line);
    }
  }
  
  return output.join('\n');
}

const args = process.argv.slice(2);
const today = args.includes('--today') || args.includes('-t');
const days = today ? 0 : parseInt(args[0]) || 1;

if (args.includes('--help') || args.includes('-h')) {
  console.log(`daylog 🦞 - View memory/daylog entries

Usage: daylog [days] [options]

Options:
  -t, --today    Show only today's entry
  -h, --help     Show this help

Examples:
  daylog          # Show yesterday's entry
  daylog 7        # Show last 7 days
  daylog --today  # Show today's entry
`);
  process.exit(0);
}

if (!fs.existsSync(MEMORY_DIR)) {
  console.log(`❌ No memory directory found at: ${MEMORY_DIR}`);
  process.exit(1);
}

const startDay = today ? 0 : 1;
const entries = [];

for (let i = startDay; i <= days; i++) {
  const dateStr = getDateStr(i);
  const content = readDaylog(dateStr);
  if (content) {
    entries.push({ date: dateStr, content });
  }
}

if (entries.length === 0) {
  console.log('📝 No entries found.');
  process.exit(0);
}

entries.reverse().forEach(({ date, content }) => {
  console.log(formatDaylog(date, content));
  console.log('');
});
