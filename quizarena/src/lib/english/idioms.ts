import fs from "fs";
import path from "path";

export interface IdiomItem {
  sort_order: number;
  slug: string;
  idiom: string;
  meaning_en: string;
  meaning_uz: string;
  example_en: string;
  example_uz: string;
  cefr_level: "A2" | "B1" | "B2" | "C1";
}

const DATA_FILE = path.join(process.cwd(), "src", "data", "english", "idioms.json");

export function getAllIdioms(): IdiomItem[] {
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf-8")) as IdiomItem[];
}
