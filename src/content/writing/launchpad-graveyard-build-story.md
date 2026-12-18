---
title: I kept buying tokens that died, so I measured how fast they die
date: 2026-12-18
description: How I built Launchpad Graveyard for the Long Tail hackathon in eight days, after work and on a new PC I could barely afford. An index that quietly hides dead tokens, the night my own numbers broke, and the change that turned a chart into a tool someone can use.
thumbnail: /images/writing-launchpad-graveyard-thumb.webp
series: onchain
---

I have bought a lot of tokens that died. I have joined launchpads that never paid back a thing. Every time, I told myself the next one would be different, and I had no number to tell me otherwise.

So when the Long Tail hackathon opened, I built the number. [Launchpad Graveyard](https://lpgy.ghostiemoh.com) measures how long Solana launchpad tokens actually keep trading, launchpad by launchpad, and tells you the odds for a token you hold.

The first chart I made with it lied to me. On 7 December my first live run said 2.7% of pump.fun tokens were still alive 30 days after launch. Then I looked at day 7. It said 0.3%. More tokens surviving a month than a week is impossible, so the chart was wrong. Working out why turned into the whole project.

This is how I built it for Long Tail, the CoinGecko API x Superteam hackathon on Solana. If you're about to build something with onchain data, most of what follows is what I wish someone had told me on day one.

<video src="/images/writing/launchpad-graveyard-story.mp4" controls muted playsinline loop preload="metadata" poster="/images/writing/launchpad-graveyard-story-poster.jpg" style="width:100%;max-width:420px;display:block;margin:1.5rem auto;border-radius:12px"></video>

## The gap I wanted to close

Everyone in crypto says most memecoins die. Nobody I could find published the actual rate for each launchpad, with a method anyone could check. How many tokens launched on pump.fun, Raydium LaunchLab, Meteora DBC, Bags.fm and the smaller launchpads still have a real market a day later? A week? A month?

They say the best lessons come through pain. Mine came through a wallet full of dead tokens. I figured that if I'd needed this number, so did everyone about to put money into the next launch.

I'm a data analyst. Most of my work is Excel, SQL and Power BI, plus onchain investigations on Dune. I had never shipped a live data product that updates itself twice a day.

## Starting six days late, and tired

The hackathon ran from 1 to 15 December. My Analyst API key arrived on the morning of 7 December, and I wrote the first line of code about an hour later. So I had eight days, not fifteen.

The ideas started on paper. Before any code, I wrote out what I wanted to measure, the pages, the questions a trader would ask, and then put things in place one by one.

Most of the building happened after work. I'd get home tired and still sit down to push one more piece forward. The hardest part wasn't the code. It was the doubt: am I really building this? Will it even work? Is anyone going to use it?

Halfway through, my old PC got too slow to keep up, and I had to replace it. I put everything I had into the new machine, and by the end of the build I was stranded with no money left. I kept going because by then I could see the thing working.

## Day one: the index that hides the dead

The plan looked simple. CoinGecko's onchain megafilter lets you ask for every Solana pool created in a given hour. Ask for pools created 30 days ago, score them, and you have day-30 survival.

Except the counts made no sense. For one launch hour on pump.fun, here's how many pools megafilter returned at different ages:

| Pool age | 72h | 108h | 156h | 168h | 180h | 14 days | 30 days |
|---|---|---|---|---|---|---|---|
| Pools found | 1,199 | 3,022 | 2,200 | 402 | 194 | 25 | 5 |

Somewhere around day 7 the index stops listing most dead pools. It keeps the survivors. So any day-30 number you read straight off it only counts tokens that are still alive, and it looks far healthier than the truth. That was my 2.7%.

To prove it, I went to the chain. I pulled pump.fun launches from 7 November straight out of Solana blocks: 2,993 blocks spread evenly across the day, reading the pump.fun program's own create instructions. That gave me 295 launches the index had mostly forgotten. I scored every one through CoinGecko.

Zero were alive.

![The method chapter on the live site: survival read off the index collapses at day 7, because dead pools drop out](/images/writing/launchpad-graveyard-method.jpg "Read off what the index still lists, day-30 survival looks like 1.0%. Sampled from Solana blocks, it's 0 of 295.")

The public RPC I was using kept dropping connections in the middle of long runs, so before any of that worked I had to make the sampler survive a cut connection and pick up where it had stopped.

The fix for the method was to stop asking the index about old launches at all. Each run now saves a sample of every launch hour while it's still young and fully listed, together with that hour's exact launch count. Later runs re-score that saved list, which never changes. The denominator is fixed the day it's recorded.

## Smaller lessons from the same week

Three rules I started with turned out to be wrong.

My first "alive" rule needed $5,000 of liquidity. Then I saw a busy pump.fun bonding curve trading hard while holding about $1,500. Liquidity alone misreads live tokens, so the rule became activity first: at least 10 trades and $500 of volume in a day, plus $1,000 of liquidity.

I planned to check mint and freeze authority as a safety signal. I tested 485 tokens across 7 launchpads and none had a live authority, because every launchpad revokes both at launch. A factor that never changes can't explain anything, so I dropped it.

Then letsbonk launched 600 of its 1,029 tokens for 2 December inside two hours. With a flat sample per hour, those two hours counted the same as a quiet hour with two launches. Survival is now weighted by how many tokens really launched in each hour.

## Day three: my idea was the example

On 9 December I sat down and read the hackathon listing properly. The first example idea in it was a launchpad survival study. My project, nearly word for word.

That meant a survival leaderboard was the baseline every entry on this idea would have. I had to go clearly past it. The index finding helped, because the listing's own suggested method gives the biased numbers I'd already caught.

The same day I found a second problem with "alive at day 1". The same 7 December pump.fun cohort read 15.8% alive at one run and 2.2% twelve hours later, only because the 24-hour trading window covered a different slice of each token's life. A headline that moves that much depending on when you look isn't a headline.

So I switched to lifespans. For a sample of tokens from every launch hour, I read each one's hourly OHLCV across its pools and found its last hour with real trading, at least $100 of volume. A token is dead once 24 hours pass without one. Survival by hour comes from a Kaplan-Meier estimate weighted by each hour's launch count, so tokens that are still trading count properly instead of being called dead early.

That gave me the number on the home page.

![Launchpad Graveyard home page: 98 of every 100 pump.fun launches are dead within a day, beside a graveyard of 100 marks](/images/writing/launchpad-graveyard-home.jpg "Each headstone is 1% of pump.fun launches. Two are still trading after 24 hours.")

## Day five: "something is missing"

By 11 December the site worked. It had the lifespan chart, the method chapter, graduation, and death certificates for single tokens. I looked at it and felt something was missing.

It told you most launches die. It didn't help anyone decide anything. A judge, or a trader, could read it, nod, and close the tab.

So I changed what the data was for. Launchpad Graveyard now has a hold-or-exit check. Paste a token you hold. If it's still trading, the site reads how many hours it has traded, then looks at every sampled token from the same launchpad that lasted at least that long, and tells you the share that was still trading a day later. It also tells you how many tokens that number rests on, and greys it out when there are fewer than 20.

On the 12 December data, a pump.fun token still trading an hour after launch had about a 1 in 6 chance of trading a day later. After 6 hours, about 43%. After a full day, about 60%. That's a base rate from past launches, not a prediction for one coin, and the page says so.

If the token is already dead, you get its death certificate instead: born, last real trade, hours lived, and how its life ranks on its launchpad. You can also connect a wallet, read only, and see which of your launchpad tokens are already in the graveyard.

## Day six: the night my numbers broke

On 12 December the scheduled data update ran, every test passed, and the headline dropped from 98% to 90%.

Nothing in the market had changed. The update had measured a launch day only six hours after it ended. Most of its tokens hadn't had time to be called dead, so they were counted as alive. 154 of 192 pump.fun tokens from that day were "not dead" yet. The odds table went from 17% at one hour to 46%.

Three days before the deadline, my own site was showing a wrong number in big type, and I couldn't record a demo with it on screen. The fix was two rules: a token that is still trading only counts up to the end of its last active hour, and a launch day isn't used until 24 hours after it ends.

Fixing it showed me one more trap. When I re-measured old launch days, they suddenly looked like almost nothing ever traded. CoinGecko's hourly data for a dead pool fades after about a week, the same way the index does. So lifespans have to be captured while launches are young, and a token measured as dead is never fetched again.

The corrected version went live on the morning of 13 December. That evening the site's builds started failing, because the folder for the demo video had been added to the repo and the build tried to read it. The live site stayed up, and I submitted that evening, two days before the deadline. The build fix landed about fifteen minutes later.

## What it found

On the 12 December data, from about 7,000 sampled tokens over 10 launch days:

- 98% of pump.fun launches stop trading within 24 hours. Only 11% still trade an hour after launch, and 32% never have a single hour with $100 of volume.
- Still trading 24 hours after launch: Raydium LaunchLab 3.3%, pump.fun 2.2%, Bags.fm 1.8%, Meteora DBC 0.86%, letsbonk 0.21%.
- On pump.fun, graduating helps. Graduates 3 to 11 days old were about 21 times likelier to still be alive (4 of 236, against 10 of 12,581 other launches, as of 13 December).
- On Meteora DBC, graduating means little. 86% of launches graduate, and 96% of those graduates sit in pools holding under $100.

It keeps running. The daily report for 16 December counted 45,382 pump.fun launches that day, and the headline was still 98%.

## Mistakes I made, so you don't repeat them

If you're about to build something like this, here is what I'd do differently.

1. Don't trust a rate before you know its denominator. My first day-30 number came from an index that quietly forgets dead tokens. Ask what your data source drops, and when, before you publish anything.
2. Don't wait to save history. The pool index and the hourly candles both fade for dead tokens after about a week. If you need old data, record it while it's young, because you can't go back for it.
3. Don't publish a number that moves with the clock. "Alive at day 1" swung from 15.8% to 2.2% on the same tokens. Measure at a fixed age, like 24 hours after launch, so the number holds still.
4. Don't read the brief late. I read the listing properly on day three and found my idea was its first example. Read it on day one, so you know what everyone else will build and where you have to go further.
5. Don't stop at the chart. A chart that says "most die" is interesting once. A check that tells someone how tokens like theirs did the next day, and how many tokens that's based on, is something people come back to.
6. Don't take passing tests as proof. My tests passed on the night the headline broke. Look at the output every run and ask whether it makes sense.
7. Don't wait for perfect conditions. I started six days late, built after work, and ran out of money halfway through for a new PC. Write the idea down, start with the smallest piece that works, and keep moving. The doubt doesn't go away, but it gets quieter once something is live.

## Try it

Paste a token or a wallet at [lpgy.ghostiemoh.com](https://lpgy.ghostiemoh.com). The code, the method and every endpoint I used are in the [GitHub repo](https://github.com/Ghostiemoh/launchpad-graveyard).

Data from the [CoinGecko API](https://www.coingecko.com/en/api). Launches sampled from Solana. Built for Long Tail, the CoinGecko API x Superteam hackathon.
