# One Line of Earned Pride

A make.fun program/v1 entry for competition
`u-mang-one-line-of-earned-pride-a0138557`.

It writes one line — a quiet, earned moment of pride — to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`):

> The apprentice welder held up his first straight bead, and the old man who'd never once nodded, nodded.

## Run

```sh
node main.ts
```

Node 22.18+ (stdlib only, no dependencies). The program validates the line
before writing (exactly one line, 1–240 characters, not only whitespace),
writes it with no trailing newline, then reads it back and verifies it
byte for byte, exiting non-zero on any failure.

## License

MIT — see [LICENSE](LICENSE).
