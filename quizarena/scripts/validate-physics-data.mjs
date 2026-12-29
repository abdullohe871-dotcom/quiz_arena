import fs from "node:fs";
import path from "node:path";

const grades = [7, 8, 9, 10, 11];
let ok = true;

for (const grade of grades) {
  const filePath = path.join(process.cwd(), "src", "data", "physics", `grade-${grade}.ts`);
  if (!fs.existsSync(filePath)) {
    console.error(`Topilmadi: ${filePath}`);
    ok = false;
  } else {
    console.log(`OK: grade-${grade}.ts mavjud`);
  }
}

if (!ok) process.exit(1);
console.log("Barcha Fizika ma'lumot fayllari joyida.");