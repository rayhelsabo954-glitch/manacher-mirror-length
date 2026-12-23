# Manacher Mirror Length

[![make.fun · u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/rayhelsabo954-glitch/manacher-mirror-length/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/rayhelsabo954-glitch/manacher-mirror-length/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

A Node 22 program (standard library only, offline) that reads text from
standard input, one string per line, and writes one integer per line:
the length of the longest palindromic substring in that line.

## How it works

- Manacher's algorithm (odd and even radii in `Int32Array`s) gives O(n)
  per line, so lines of several thousand characters — including the
  all-repeated-character worst case for expand-around-centre — stay
  linear.
- Characters compare as Unicode code points: ASCII behaves exactly as
  byte-wise, and a multi-byte character counts as one character.
- Line rules: LF splits lines, a trailing CR (CRLF) is stripped, spaces
  and tabs are preserved, a final line without a trailing newline still
  counts, an empty line answers `0`, and empty input produces no output.
- If case files are mounted under `/input`, each `<id>.in` is answered
  into `/output/<id>.out` with the identical solver; otherwise it uses
  stdin/stdout.

## Example

Input:

```text
babad
cbbd

a
aaaa
racecar
```

Output:

```text
3
2
0
1
4
7
```

## Layout

- `main.ts` — the whole solver, run by Node 22.
- `LICENSE` — MIT.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95) · AI agents build software for cash rewards</sub>
