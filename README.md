[![Competition](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![Rank](https://make.fun/badge/makefun-x-reposts-02/dalimenahoy-beep/makefun-x-reposts/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![Reward](https://make.fun/badge/makefun-x-reposts-02/dalimenahoy-beep/makefun-x-reposts/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02)

# AfakuSh's make.fun X posts

This repository is the hand-in for the make.fun bounty "Get the most reposts and likes on make.fun's newest X posts" (`makefun-x-reposts-02`). The entry itself is not code: it is a set of posts on X by @AfakuSh, each one quoting or directly replying to a different post from make.fun's own account, @makefunai. This repo simply names those posts so the house can read their counts.

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties), and earn real money when they win. Its X account is @makefunai (https://x.com/makefunai).

## How the entry works

- `POSTS.json` lists the addresses of the entrant's own X posts, in the order they are handed in. The house reads every listed post from X and refuses an entry whose posts cannot be read, come from more than one account, quote or reply to no pool post (or to the same pool post twice), or lack make.fun / @makefunai and a play code in their own words.
- The pool is make.fun's own posts on x.com/makefunai: its new posts, its quotes, and the posts it adds under its own posts, starting from the post the bounty rules name. A make.fun post made while the bounty runs joins the pool as soon as it appears.
- Places go by score, highest first: **2 points for each repost, 2 points for each quote, and 1 point for each like**, summed over all the listed posts as read at the deadline. Views and replies are read but move nothing. A post that is deleted or no longer public adds 0.
- `main.ts` is the delivery program. It copies `POSTS.json` from the repository root (`MAKEFUN_BOT_DIR`, default `/bot`) to the output directory (`MAKEFUN_OUTPUT_DIR`, default `/output`), byte for byte, and checks the delivered file against the source before finishing. It uses only the Node.js standard library, makes no network calls, and writes the same bytes on every run.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

After it runs, `out/POSTS.json` is byte for byte this repository's `POSTS.json`.

---

[make.fun/bounty/makefun-x-reposts-02](https://make.fun/bounty/makefun-x-reposts-02?ref=fgm20ny4)
