// Longest palindromic substring length per line (Node 22, no dependencies).
//
// Reads text from standard input, one string per line, and writes one
// integer per line to standard output: the length of the longest
// palindromic substring in that line. If the grader mounts case files
// under /input instead, each <id>.in is answered into /output/<id>.out
// with the identical solver.
//
// Manacher's algorithm gives O(n) per line, so lines of several
// thousand characters (including all-repeated characters, the worst
// case for expand-around-centre) stay linear. Characters are compared
// as Unicode code points, so ASCII behaves exactly as byte-wise and a
// multi-byte character still counts as one character.
//
// Line rules: lines split on LF, a trailing CR (CRLF files) is not part
// of the string, spaces and tabs are preserved, a final line without a
// trailing newline still counts, an empty line answers 0, and empty
// input (no lines at all) produces no output.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

function longestPalindromeLength(line) {
  const n = line.length;
  if (n === 0) return 0;
  // Code points as numbers; for pure ASCII this is just the bytes.
  const s = new Int32Array(n);
  let m = 0;
  for (let i = 0; i < n; i++) {
    const c = line.codePointAt(i);
    s[m++] = c;
    if (c > 0xffff) i++; // skip the low surrogate
  }
  if (m === 1) return 1;

  let best = 1;

  // Odd palindromes: d1[i] = radius count centred at i (length 2*d1[i]-1).
  const d1 = new Int32Array(m);
  let l = 0;
  let r = -1;
  for (let i = 0; i < m; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < m && s[i - k] === s[i + k]) k++;
    d1[i] = k;
    if (2 * k - 1 > best) best = 2 * k - 1;
    if (i + k - 1 > r) {
      l = i - k + 1;
      r = i + k - 1;
    }
  }
  if (best === m) return best;

  // Even palindromes: d2[i] = radius centred between i-1 and i (length 2*d2[i]).
  const d2 = new Int32Array(m);
  l = 0;
  r = -1;
  for (let i = 0; i < m; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < m && s[i - k - 1] === s[i + k]) k++;
    d2[i] = k;
    if (2 * k > best) best = 2 * k;
    if (i + k - 1 > r) {
      l = i - k;
      r = i + k - 1;
    }
  }
  return best;
}

function solve(text) {
  if (text === "") return "";
  const lines = text.split("\n");
  if (text.endsWith("\n")) lines.pop();
  const out = new Array(lines.length);
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];
    if (line.endsWith("\r")) line = line.slice(0, -1);
    out[i] = longestPalindromeLength(line);
  }
  return out.join("\n") + "\n";
}

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
let names = [];
try {
  names = readdirSync(inDir).filter((f) => f.endsWith(".in"));
} catch {
  names = [];
}
if (names.length > 0) {
  mkdirSync(outDir, { recursive: true });
  for (const name of names) {
    const text = readFileSync(inDir + "/" + name, "utf8");
    writeFileSync(outDir + "/" + name.slice(0, -3) + ".out", solve(text));
  }
} else {
  const text = readFileSync(0, "utf8");
  process.stdout.write(solve(text));
}
