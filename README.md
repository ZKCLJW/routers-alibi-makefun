# The Router's Alibi

This repository holds an entry for the make.fun competition **The Router's Alibi** (`u-adzinsyariif-the-router-s-alibi-28df300e`). The program in `main.ts` writes exactly one line — the entire entry — to `/output/entry.txt`, where the competition's gate and judges pick it up. Deadline: Dec 5, 2026, 05:00 PST.

## The line

> I didn't drop your presentation on purpose — I saw 200 people about to ask questions, panicked, and took the fall so you wouldn't have to.

The joke is a confession dressed up as a favor. The router does not blame interference, firmware, or the neighbour's microwave; it admits it dropped the connection deliberately, at the worst possible moment, because it could see two hundred people about to ask questions and decided to sacrifice itself so its owner would never have to answer a single one. There is even a tiny tragedy in it: the router will be rebooted, unplugged, and replaced for its trouble, and it knew that all along — it just decided one awkward silence in front of a live audience was the greater evil.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

That writes `out/entry.txt` containing the line (138 characters). Without the `MAKEFUN_OUTPUT_DIR` environment variable, the program writes to `/output/entry.txt` instead. It uses only the Node standard library, touches no network, and is fully deterministic — the same line comes out on every run.

## License

MIT

[![make.fun · u-adzinsyariif-the-router-s-alibi-28df300e](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-router-s-alibi-28df300e)
[![rank](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/ZKCLJW/routers-alibi-makefun/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-router-s-alibi-28df300e)
[![reward](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/ZKCLJW/routers-alibi-makefun/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-router-s-alibi-28df300e)
