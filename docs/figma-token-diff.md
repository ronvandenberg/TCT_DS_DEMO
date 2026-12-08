# Figma and code Dark colour diff

Checked on 2026-12-08. Figma file `vl3zaAcPNzn66L838PDZu3`, collection `Color`, mode Dark, against `[data-theme='dark']` in `src/styles/tokens.css`.

All 60 Dark values differ. The Light values match in all 60 cases, so Light is shown once.

In Figma, each hue's Dark scale is its Light scale reversed (`slate/0` Dark is the Light `slate/1000`). The code uses its own hand-tuned Dark values.

| Token | Light (Figma and code) | Figma Dark | Code Dark |
| --- | --- | --- | --- |
| color/slate/0 | #ffffff | #040a1c | #0b1020 |
| color/slate/50 | #f5f7fa | #131b2e | #111a2b |
| color/slate/100 | #e7ecf2 | #253144 | #192438 |
| color/slate/200 | #d1dae5 | #3b495c | #25334a |
| color/slate/300 | #b3bfcf | #55647a | #71839e |
| color/slate/400 | #91a0b5 | #728198 | #8394ad |
| color/slate/500 | #728198 | #91a0b5 | #99a9bf |
| color/slate/600 | #55647a | #b3bfcf | #adbcd0 |
| color/slate/700 | #3b495c | #d1dae5 | #c1cdde |
| color/slate/800 | #253144 | #e7ecf2 | #d5dfeb |
| color/slate/900 | #131b2e | #f5f7fa | #e7edf5 |
| color/slate/1000 | #040a1c | #ffffff | #f7faff |
| color/indigo/0 | #f9fafe | #1c1659 | #141339 |
| color/indigo/50 | #f0f3fe | #2d2d71 | #1e1d48 |
| color/indigo/100 | #dce4fe | #3b34aa | #2c295f |
| color/indigo/200 | #c3cffe | #4b41db | #3e3980 |
| color/indigo/300 | #a7b6fc | #5d5eed | #5753a7 |
| color/indigo/400 | #8c9afa | #747cf5 | #766fd4 |
| color/indigo/500 | #747cf5 | #8c9afa | #98a7ff |
| color/indigo/600 | #5d5eed | #a7b6fc | #aab8ff |
| color/indigo/700 | #4b41db | #c3cffe | #bdc9ff |
| color/indigo/800 | #3b34aa | #dce4fe | #d2daff |
| color/indigo/900 | #2d2d71 | #f0f3fe | #e6eaff |
| color/indigo/1000 | #1c1659 | #f9fafe | #f5f6ff |
| color/green/0 | #f1fef8 | #002c20 | #082117 |
| color/green/50 | #e2faef | #0b4232 | #0d2b20 |
| color/green/100 | #c2f2db | #065a43 | #103a29 |
| color/green/200 | #92e6bf | #067253 | #164d36 |
| color/green/300 | #4ed7a1 | #058b62 | #1e6648 |
| color/green/400 | #28bf89 | #15a574 | #33865f |
| color/green/500 | #15a574 | #28bf89 | #6bdbac |
| color/green/600 | #058b62 | #4ed7a1 | #82e5ba |
| color/green/700 | #067253 | #92e6bf | #a3edcc |
| color/green/800 | #065a43 | #c2f2db | #bff3dd |
| color/green/900 | #0b4232 | #e2faef | #d9f8ec |
| color/green/1000 | #002c20 | #f1fef8 | #effdf7 |
| color/amber/0 | #fffae9 | #3f1500 | #261a0a |
| color/amber/50 | #fdf3d4 | #5c2606 | #32220c |
| color/amber/100 | #fee1a2 | #78350f | #442e0d |
| color/amber/200 | #fcc955 | #95480f | #5b3e10 |
| color/amber/300 | #f2ab1c | #b15b0e | #805819 |
| color/amber/400 | #e48c0e | #cf700a | #f0bb63 |
| color/amber/500 | #cf700a | #e48c0e | #f5c87d |
| color/amber/600 | #b15b0e | #f2ab1c | #f7d498 |
| color/amber/700 | #95480f | #fcc955 | #f9dfaf |
| color/amber/800 | #78350f | #fee1a2 | #fbe9c5 |
| color/amber/900 | #5c2606 | #fdf3d4 | #fcf1db |
| color/amber/1000 | #3f1500 | #fffae9 | #fff9eb |
| color/red/0 | #fff8f8 | #4b0005 | #281116 |
| color/red/50 | #feefef | #661616 | #36171c |
| color/red/100 | #ffdad9 | #881e1e | #491d22 |
| color/red/200 | #febfbb | #ae2223 | #61262d |
| color/red/300 | #fe9b98 | #d32b2a | #81343d |
| color/red/400 | #f87473 | #ea4f4c | #b04c56 |
| color/red/500 | #ea4f4c | #f87473 | #ff9c98 |
| color/red/600 | #d32b2a | #fe9b98 | #ffafae |
| color/red/700 | #ae2223 | #febfbb | #ffc5c2 |
| color/red/800 | #881e1e | #ffdad9 | #ffdbd9 |
| color/red/900 | #661616 | #feefef | #ffe9e8 |
| color/red/1000 | #4b0005 | #fff8f8 | #fff5f4 |
