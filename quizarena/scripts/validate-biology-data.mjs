/**
 * Biologiya test ma'lumotlarini tekshirish skripti.
 * Ishga tushirish: node scripts/validate-biology-data.mjs
 */
import fs from "node:fs";
import path from "node:path";

const dataDir = path.resolve(process.cwd(), "src/data/biology");
const files = ["grade-7.ts", "grade-8.ts", "grade-9.ts", "grade-10.ts", "grade-11.ts"];

const seenIds = new Set();
const seenQuestions = new Set();
let totalQuestions = 0;
let errors = 0;

for (const file of files) {
  const fullPath = path.join(dataDir, file);
  if (!fs.existsSync(fullPath)) {
    console.error(`❌ Fayl topilmadi: ${file}`);
    errors += 1;
    continue;
  }

  const content = fs.readFileSync(fullPath, "utf8");
  const idMatches = [...content.matchAll(/id:\s*"([^"]+)"/g)].map((m) => m[1]);
  const qMatches = [...content.matchAll(/question:\s*"([^"]+)"/g)].map((m) => m[1]);
  const correctMatches = [...content.matchAll(/correctIndex:\s*(\d+)/g)].map((m) =>
    Number(m[1])
  );

  for (const id of idMatches) {
    if (!id.startsWith("bio-")) continue;
    if (seenIds.has(id)) {
      console.error(`❌ Takrorlangan ID (${file}): ${id}`);
      errors += 1;
    }
    seenIds.add(id);
  }

  for (const q of qMatches) {
    const normalized = q.trim().toLowerCase();
    if (seenQuestions.has(normalized)) {
      console.error(`❌ Takrorlangan savol (${file}): ${q}`);
      errors += 1;
    }
    seenQuestions.add(normalized);
  }

  for (const idx of correctMatches) {
    if (idx < 0 || idx > 3) {
      console.error(`❌ Noto'g'ri correctIndex (${file}): ${idx}`);
      errors += 1;
    }
  }

  totalQuestions += qMatches.length;
  console.log(`✅ ${file}: ${qMatches.length} ta noyob savol topildi.`);
}

console.log(`\nJami tekshirilgan savollar: ${totalQuestions}`);
if (errors > 0) {
  console.error(`❌ Topilgan xatolar soni: ${errors}`);
  process.exit(1);
}
console.log("🎉 Barcha ID va savollar tekshiruvdan muvaffaqiyatli o‘tdi!");