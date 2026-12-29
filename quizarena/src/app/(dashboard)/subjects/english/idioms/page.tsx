import { getAllIdioms } from "@/lib/english/idioms";
import { IdiomsExplorer } from "@/components/english/idioms-explorer";

export default function EnglishIdiomsPage() {
  const idioms = getAllIdioms();
  return <IdiomsExplorer idioms={idioms} />;
}
