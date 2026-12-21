// Longest palindromic substring length, one integer per input line.
//
// Contract (from the competition rules):
//   - Read the case file /input/<id>.in and write /output/<id>.out.
//   - Input is printable ASCII, LF-terminated lines (the last one too);
//     an empty line is a real line whose answer is 0, and nothing after
//     the final LF counts as a line.
//   - Characters compare exactly: case, spaces and punctuation all count.
//
// Method: Manacher's algorithm over the raw bytes, keeping odd and even
// radii in separate arrays. That is linear per line and needs no sentinel
// characters, so lines containing ^, # or $ cannot collide with markers.
// Radius buffers are allocated once and reused across lines.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

const LF = 10;

// Grow-only scratch space shared by every line in the file.
let oddRadii = new Int32Array(0);
let evenRadii = new Int32Array(0);

function ensureCapacity(n: number): void {
  if (oddRadii.length < n) {
    oddRadii = new Int32Array(n);
    evenRadii = new Int32Array(n);
  }
}

// Length of the longest palindromic substring of buf[start..end).
function longestPalindrome(buf: Buffer, start: number, end: number): number {
  const n = end - start;
  if (n <= 1) return n;
  ensureCapacity(n);
  let best = 1;

  // Odd palindromes: oddRadii[i] = how many palindromes center on i,
  // so the longest odd palindrome at i has length 2 * oddRadii[i] - 1.
  // [left, right] is the rightmost-reaching palindrome found so far;
  // mirroring inside it seeds each new center in O(1) amortized time.
  let left = 0;
  let right = -1;
  for (let i = 0; i < n; i++) {
    let radius =
      i > right ? 1 : Math.min(oddRadii[left + right - i], right - i + 1);
    while (
      i - radius >= 0 &&
      i + radius < n &&
      buf[start + i - radius] === buf[start + i + radius]
    ) {
      radius++;
    }
    oddRadii[i] = radius;
    const length = 2 * radius - 1;
    if (length > best) {
      best = length;
      if (best === n) return best; // whole line is a palindrome
    }
    if (i + radius - 1 > right) {
      left = i - radius + 1;
      right = i + radius - 1;
    }
  }

  // Even palindromes: evenRadii[i] = radius of the longest palindrome
  // centered between i - 1 and i, giving length 2 * evenRadii[i].
  left = 0;
  right = -1;
  for (let i = 0; i < n; i++) {
    let radius =
      i > right ? 0 : Math.min(evenRadii[left + right - i + 1], right - i + 1);
    while (
      i - radius - 1 >= 0 &&
      i + radius < n &&
      buf[start + i - radius - 1] === buf[start + i + radius]
    ) {
      radius++;
    }
    evenRadii[i] = radius;
    const length = 2 * radius;
    if (length > best) {
      best = length;
      if (best === n) return best;
    }
    if (i + radius - 1 > right) {
      left = i - radius;
      right = i + radius - 1;
    }
  }

  return best;
}

// Answers for one case file: split on LF bytes only, never trimming.
// A trailing piece after the final LF is not a line; but if a file ever
// lacked the final LF, its tail still counts as the last line.
function solve(data: Buffer): string {
  const answers: string[] = [];
  let lineStart = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i] === LF) {
      answers.push(String(longestPalindrome(data, lineStart, i)));
      lineStart = i + 1;
    }
  }
  if (lineStart < data.length) {
    answers.push(String(longestPalindrome(data, lineStart, data.length)));
  }
  return answers.length === 0 ? "" : answers.join("\n") + "\n";
}

function main(): void {
  const cases = readdirSync("/input")
    .filter((name) => name.endsWith(".in"))
    .sort();
  if (cases.length === 0) return;
  mkdirSync("/output", { recursive: true });
  for (const name of cases) {
    const data = readFileSync("/input/" + name);
    writeFileSync("/output/" + name.slice(0, -3) + ".out", solve(data));
  }
}

main();
