[![make.fun](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/c/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/HayaMax27/makefun-hundred-play-pitch/rank.svg)](https://make.fun/c/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/HayaMax27/makefun-hundred-play-pitch/reward.svg)](https://make.fun/c/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)

# Crumb & Curse

A four-line game pitch for make.fun's [The Hundred-Play Pitch Jam](https://make.fun/c/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd).

`main.ts` (Node 22, stdlib only) writes the pitch to `/output/entry.txt`:

```text
Crumb & Curse
You run a midnight bakery for monsters, and every loaf you sell rewrites one rule of your shop.
In your first thirty seconds you take a growling regular's order, knead dough to a beat only you can hear, and slide the loaf into an oven that is also a slot machine.
Each night deals twelve new hungry regulars and a fresh curse on the oven, and one recipe you invent stays on the menu forever, so the hundredth bakery is one you built yourself.
```

Exactly four lines, 87 words, 456 characters. The program checks those limits itself and fails loudly if they ever break.

## Run it

```sh
node main.ts
cat /output/entry.txt
```
