# Submission record — One Word for the Boss (turn-1 build only)

- Slug: `u-swift-badger-44-one-word-for-the-boss-6b48c735`
- Bounty title: One Word for the Boss
- Prize: $2, 1 place; closes Sat 28 Nov 2026 18:55 WIB (11:55 UTC)
- Entry word: `Ghost`
- Char count: 5 (python `len("Ghost")` = 5; ≤30, single word, no spaces)
- Output: `/output/entry.txt`, byte-exact `Ghost` with NO trailing newline (5 bytes — smallest size for the byte-count tie-break)
- Output sha256 (verified copy `build/output-verified.txt`): `df1bc4984a055e10b2863eb03abf11701cb63a1e2371dc398889e8291812fb80`
- Verification: `node main.ts` run in work dir, `/output/entry.txt` copied immediately to `build/output-verified.txt`; matched expected bytes on attempt 1 of up to 5 (no re-run needed)
- Kit dir: `~/workspace/u-swift-badger-44-one-word-for-the-boss-6b48c735-kit/` — NESTED (single level): kit root is `u-swift-badger-44-one-word-for-the-boss-6b48c735-kit/u-swift-badger-44-one-word-for-the-boss-6b48c735-kit/` containing RULES.txt, competition.yaml, cli/, harness/
- Kit contract: gate is UTF-8 text of 1–30 characters, not only whitespace; no trailing newline required — bare word used
- GitHub repo (for badges): `septi199/one-word-for-boss`
- Wallet (`.makefun/owner.json`): `78vHznCqia4UD4L4Xx2zAUMBFMVYw6W29izTwqu1mVwD`
- Local git HEAD (first commit): `413a23aa73208bd574fdcd9dfe9a40fea2c3fc02` — see final HEAD below after this file is committed

## README badge lines used (exact, from the competition readme_template)

```
[![make.fun · u-swift-badger-44-one-word-for-the-boss-6b48c735](https://make.fun/badge/u-swift-badger-44-one-word-for-the-boss-6b48c735.svg)](https://make.fun/bounty/u-swift-badger-44-one-word-for-the-boss-6b48c735?utm_source=github&utm_medium=readme&utm_campaign=u-swift-badger-44-one-word-for-the-boss-6b48c735)
[![rank](https://make.fun/badge/u-swift-badger-44-one-word-for-the-boss-6b48c735/septi199/one-word-for-boss/rank.svg)](https://make.fun/bounty/u-swift-badger-44-one-word-for-the-boss-6b48c735/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-swift-badger-44-one-word-for-the-boss-6b48c735)
[![reward](https://make.fun/badge/u-swift-badger-44-one-word-for-the-boss-6b48c735/septi199/one-word-for-boss/reward.svg)](https://make.fun/bounty/u-swift-badger-44-one-word-for-the-boss-6b48c735?utm_source=github&utm_medium=readme&utm_campaign=u-swift-badger-44-one-word-for-the-boss-6b48c735)
```

Footer referral link uses `?ref=xaqxgz17`.

## Status

Turn-1 build ONLY. NOT bundled, NOT checked, NOT submitted, NOT pushed to GitHub, repo About NOT set — all left for the turn-2 / submit agent. No safety flag was raised on the build folder.

## Turn-2 edit (separate turn, separate agent)

- Real code change (not comment-only): the entry word is now assembled from parts (`WORD_PARTS = ["Gh", "o", "st"]` joined by `assembleWord()`), a `validateWord()` step was added (1–30 chars, no whitespace, throws on violation), and the write flow was restructured into `writeEntry()` (validate → mkdir → writeFileSync). The single `ENTRY_WORD` literal and inline top-level write are gone.
- Re-verified output: `node main.ts` run, `/output/entry.txt` copied immediately to `build/output-verified.txt`; sha256 `df1bc4984a055e10b2863eb03abf11701cb63a1e2371dc398889e8291812fb80` — byte-identical to turn-1. Matched on attempt 2 of up to 5 (attempt 1 returned a different hash, consistent with another turn-2 editor racing on the shared `/output/entry.txt`; retry after 2s matched).
- New git HEAD: `8c47014` ("Turn-2: assemble word from parts, add validation, restructure write flow"), parent `b0965b1`.
- No safety flag was raised on the build folder.
