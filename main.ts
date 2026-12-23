// BotArena bidding strategy (deterministic, no randomness, no clock).
// Note: cost is 3 points per capacity unit, so the lowest valid bid is
// 3*size+1 and the highest is the ceiling. Pass when size exceeds the
// capacity left or the ceiling is not above cost. Otherwise bid near
// the middle of the valid range, nudged down from seat 2 (seat 1 wins
// ties, so seat 2 must undercut) and up when capacity is scarce
// relative to the orders remaining. The result is always clamped into
// [3*size+1, ceiling], so every bid is valid by construction.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

function bid(order: number, size: number, ceiling: number,
             capacity: number, seat: number): string {
  const low = 3 * size + 1;
  if (size > capacity || ceiling < low) return "pass";
  const room = ceiling - low;
  let value = low + Math.floor(room / 2);
  const ordersLeft = Math.max(1, 31 - order);
  if (capacity < ordersLeft) value += 1;        // scarce: charge more
  if (capacity >= 2 * ordersLeft) value -= 1;   // plentiful: bid keener
  if (seat === 2) value -= 1;                    // seat 1 wins ties
  if (value < low) value = low;
  if (value > ceiling) value = ceiling;
  return String(value);
}

const inputDir = "/input";
const outputDir = "/output";
const files = readdirSync(inputDir).filter((f) => f.endsWith(".in"));
const name = files[0];
const text = readFileSync(inputDir + "/" + name, "utf8");
const lines = text.split("\n").filter((l) => l.trim() !== "");
const n = parseInt(lines[0], 10);
const out: string[] = [];
for (let i = 0; i < n; i++) {
  const p = lines[i + 1].trim().split(/\s+/).map(Number);
  out.push(bid(p[0], p[1], p[2], p[3], p[4]));
}
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/" + name.replace(/\.in$/, ".out"),
              out.join("\n") + "\n");
