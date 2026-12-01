// Registers written Stage 2 weeks: node --import tsx /tmp/ee-reg/register.mts <week> … (run from the repo root)
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const weeksData: Record<string, { ids: string[] }> = JSON.parse(readFileSync("scripts/stage3-tmp/weeks.json", "utf8"));
const ids: Record<string, string[]> = Object.fromEntries(Object.entries(weeksData).map(([n, w]) => [n, w.ids]));
const weeksToAdd = process.argv.slice(2).map(Number);
let course = readFileSync(join(root, "src/content/course.ts"), "utf8");
let load = readFileSync(join(root, "src/content/load.ts"), "utf8");
// First Stage 3 registration: `const stage3Weeks = weeks(41, [ … ]);` becomes an array like Stage 2's.
if (course.includes("const stage3Weeks = weeks(41, [")) {
  const start = course.indexOf("const stage3Weeks = weeks(41, [");
  const end = course.indexOf("\n]);\n", start);
  const body = course.slice(start + "const stage3Weeks = weeks(41, [".length, end).replace(/\n  \[/g, "\n    [");
  course = course.slice(0, start) + "const stage3Weeks: Week[] = [\n  ...weeks(41, [" + body + "\n  ]),\n];\n" + course.slice(end + "\n]);\n".length);
}
const q = (s: string) => JSON.stringify(s);

for (const n of weeksToAdd) {
  const folder = `w${String(n).padStart(2, "0")}`;
  const refs: string[] = [];
  const loads: string[] = [];
  for (const id of ids[n]) {
    const { day } = await import(pathToFileURL(join(root, "src/content/main", folder, `${id}.ts`)).href);
    if (day.id !== id) throw new Error(`${id}: file id ${day.id}`);
    refs.push(`  { id: ${q(id)}, kind: ${q(day.kind)}, title: { en: ${q(day.title.en)}, te: ${q(day.title.te)} } },`);
    loads.push(`  ${q(id)}: () => import("./main/${folder}/${id}"),`);
  }
  if (course.includes(`const week${n}Days`)) throw new Error(`week ${n} already registered`);
  course = course.replace("const stage3Weeks: Week[] = [", `const week${n}Days: DayRef[] = [\n${refs.join("\n")}\n];\nconst stage3Weeks: Week[] = [`);
  // The unreleased list: `...weeks(n, [` with its first title → a released entry, and the list starts at n + 1.
  const m = course.match(new RegExp(`  \\.\\.\\.weeks\\(${n}, \\[\\n    \\[("[^"]*"), ("[^"]*")\\],\\n`));
  if (!m) throw new Error(`weeks(${n}, …) not found`);
  const rest = course.slice(course.indexOf(m[0]) + m[0].length);
  const replacement = rest.startsWith("  ]),")
    ? `  { ...week(${n}, [${m[1]}, ${m[2]}]), released: true, days: week${n}Days },\n`
    : `  { ...week(${n}, [${m[1]}, ${m[2]}]), released: true, days: week${n}Days },\n  ...weeks(${n + 1}, [\n`;
  course = course.replace(m[0], replacement);
  if (rest.startsWith("  ]),")) course = course.replace(replacement + "  ]),\n", replacement);
  const anchor = "\n};\n\n/** Ids of every written day";
  load = load.replace(anchor, `\n${loads.join("\n")}${anchor}`);
}
writeFileSync(join(root, "src/content/course.ts"), course);
writeFileSync(join(root, "src/content/load.ts"), load);
console.log("registered", weeksToAdd.join(", "));
