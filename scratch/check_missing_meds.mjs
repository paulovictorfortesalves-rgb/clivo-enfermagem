import fs from 'fs';

const seedFileContent = fs.readFileSync('src/data/medications.seed.ts', 'utf-8');
const reviewedFileContent = fs.readFileSync('src/data/medications.reviewed.seed.ts', 'utf-8');

// Parse groups and their medications
const groupBlockRegex = /\{\s*grupo:\s*['"`](.*?)['"`],\s*medicamentos:\s*\[([\s\S]*?)\]\s*\}/g;
const medToGroup = {};
const allMeds = [];

let match;
while ((match = groupBlockRegex.exec(seedFileContent)) !== null) {
  const groupName = match[1];
  const listStr = match[2];
  const items = [...listStr.matchAll(/['"`](.*?)['"`]/g)].map(m => m[1]);
  for (const item of items) {
    medToGroup[item.toLowerCase().trim()] = groupName;
    allMeds.push({ name: item, group: groupName });
  }
}

// Parse reviewed medications - match both "nomeFarmaco": "..." and nomeFarmaco: "..."
const reviewedRegex = /"?nomeFarmaco"?\s*:\s*['"`](.*?)['"`]/g;
const reviewedMeds = [];
while ((match = reviewedRegex.exec(reviewedFileContent)) !== null) {
  reviewedMeds.push(match[1]);
}

const reviewedSet = new Set(reviewedMeds.map(x => x.toLowerCase().trim()));
const missing = allMeds.filter(x => !reviewedSet.has(x.name.toLowerCase().trim()));

// Group missing medications by group
const groupedMissing = {};
for (const med of missing) {
  if (!groupedMissing[med.group]) {
    groupedMissing[med.group] = [];
  }
  groupedMissing[med.group].push(med.name);
}

console.log(`Total medications in seed: ${allMeds.length}`);
console.log(`Reviewed medications: ${reviewedMeds.length}`);
console.log(`Missing medications: ${missing.length}`);
console.log("\nMissing medications grouped by category:");
for (const [group, meds] of Object.entries(groupedMissing)) {
  console.log(`\n### ${group} (${meds.length})`);
  console.log(meds.join(', '));
}
