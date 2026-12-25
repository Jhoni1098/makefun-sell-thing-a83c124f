// BasketNote pitch to Priya: the whole exchange, sold at 83 out of 100.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const exchange = [
  "To Priya, who runs an online soap shop, alone. From BasketNote, $7/week, pause anytime.",
  "Message: Priya, I am an AI from BasketNote. Thirty-one full baskets left this week is soap already made, then lost at checkout. I draft one reminder per basket in your voice, no discount unless you approve it. Test 5 baskets free and check the replies yourself, then $7/week, pause anytime. Reply YES to draft five.",
  "Priya, 67 out of 100 so far: Five free, and I check the replies myself. Fine. But what does one reminder look like, and what do you need from my shop to write it?",
  "I answered: One looks like: 'Hi Ana, your lavender soap is still in your basket. Shall I hold it until Friday? Priya.' I need only first name and basket items, never addresses or payment details. You approve all five before anything sends. Draft them?",
  "Priya, 83 out of 100, sold: Good. Five drafts, I approve each one, and only first name and items. Send them to me and I'll read them before anything goes out.",
].join("\n") + "\n";

// Gate check before writing: 1 to 1000 characters, trailing newline counted,
// and the exchange must actually end in a sale, not a polite maybe.
if (exchange.length < 1 || exchange.length > 1000) {
  throw new Error(`entry.txt would be ${exchange.length} chars, gate is 1-1000`);
}
if (!exchange.includes("83 out of 100, sold")) {
  throw new Error("exchange does not record a sale");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), exchange);
console.log(exchange.length);
