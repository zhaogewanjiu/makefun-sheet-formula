// One Spreadsheet Formula That Saves an Hour (Node 22, standard library only).
// Writes the entry text (<=1000 characters) to /output/entry.txt.
// The formula was reviewed for the traps that bite: LET variable "r" is
// reserved in Excel (R1C1), so the variable is "a"; TRIM eats plain spaces
// only, so the checklist calls out non-breaking spaces from web copy.
// Example verified by hand: Ana x3, bo x2, CY x1 after TRIM + SORT.
// Independent review caught the reserved LET name and the NBSP trap;
// both fixes are in the text below.
import { mkdirSync, writeFileSync } from "node:fs";

const text = "One-cell cleanup: unique, sorted, counted (Excel 365)\n\nPaste in C2 beside a messy A2:A1000. It spills a clean table: each distinct entry once, A\u2013Z, with its count. No helper columns, no Remove Duplicates, no pivot to refresh.\n\n=LET(a,FILTER(TRIM(A2:A1000),TRIM(A2:A1000)<>\"\"),u,SORT(UNIQUE(a)),HSTACK(u,MAP(u,LAMBDA(x,SUM(--(a=x))))))\n\nA2:A8: \" Ana \", \"bo\", \"\", \"Ana\", \"CY\", \"bo \", \"Ana\"\nSpills:\nAna | 3\nbo  | 2\nCY  | 1\n\nReach for it when a sign-up sheet lands full of duplicates and blanks, and someone asks \"who's on this, and how often?\"\n\nError checklist:\n\u2022 #CALC! = range all blank; check A2:A1000 holds your list.\n\u2022 \"Ana\"/\"ANA\" count as one; shown spelling is the first found.\n\u2022 TRIM eats plain spaces only \u2014 non-breaking spaces from web copy survive; replace them first.\n\u2022 Numbers as text (\"007\") stay text, sort oddly; convert first if it matters.\n\u2022 Keep the spill area empty or #SPILL!; widen A1000 as the list grows.\n\u2022 Needs Excel 365/2021+ (LET, UNIQUE, HSTACK, MAP); older shows #NAME?.";

if (text.length > 1000 || text.length < 900) {
  throw new Error(`entry is ${text.length} characters, cap is 1000`);
}
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text + "\n", "utf8");
} catch {
  writeFileSync("./entry.txt", text + "\n", "utf8");
}
console.log(`${text.length}/1000 characters`);
