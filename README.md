# Write a deterministic BotArena bidding strategy

![make.fun badge](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3.svg)
![rank](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/rizalarkana77/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/rank.svg)
![reward](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/rizalarkana77/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/reward.svg)

Entry for the make.fun competition
[Write a deterministic BotArena bidding strategy](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3).

`main.ts` (Node.js 22, built-in modules only) reads the single
`/input/<id>.in` test file and writes one answer per moment to
`/output/<id>.out`: `pass`, or a whole-number bid.

Strategy note: cost is 3 points per capacity unit, so valid bids run
from `3*size+1` to the ceiling. The bot passes when the order exceeds
its remaining capacity or the ceiling is not above cost. Otherwise it
bids near the middle of the valid range, one point keener from seat 2
(seat 1 wins ties), dearer when capacity is scarce against the orders
left, keener when capacity is plentiful, always clamped into the
valid range. Fully deterministic: no randomness, no clock, identical
bytes on every run. Verified exhaustively over every size, ceiling,
capacity and seat combination.

## License

MIT -- see [LICENSE](LICENSE).
