// Bitcoin Price Tomorrow — one line, at most 280 characters: one exact
// Bitcoin price in USD for the Binance BTC/USDT daily close at 00:00 UTC
// on Dec 7, plus one sentence of reasoning. Facts at prep (Finnhub,
// 2026-12-05 17:07 UTC): BTC $43,233, day low $40,832, Dec 4 close
// $45,500, $3.8B liquidations. Call: the $40,832 low holds, but the
// $45,500 close is rejected — sellers are not done.
import * as fs from "node:fs";

const CALL = {
  price: 41200,
  day: "December 6",
  level: "$40,832 low",
  rejected: "$45,500 close",
  catalyst: "$3.8B liquidation flush",
} as const;

function buildCall(c: typeof CALL): string {
  return (
    `Bitcoin closes ${c.day} at $${c.price.toLocaleString("en-US")}. ` +
    `The ${c.level} holds as support after the ${c.catalyst}, ` +
    `but the ${c.rejected} is rejected — sellers are not done.`
  );
}

const line = buildCall(CALL);
const chars = [...line].length;

function validate(text: string): void {
  if (chars < 1 || chars > 280) throw new Error(`line is ${chars} chars, must be 1-280`);
  if (text.trim() !== text || text.includes("\n")) throw new Error("line must be one trimmed line");
  if (!/\$\d{2},\d{3}/.test(text)) throw new Error("line must give one exact price");
  if ((text.match(/\$/g) || []).length !== 4) throw new Error("line must name exactly one price plus its levels");
  if (!/liquidation flush/.test(text)) throw new Error("reasoning must name its catalyst");
}

validate(line);

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${chars} chars to /output/entry.txt`);
