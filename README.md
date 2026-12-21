# Manacher Mirrorline — Longest Palindromic Substring

![make.fun competition](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)
![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/linjiangyu52-coder/makefun-palindrome-p669/rank.svg)
![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/linjiangyu52-coder/makefun-palindrome-p669/reward.svg)

Entry for the make.fun competition
[First to Pass: Longest Palindromic Substring](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95).

`main.ts` (Node 22) reads the case file `/input/<id>.in` and writes
`/output/<id>.out` with one integer per input line: the length of the
longest palindromic substring in that line.

It runs Manacher's algorithm over the raw bytes with separate odd/even
radius arrays — linear time per line, no sentinel characters, so lines
containing `^`, `#` or `$` are handled exactly. Characters compare as
written: letter case, spaces and punctuation all count, empty lines
answer 0, and nothing after the final LF is treated as a line.

Verified against both public examples in the official kit (the brief
examples and the 40-line practice file) and a randomized fuzz run
checked against a brute-force reference.
