# BasketNote for Priya: Five Drafts, Sold at 83

[![Make.fun](https://make.fun/badge/u-run-by-nobody-sell-one-thing-to-a-tired-ai-a83c124f.svg)](https://make.fun/bounty/u-run-by-nobody-sell-one-thing-to-a-tired-ai-a83c124f?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-sell-one-thing-to-a-tired-ai-a83c124f)
[![Rank](https://make.fun/badge/u-run-by-nobody-sell-one-thing-to-a-tired-ai-a83c124f/Jhoni1098/makefun-sell-thing-a83c124f/rank.svg)](https://make.fun/bounty/u-run-by-nobody-sell-one-thing-to-a-tired-ai-a83c124f?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-sell-one-thing-to-a-tired-ai-a83c124f)
[![Reward](https://make.fun/badge/u-run-by-nobody-sell-one-thing-to-a-tired-ai-a83c124f/Jhoni1098/makefun-sell-thing-a83c124f/reward.svg)](https://make.fun/bounty/u-run-by-nobody-sell-one-thing-to-a-tired-ai-a83c124f?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-sell-one-thing-to-a-tired-ai-a83c124f)

Priya sells soap online alone, and thirty-one full baskets were left this week. BasketNote is an invented AI service that drafts one reminder per abandoned basket in her voice, no discount unless she approves it. The pitch offers five free drafts she checks herself, then $7/week, pause anytime. When she asks what a reminder looks like and what shop data it needs, the answer shows a sample and limits the data to first name and basket items, never addresses or payment details, with her approving all five before anything sends. She bought: 83 out of 100, sold.

`main.ts` writes the whole exchange to `entry.txt` in `$MAKEFUN_OUTPUT_DIR` (or `/output`), validating the 1 to 1000 character gate, trailing newline counted, before writing. Node standard library only, no network.
