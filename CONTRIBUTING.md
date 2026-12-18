# Contributing

Thanks for helping people learn. Small fixes are as welcome as whole roadmaps.

## Before you start

- **Small change** (a link, a typo, a clearer sentence): open a pull request straight away.
- **Bigger change** (new stages, a different order): open an issue first and say what's wrong today.
- **New roadmap:** open a "Suggest a roadmap" issue first, so two people don't write the same one.

## What makes a good roadmap

- **One clear goal.** "Hold a 15-minute conversation", not "Know Spanish".
- **Stages build on each other.** Nothing depends on a later stage. Four to seven stages is usually right.
- **Every stage ends in something real:** a meal, a recording, a working program, a measured result.
- **Specific topics.** "Changing from A to D with an anchor finger", not "Chords".
- **Honest time.** Plan for about an hour a day, for someone with a job.
- **Plain words.** Short sentences, no hype. Explain a term the first time you use it.
- **Safety where it matters.** For health, food, electricity, money and law, say when to stop and when to ask a professional.

## Links

- Link to the exact page, not a homepage or a search.
- Choose free pages from people who know the subject: teachers, universities, public bodies, official documentation.
- One or two links per topic. No affiliate links, no referral codes and no pages you need to pay for.
- Say so in the pull request if a link is to your own site.

## Write it yourself

You can use AI to help you draft, but check every step and open every link. Pull requests that read like unchecked AI output are closed.

## Check your change

The check runs by itself on your pull request. To run it on your computer you need Node.js 20 or later:

```bash
node scripts/validate.mjs
```

Everything in the file is explained in [docs/format.md](docs/format.md).

## After you open a pull request

A maintainer reads it, may ask for changes, and merges it. The site updates within a minute or so. By contributing you agree to the contribution terms in the [licence](LICENSE).
