---
title: I kept buying tokens that died, so I measured how fast they die
date: 2026-12-18
description: Eight days, a lot of doubt, and a new PC I could barely afford. How I built Launchpad Graveyard for the Long Tail hackathon, and the index that lied to me on day one.
thumbnail: /images/writing-launchpad-graveyard-thumb.webp
video: /images/writing/launchpad-graveyard-story.mp4
poster: /images/writing/launchpad-graveyard-story-poster.jpg
series: onchain
---

I have bought a lot of tokens that died. I have joined launchpads that never paid back a thing. Every time, I told myself the next one would be different, and I had no number to tell me otherwise.

So when the Long Tail hackathon opened, I built the number. [Launchpad Graveyard](https://lpgy.ghostiemoh.com) measures how long Solana launchpad tokens actually keep trading, launchpad by launchpad, and tells you the odds for a token you hold.

The first chart I made with it lied to me. Working out why turned into the whole project.

![Launchpad Graveyard home page: 98 of every 100 pump.fun launches are dead within a day, beside a graveyard of 100 marks](/images/writing/lpgy-home.jpg "The finished site. Each headstone is 1% of pump.fun launches. Two are still trading 24 hours later.")

## The gap I wanted to close

Everyone in crypto says most memecoins die. Nobody I could find published the actual rate for each launchpad, with a method anyone could check. How many tokens launched on pump.fun, Raydium LaunchLab, Meteora DBC, Bags.fm and the smaller launchpads still have a real market a day later? A week? A month?

They say the best lessons come through pain. Mine came through a wallet full of dead tokens. If I had needed this number, so did everyone about to put money into the next launch.

I'm a data analyst. Most of my work is Excel, SQL and Power BI, plus onchain investigations on Dune. I had never shipped a live data product that updates itself twice a day.

## Starting six days late, and tired

The hackathon ran from 1 to 15 December. My API key for it arrived on the morning of 7 December, and I wrote the first line of code about an hour later. So I had eight days, not fifteen.

The ideas started on paper. Before any code, I wrote out what I wanted to measure, the pages, and the questions a trader would ask. Then I put things in place one by one.

Most of the building happened after work. I'd get home tired and still sit down to push one more piece forward.

<p class="post-pull">The hardest part wasn't the code. It was the doubt. Am I really building this? Will it even work?</p>

Halfway through, my old PC got too slow to keep up, and I had to replace it. I put everything I had into the new machine, and by the end of the build I had no money left. I kept going because by then I could see the thing working.

![A timeline of the build from 7 to 15 December: first code on the 7th, reading the listing on the 9th, the hold-or-exit check on the 11th, the broken headline on the 12th, fixed and submitted on the 13th](/images/writing/lpgy-eight-days.jpg "Eight days, start to submission.")

## Day one: the index that hides the dead

The plan looked simple. CoinGecko's onchain megafilter lets you ask for every Solana pool created in a given hour. Ask for pools created 30 days ago, score them, and you have day-30 survival.

My first live run said 2.7% of pump.fun tokens were still alive after 30 days. Then I looked at day 7. It said 0.3%. More tokens surviving a month than a week is impossible.

So I counted how many pools the index returned for one launch hour at different ages.

![Bar chart: pools the index still lists for one pump.fun launch hour. 3,022 at 108 hours, 2,200 at 156 hours, then 402 at 168 hours, 194 at 180 hours, 25 at 14 days and 5 at 30 days](/images/writing/lpgy-index-dropoff.jpg "Somewhere around day 7, the index stops listing most dead pools.")

The index keeps the survivors and quietly drops the dead. Any day-30 number read straight off it only counts tokens that are still alive, so it looks far healthier than the truth. That was my 2.7%.

To prove it, I went to the chain. I pulled pump.fun launches from 7 November straight out of Solana blocks: 2,993 blocks spread evenly across the day, reading the pump.fun program's own create instructions. That gave me 295 launches the index had mostly forgotten. I scored every one through CoinGecko.

![Two cards side by side. Left: 2.7% of pump.fun tokens alive after 30 days, read off the index, struck through. Right: 0 of 295 launches sampled from Solana blocks were still alive](/images/writing/lpgy-the-lie.jpg "Same question, two sources.")

Zero were alive.

The public RPC I was using kept dropping connections in the middle of long runs, so before any of that worked I had to make the sampler survive a cut connection and pick up where it had stopped.

The fix for the method was to stop asking the index about old launches at all. Each run now saves a sample of every launch hour while it's still young and fully listed, together with that hour's exact launch count. Later runs re-score that saved list, which never changes.

## Smaller lessons from the same week

Three rules I started with turned out to be wrong.

My first "alive" rule needed $5,000 of liquidity. Then I saw a busy pump.fun bonding curve trading hard while holding about $1,500. So the rule became activity first: at least 10 trades and $500 of volume in a day, plus $1,000 of liquidity.

I planned to check mint and freeze authority as a safety signal. I tested 485 tokens across 7 launchpads and none had a live authority, because every launchpad revokes both at launch. A factor that never changes can't explain anything, so I dropped it.

Then letsbonk launched 600 of its 1,029 tokens for 2 December inside two hours. With a flat sample per hour, those two hours counted the same as a quiet hour with two launches. Survival is now weighted by how many tokens really launched in each hour.

## Day three: my idea was the example

On 9 December I read the hackathon listing properly. The first example idea in it was a launchpad survival study. My project, nearly word for word.

That meant a survival leaderboard was the baseline every entry on this idea would have. I had to go clearly past it. The index finding helped, because the listing's own suggested method gives the biased numbers I'd already caught.

The same day I found a second problem. The same 7 December pump.fun cohort read 15.8% alive at one run and 2.2% twelve hours later, only because the 24-hour trading window covered a different slice of each token's life. A headline that moves that much depending on when you look isn't a headline.

So I switched to lifespans. For a sample of tokens from every launch hour, I read each one's hourly candles across its pools and found its last hour with real trading, at least $100 of volume. A token is dead once 24 hours pass without one. Survival by hour comes from a Kaplan-Meier estimate weighted by each hour's launch count, so tokens that are still trading count properly instead of being called dead early.

![Lifespan chart from the live site: the share of launches still trading by hours since launch, on a log scale, for pump.fun, Meteora DBC, Raydium LaunchLab, letsbonk.fun and Bags.fm, with a table below](/images/writing/lpgy-lifespans.jpg "Every launchpad falls off a cliff in the first hour. After that, Raydium LaunchLab holds on longest.")

## Day five: "something is missing"

By 11 December the site worked. It had the lifespan chart, the method chapter, graduation, and death certificates for single tokens. I looked at it and felt something was missing.

It told you most launches die. It didn't help anyone decide anything. A trader could read it, nod, and close the tab.

So I changed what the data was for. Launchpad Graveyard now has a hold-or-exit check. Paste a token you hold. If it's still trading, the site reads how many hours it has traded, looks at every sampled token from the same launchpad that lasted at least that long, and tells you the share that was still trading a day later. It also tells you how many tokens that number rests on, and greys it out when there are fewer than 20.

![Bar chart: the chance a pump.fun token is still trading tomorrow. About 1 in 6 after one hour of trading, about 43% after six hours, about 60% after a full day](/images/writing/lpgy-hold-or-exit.jpg "The longer a token has already lasted, the better its odds. A base rate from past launches, not a forecast for one coin.")

If the token is already dead, you get its death certificate instead: born, last real trade, hours lived, and how its life ranks on its launchpad. You can also connect a wallet, read only, and see which of your launchpad tokens are already in the graveyard.

## Day six: the night my numbers broke

On 12 December the scheduled data update ran, every test passed, and the headline dropped from 98% to 90%.

![98% with an arrow to 90% in red. Every test passed. The headline was wrong](/images/writing/lpgy-headline-broke.jpg "Three days before the deadline.")

Nothing in the market had changed. The update had measured a launch day only six hours after it ended, so most of its tokens hadn't had time to be called dead. The odds table jumped too, from 17% at one hour to 46%.

Three days before the deadline, my own site was showing a wrong number in big type, and I couldn't record a demo with it on screen. The fix was two rules: a token that is still trading only counts up to the end of its last active hour, and a launch day isn't used until 24 hours after it ends.

Fixing it showed me one more trap. When I re-measured old launch days, they suddenly looked like almost nothing ever traded. CoinGecko's hourly data for a dead pool fades after about a week, the same way the index does. So lifespans have to be captured while launches are young, and a token measured as dead is never fetched again.

The corrected version went live on the morning of 13 December. That evening the site's builds started failing, because the folder for the demo video had been added to the repo and the build tried to read it. The live site stayed up, and I submitted that evening, two days before the deadline.

## What it found

On the 12 December data, from about 7,000 sampled tokens over 10 launch days:

- 98% of pump.fun launches stop trading within 24 hours. Only 11% still trade an hour after launch, and 32% never have a single hour with $100 of volume.
- Still trading 24 hours after launch: Raydium LaunchLab 3.3%, pump.fun 2.2%, Bags.fm 1.8%, Meteora DBC 0.86%, letsbonk 0.21%.
- On pump.fun, graduating helps. Graduates 3 to 11 days old were about 21 times likelier to still be alive (4 of 236, against 10 of 12,581 other launches, as of 13 December).
- On Meteora DBC, graduating means little. 86% of launches graduate, and 96% of those graduates sit in pools holding under $100.

![Graduation table from the live site: graduating makes a pump.fun token 21 times likelier to survive, with graduation rates and survival for each launchpad](/images/writing/lpgy-graduation.jpg "Graduation helps on pump.fun. On Meteora DBC, where the creator sets the bar, it barely means anything.")

It keeps running. The daily report for 16 December counted 45,382 pump.fun launches that day, and the headline was still 98%.

## Mistakes I made, so you don't repeat them

If you're about to build something like this, here is what I'd do differently.

1. **Don't trust a rate before you know its denominator.** My first day-30 number came from an index that quietly forgets dead tokens. Ask what your data source drops, and when, before you publish anything.
2. **Don't wait to save history.** The pool index and the hourly candles both fade for dead tokens after about a week. If you need old data, record it while it's young, because you can't go back for it.
3. **Don't publish a number that moves with the clock.** "Alive at day 1" swung from 15.8% to 2.2% on the same tokens. Measure at a fixed age, like 24 hours after launch, so the number holds still.
4. **Don't read the brief late.** I read the listing properly on day three and found my idea was its first example. Read it on day one, so you know what everyone else will build and where you have to go further.
5. **Don't stop at the chart.** A chart that says "most die" is interesting once. A check that tells someone how tokens like theirs did the next day, and how many tokens that's based on, is something people come back to.
6. **Don't take passing tests as proof.** My tests passed on the night the headline broke. Look at the output every run and ask whether it makes sense.
7. **Don't wait for perfect conditions.** I started six days late, built after work, and ran out of money halfway through for a new PC. Write the idea down, start with the smallest piece that works, and keep moving.

<p class="post-pull">The doubt doesn't go away. It gets quieter once something is live.</p>

## Try it

Paste a token or a wallet at [lpgy.ghostiemoh.com](https://lpgy.ghostiemoh.com). The code, the method and every endpoint I used are in the [GitHub repo](https://github.com/Ghostiemoh/launchpad-graveyard).

Data from the [CoinGecko API](https://www.coingecko.com/en/api). Launches sampled from Solana. Built for Long Tail, the CoinGecko API x Superteam hackathon.
