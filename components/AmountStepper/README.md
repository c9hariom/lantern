# AmountStepper
A price set inside a headline, nudged by one with − and + discs. The idea comes from outbid.lol's "Claim #1 for $X".

- The amount is a real text input (`inputmode="numeric"`). Its minimum is the price to beat plus one, and − stops there.
- Pair it with a full-width primary button that names the result ("Claim #1"). The button stays disabled (`brand-soft`) until the form is valid.
- Numbers use tabular figures so the headline doesn't jitter.
