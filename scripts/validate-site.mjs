import { readFileSync } from 'node:fs';

const required = [
  'IT Outsourcing',
  'Business Analyst',
  'Data Analyst',
  'Data Scientist',
  'Python Developer',
  'AI Engineer',
  'SQL Developer',
  'Back End Developer',
  'Front End Developer',
];

const html = readFileSync('index.html', 'utf8');
const css = readFileSync('src/styles.css', 'utf8');
const js = readFileSync('src/main.js', 'utf8');
const missing = required.filter((text) => !html.includes(text));

if (missing.length) {
  console.error(`Missing required content: ${missing.join(', ')}`);
  process.exit(1);
}

for (const [name, content] of [['index.html', html], ['src/styles.css', css], ['src/main.js', js]]) {
  if (!content.trim()) {
    console.error(`${name} is empty`);
    process.exit(1);
  }
}

console.log('Static site validation passed.');
