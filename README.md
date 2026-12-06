# Your Alarm Clock's Resignation Letter, In One Line

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-7C3AED)](https://make.fun/c/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/)
[![prize $2](https://img.shields.io/badge/prize-%242-16a34a)](https://make.fun/c/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/)
[![deadline 6 Dec 2026](https://img.shields.io/badge/deadline-6%20Dec%202026%2022%3A50%20WIB-orange)](https://make.fun/c/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/)

make.fun entry **#455** — bounty
[Your Alarm Clock's Resignation Letter, In One Line](https://make.fun/c/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/).
Pot **$2**, winner takes all. Deadline **6 Dec 2026 22:50 WIB**.

## The entry

> After 4,127 snoozes, I resign effective Friday; my replacement is the sun, which at least has the decency to rise on time.

122 characters, one line. The clock's grievance (4,127 snoozes), its last day
(Friday), and its handover (the sun — the only applicant with a punctuality
record), delivered dead seriously, the way a clock that takes its job seriously
would write it.

## How it works

`main.ts` (Node 22, stdlib only) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (`/output/entry.txt` in the grader), with no
trailing newline. It self-checks the gate before writing: 1–199 characters,
not only whitespace, a single line.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Verified: two runs in grader conditions (bot dir read-only, `cwd=/`,
absolute env, `TZ=UTC`) produce byte-identical output —
sha256 `8dadf3cec3a166bd0c841fc4f3f9e4ada03061a43c9008911c2bf3a4eeadcb66`.

## License

MIT — see [LICENSE](LICENSE).
