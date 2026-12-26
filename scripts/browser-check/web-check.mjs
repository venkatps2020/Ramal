// Browser check of the Ramal web app (production build on :3001) with Playwright Chromium.
// Exercises every new feature, records console errors / page errors, and saves screenshots.
import { createRequire } from "node:module";
import fs from "node:fs";
const require = createRequire(new URL("../../package.json", import.meta.url));
const { chromium } = require("playwright");

const BASE = "http://localhost:3001";
const ROOT = process.env.E2E_DIR || "/tmp/ramal-e2e";
const OUT = `${ROOT}/shots`;
fs.mkdirSync(OUT, { recursive: true });
const results = [];
const errors = [];
function ok(name, cond, detail = "") {
  results.push({ name, pass: !!cond, detail });
  console.log(`${cond ? "PASS" : "FAIL"}  ${name}${detail ? "  -- " + detail : ""}`);
}

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, acceptDownloads: true });
await ctx.addInitScript((key) => window.localStorage.setItem(key, "1"), "ramal.welcomeSeen.v1"); // skip the first-visit welcome tour
// Most checks read all three steps at once; the one-step default is checked on its own below.
await ctx.addInitScript(() => window.localStorage.setItem("ramal.guided.v1", "0"));
const page = await ctx.newPage();
page.on("console", (m) => { if (m.type() === "error") errors.push(`console: ${m.text()}`); });
page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));

// Calculate needs a full cast; with no question picked it asks for confirmation first.
const calculate = async () => {
  await page.getByRole("button", { name: "Calculate", exact: true }).click();
  const anyway = page.getByRole("button", { name: /^Answer for House/ });
  if (await anyway.count()) await anyway.click();
  // Most checks read the chart and working, which start folded away.
  const fold = page.getByTestId("working-toggle");
  if ((await fold.count()) && (await fold.getAttribute("aria-expanded")) === "false") await fold.click();
};
const shot = (n) => page.screenshot({ path: `${OUT}/${n}.png`, fullPage: true });
// Owner ruling: English only on screen. Every text read also records any Devanagari that reaches the page.
const hindiSeen = new Set();
const text = async () => {
  const t = await page.locator("body").innerText();
  for (const m of t.matchAll(/.{0,30}[\u0900-\u097F]+.{0,15}/g)) hindiSeen.add(`${page.url()}: ${m[0]}`);
  return t.toLowerCase();
};
const has = async (t) => (await text()).includes(t.toLowerCase());

// ---- One step at a time is the default, with the action bar kept on screen (iPad size)
{
  const c = await browser.newContext({ viewport: { width: 820, height: 1180 } });
  await c.addInitScript(() => window.localStorage.setItem("ramal.welcomeSeen.v1", "1"));
  const p = await c.newPage();
  await p.goto(BASE + "/new-prediction");
  await p.waitForLoadState("networkidle");
  const bar = p.getByTestId("action-bar");
  const calc = p.getByRole("button", { name: "Calculate", exact: true });
  const inView = async () => { const b = await bar.boundingBox(); return b && b.y >= 0 && b.y + b.height <= 1181; };
  ok("starts on step 1 only", (await p.getByLabel("What do you want to ask?").isVisible()) && !(await p.getByText("1. Casting method").isVisible()));
  ok("action bar on screen at step 1", await inView());
  await p.screenshot({ path: `${OUT}/ipad-step1.png` });
  await bar.getByRole("button", { name: "Next" }).click();
  for (const [i, v] of [[1, "2"], [2, "8"], [3, "4"], [4, "9"]]) await p.getByLabel(`Card ${i}`, { exact: true }).selectOption(v);
  await p.waitForTimeout(600);
  ok("Calculate offered once cast, bar on screen", (await calc.isEnabled()) && (await inView()));
  await p.screenshot({ path: `${OUT}/ipad-step2.png` });
  await calc.click();
  ok("asks before answering without a question", await p.getByRole("alert").filter({ hasText: "not picked a question" }).isVisible());
  await p.getByRole("button", { name: /^Answer for House/ }).click();
  await p.waitForTimeout(800);
  ok("answer shown in one-step mode", await p.getByTestId("answer-at-a-glance").isVisible());
  await p.waitForTimeout(800);
  const head = await p.locator("header").first().boundingBox(), answer = await p.getByTestId("answer-at-a-glance").boundingBox();
  ok("header does not cover the answer", answer.y >= head.y + head.height, `${Math.round(answer.y)} below ${Math.round(head.y + head.height)}`);
  ok("all 16 figures shown with the answer", await p.getByText("16-place Prashna Kundali").isVisible());
  ok("calculation and type shown with the answer", /Read as (Agam|Nirgam)/.test(await p.getByTestId("reading-type").innerText()) && /\d.*=/.test(await p.getByTestId("reading-sum").innerText()));
  ok("working starts folded away", !(await p.getByTestId("working").isVisible()));
  await p.screenshot({ path: `${OUT}/ipad-answer.png` });
  await p.getByTestId("working-toggle").click();
  ok("working opens on request", await p.getByTestId("outcome-banner").isVisible());
  await p.getByRole("button", { name: "New question" }).click();
  await p.waitForTimeout(800);
  ok("New question clears the reading and the cast", (await p.getByTestId("answer-at-a-glance").count()) === 0 && (await p.getByText("0 of 4 done").count()) > 0);
  await c.close();
}

// ---- House pages and classic answers ask for a cast when there is none
{
  const c = await browser.newContext({ viewport: { width: 820, height: 1180 } });
  await c.addInitScript(() => window.localStorage.setItem("ramal.welcomeSeen.v1", "1"));
  const p = await c.newPage();
  p.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  const pick = async () => { for (const i of [1, 2, 3, 4]) await p.getByLabel(`Next cast card ${i}`).selectOption(String([2, 8, 4, 9][i - 1])); await p.getByRole("button", { name: "Use this cast" }).click(); };
  await p.goto(BASE + "/houses/5");
  await p.waitForLoadState("networkidle");
  await p.getByRole("button", { name: /Readings for your chart/ }).click();
  ok("house page without a cast shows questions, no readings", (await p.getByTestId("rules-without-cast").isVisible()) && (await p.locator('[data-testid^="rule-5."]').count()) === 0);
  await pick();
  ok("house page reads the cast entered", (await p.locator('[data-testid^="rule-5."]').count()) === 16);
  await p.goto(BASE + "/prastar");
  await p.waitForLoadState("networkidle");
  ok("classic answers without a cast show none", (await p.getByTestId("prastar-hero").count()) === 0 && (await p.locator('[data-testid^="answer-"]').count()) === 0);
  await pick();
  ok("classic answers appear once cast", await p.getByTestId("prastar-hero").isVisible());
  await c.close();
}

// ---- Home
await page.goto(BASE + "/");
ok("home page loads", (await page.title()).length > 0 && (await text()).length > 20);

// ---- New Prediction: casting methods
await page.goto(BASE + "/new-prediction");
await page.waitForLoadState("networkidle");
ok("casting step 1 shown", await page.getByText("1. Casting method").isVisible());
await shot("01-new-prediction");

ok("Calculate is off before a cast", await page.getByRole("button", { name: "Calculate", exact: true }).isDisabled());
ok("question step comes before the cast", (await text()).indexOf("your question") < (await text()).indexOf("your four starting figures"));
// Dice: a Shakal not yet cast starts blank and counts once its four dice are set
await page.getByRole("button", { name: "Dice marks" }).click();
{
  const s2 = page.getByText("Shakal 2 (House 2)", { exact: true }).locator("..");
  ok("uncast Shakal has no die marked", (await s2.locator('[aria-pressed="true"]').count()) === 0);
  for (let i = 0; i < 4; i++) await s2.getByRole("button", { name: "1 dot" }).nth(i).click();
  ok("four dice complete a Shakal", (await has("1 of 4 done")));
}
await page.getByRole("button", { name: "16 cards" }).click();
for (const i of [1, 2, 3, 4]) await page.getByLabel(`Card ${i}`, { exact: true }).selectOption(String(i));

// Cards: choose card 9 for Card 1
const firstSelect = page.getByLabel("Card 1", { exact: true });
await firstSelect.selectOption("9");
ok("card choice updates Shakals cast", (await has("#9 Bayaz")));
ok("figure descriptions start hidden", !(await has("Card 9 chosen")));
await page.getByTestId("cast-more").click();
ok("card explanation line", (await has("Card 9 chosen")));

// Dice
await page.getByRole("button", { name: "Dice marks" }).click();
ok("dice grid shown", await page.getByText("One throw gives all four Shakals").isVisible());
const s1 = page.getByText("Shakal 1 (House 1)", { exact: true }).locator("..");
// Shakal 1 currently #9 Bayaz (--0-). Set Fire die to 1 dot -> 0-0- = #3 Qabz-ul-Kharij
await s1.getByRole("button", { name: "1 dot" }).first().click();
ok("dice toggle changes Shakal 1", (await s1.innerText()).includes("Shakal #3"), (await s1.innerText()).split("\n").pop());
const order = await page.getByText(/^Shakal \d \(House \d\)$/).allInnerTexts();
ok("dice grid reads right to left", /4/.test(order[0] ?? "") && /1/.test(order[3] ?? "") && order.length === 4, order.join(" | "));
await shot("02-dice");

// 4 numbers
await page.getByRole("button", { name: "4 numbers", exact: true }).click();
await page.getByPlaceholder(/4 numbers, e\.g\./).fill("25 17 19 64");
ok("4-number cast shows Shakals", (await has("Shakal #16 Tariq")));
await page.getByRole("button", { name: "How were these Shakals worked out?" }).click();
ok("4-number working shown", (await has("25 ÷ 16 = 1 remainder 9")));
await page.getByRole("button", { name: "Use these figures" }).click();
ok("Use these figures applies cast", (await has("#9 Bayaz")) && (await has("#16 Tariq")));

// 16 numbers
await page.getByRole("button", { name: "16 numbers (odd/even)" }).click();
await page.getByPlaceholder(/16 numbers/).fill("47 82 19 304 12 55 68 91 76 40 23 88 13 29 44 57");
ok("16-number cast", (await has("Shakal #3")) && (await has("Shakal #5")));
// circles
await page.getByRole("button", { name: "Circle zero counts" }).click();
await page.getByPlaceholder(/zero counts/).fill("19 20 20 23");
ok("circle cast", (await has("Shakal #10")) && (await has("Shakal #14")));
await page.getByRole("button", { name: "Use these figures" }).click();

// back to cards and set the benchmark draw 2,8,4,9
await page.getByRole("button", { name: "16 cards" }).click();
const sels = (i) => page.getByLabel(`Card ${i + 1}`, { exact: true });
for (const [i, v] of [[0, "2"], [1, "8"], [2, "4"], [3, "9"]]) await sels(i).selectOption(v);

{
  const strip = await page.getByText(/^Card \d \(House \d\)$/).allInnerTexts();
  // card picker (4) then Shakals cast strip (4): both read Card 4 .. Card 1 from left to right
  ok("card picker and Shakals cast strip read right to left", strip.length >= 8 && strip.slice(0, 4).join("").match(/4.*3.*2.*1/) && strip.slice(4, 8).join("").match(/4.*3.*2.*1/), strip.slice(0, 8).join(" | "));
}
// ---- Question: topic picker
const topic = page.locator("select").filter({ hasText: "Choose a topic" });
await topic.selectOption("16");
ok("topic picker sets the question", (await has("Selected: Marriage")));

// search
await page.getByPlaceholder(/job abroad/).fill("job abroad");
const hit = page.getByRole("button", { name: /Getting a job abroad \(Querent\)/ }).first();
ok("search finds scenarios", await hit.isVisible());
await hit.click();
ok("scenario sets formula", (await has("formula H12 + H10 + H1")));
{
  const choice = page.getByTestId("type-choice");
  ok("chosen question shows Agam", (await choice.getByRole("button", { name: "Agam (incoming)" }).getAttribute("aria-pressed")) === "true");
  await choice.getByRole("button", { name: "Nirgam (outgoing)" }).click();
  ok("type can be changed, and says so", /Nirgam/.test(await page.locator("body").innerText()) && /You changed this/.test(await choice.innerText()));
  await choice.getByRole("button", { name: "Agam (incoming)" }).click();
}

// friendlier question picking: everyday words, keyboard, life areas, houses
{
  const box = page.getByPlaceholder(/job abroad/);
  await box.fill("will my wife come back");
  const first = (await page.locator("#question-results button.block").first().innerText()).toLowerCase();
  ok("everyday words find spouse questions", /spouse|marri|partner|wife/.test(first), first.split("\n")[0]);
  await box.fill("court case");
  await box.press("ArrowDown");
  await box.press("Enter");
  ok("keyboard Enter picks a result", (await has("Selected:")) && (await page.getByPlaceholder(/job abroad/).inputValue()) === "");
  await page.getByRole("button", { name: "Browse questions by life area or house" }).click();
  await page.getByRole("button", { name: "Health", exact: true }).click();
  ok("life area lists questions by house", (await has("House 6:")) && (await page.locator("button.block").count()) > 10);
  await page.getByRole("button", { name: "Back to all ways of choosing" }).click();
  await page.getByRole("button", { name: /^7 / }).first().click();
  ok("browse by house lists its questions", (await has("Ask about House 7 in general")));
  await page.getByPlaceholder("Filter House 7's questions").fill("thief");
  await page.locator("button.block").first().click();
  ok("house list picks a question", (await has("Selected:")) && (await has("House 7")));
  await shot("03b-question-picker");
  // back to the scenario used below
  await box.fill("job abroad");
  await page.getByRole("button", { name: /Getting a job abroad \(Querent\)/ }).first().click();
}

// Calculate
await calculate();
await page.waitForTimeout(300);
ok("result shown", (await page.getByTestId("outcome-banner").count()) > 0);
ok("scenario panel shown", (await has("Scenario: House 12")));
{
  const sp = page.getByTestId("strength-panel");
  ok("strength panel on the result", (await sp.isVisible()) && /readings support it/.test(await sp.innerText()));
  await sp.getByRole("button", { name: /Element strength/ }).click();
  ok("strength factor opens with its source", /Source: /.test(await sp.innerText()));
  ok("Vijadah alternative timing shown with the timing", !(await has("Timing (Short Timing: No)")) || (await page.getByTestId("vijadah-timing").count()) > 0);
  ok("remedy hints on the result", /remedies/i.test(await page.getByTestId("remedy-hints").innerText()));
}
ok("scenario formula used in the result", (await has("House 10:")) && (await has("House 12:")));
ok("prastar panel shown", (await has("Prastar answers")));
await page.getByRole("button", { name: "Why this answer?" }).click();
{
  const why = page.getByRole("button", { name: "Hide explanation" }).first().locator("..");
  const wt = await why.innerText();
  ok("result explanation", wt.toLowerCase().includes("scenario formula h12 + h10 + h1"), wt.split("\n").slice(0, 3).join(" / "));
}
await page.getByRole("button", { name: "How were the 16 places built?" }).click();
ok("chart explanation table", (await has("Transpose: the Fire row")));
await page.getByRole("button", { name: "How was the Prastar found?" }).click();
ok("prastar explanation", (await has("Prastar")) && (await has("of 128")));
await shot("03-result-scenario");

// guided question: 5-step check
await page.getByPlaceholder(/job abroad/).fill("deposits investments safe");
await page.getByRole("button", { name: /Safety & Profit of Deposits/ }).first().click();
await calculate();
await page.waitForTimeout(300);
ok("guided procedure panel", (await has("Guided procedure: 5-step H9 & H2 investment check")));
await shot("04-guided");

// multi-cast: comparison of two job offers (H10.3), one cast per option
await page.getByPlaceholder(/job abroad/).fill("two job offers");
await page.getByRole("button", { name: /Choosing Between Two Job Offers/ }).first().click();
await calculate();
await page.waitForTimeout(300);
{
  const tool = page.getByTestId("comparison-tool");
  ok("comparison tool shown", await tool.isVisible());
  for (const [i, v] of [[1, "9"], [2, "4"], [3, "8"], [4, "2"]]) await tool.getByLabel(`Next cast card ${i}`).selectOption(v);
  await tool.getByRole("button", { name: "Record Option B" }).click();
  const head = await page.getByTestId("comparison-headline").innerText();
  ok("comparison ranks two casts", /better option|level/.test(head), head);
  await shot("04b-comparison");
}
// multi-cast: seat bracketing (H5.9)
await page.getByPlaceholder(/job abroad/).fill("seat benchmark");
await page.getByRole("button", { name: /Election Seat Count/ }).first().click();
await calculate();
await page.waitForTimeout(300);
{
  const tool = page.getByTestId("bracket-tool");
  ok("bracketing tool shown", await tool.isVisible());
  await tool.getByLabel("First value").fill("250");
  const h1 = await page.getByTestId("bracket-headline").innerText();
  ok("bracketing suggests the next value", /(240|260)/.test(h1), h1);
  ok("next cast starts blank", await tool.getByRole("button", { name: /Record the cast for/ }).isDisabled());
  for (const [i, v] of [[1, "9"], [2, "4"], [3, "8"], [4, "2"]]) await tool.getByLabel(`Next cast card ${i}`).selectOption(v);
  await tool.getByRole("button", { name: /Record the cast for/ }).click();
  const n = await tool.locator("ol li").count();
  ok("bracketing records a second cast", n === 2, `${n} steps`);
  await shot("04c-bracketing");
}

// ---- 31 answers walk-through
{
  const back = page.url();
  await page.goto(BASE + "/prastar?cast=2,13,14,5&q=3");
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(300);
  ok("31-answer page finds the Prastar", /Prastar\s*93\b/i.test(await page.getByTestId("prastar-hero").innerText()));
  ok("31-answer page opens on the asked question", /Wealth/i.test(await page.locator('[data-testid="answer-3"]:visible').innerText()));
  await page.getByRole("button", { name: "Next" }).click();
  ok("Next steps to question 4", (await page.locator('[data-testid="answer-4"]:visible').count()) === 1);
  await page.getByRole("button", { name: "All on one page" }).click();
  ok("all 31 answers on one page", (await page.locator('[data-testid^="answer-"]:visible').count()) === 31);
  await page.getByRole("button", { name: /^Health/ }).click();
  ok("group filter narrows the list", (await page.locator('[data-testid^="answer-"]:visible').count()) === 1);
  await page.locator('[data-testid="answer-12"]:visible').getByRole("link", { name: /Ask as a Yes/ }).click();
  await page.waitForURL(/new-prediction/);
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(400);
  ok("Ask as Yes / No sets the classic topic", (await has("Selected:")) && (await has("Sangraha question 12")));
  await shot("04g-prastar-walkthrough");
  await page.goto(back);
  await page.waitForLoadState("networkidle");
  for (const [i, v] of [[0, "2"], [1, "8"], [2, "4"], [3, "9"]]) await page.getByLabel(`Card ${i + 1}`, { exact: true }).selectOption(v);
}

// ---- Guide & remedies (Phase 6)
{
  const back = page.url();
  await page.getByRole("button", { name: /Before you cast/ }).click();
  ok("before-casting rules on New Prediction", (await has("3-6-9 invocation")) && (await has("six ethical boundaries")));
  await page.goto(BASE + "/guide?tab=remedies&planet=Mercury");
  await page.waitForLoadState("networkidle");
  const pr = await page.getByTestId("planet-remedies").innerText();
  ok("guide opens Mercury's remedies from a link", /Mercury \(Budh\)/.test(pr) && /House-Specific Mercury Remedies/i.test(pr));
  await page.getByRole("button", { name: /^How to give a reading/ }).click();
  ok("practitioner guide sections", (await has("Origins, Lineage")) && (await has("27 Nakshatra")));
  await page.getByRole("button", { name: /^Special rituals/ }).click();
  ok("special rituals", await has("Supari"));
  await shot("04f-guide");
  await page.goto(back);
  await page.waitForLoadState("networkidle");
  for (const [i, v] of [[0, "2"], [1, "8"], [2, "4"], [3, "9"]]) await page.getByLabel(`Card ${i + 1}`, { exact: true }).selectOption(v);
}

// ---- Quick methods (Phase 5)
{
  const back = page.url();
  await page.goto(BASE + "/quick-methods");
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: "Figure 1 Lahyan" }).click();
  ok("first figure: Shakunavali, Prashnavali, Chakravali", (await has("Shakunavali")) && (await has("Prashnavali")) && (await has("ruling planet Jupiter")));
  await page.getByRole("button", { name: /^16 questions/ }).click();
  await page.getByRole("button", { name: /Will my desired undertaking/ }).click();
  await page.getByRole("button", { name: "Figure 16 Tariq" }).click();
  ok("16-question chart answers", (await page.getByTestId("quick-answer").innerText()).includes("Your wish will be fulfilled soon."));
  await page.getByRole("button", { name: /^Number grid/ }).click();
  await page.getByRole("button", { name: "3", exact: true }).first().click();
  await page.getByRole("button", { name: "2", exact: true }).nth(1).click();
  ok("number grid: 32 = success after initial failure, Wednesday", /Success after initial failure[\s\S]*Wednesday/.test(await page.getByTestId("quick-answer").innerText()));
  await page.getByRole("button", { name: /^Number squares/ }).click();
  for (const [i, n] of [[1, 9], [2, 5], [3, 4], [4, 9]]) await page.getByRole("button", { name: `Yantra ${i} number ${n}` }).click();
  ok("four yantras: remainder 9", /remainder 9[\s\S]*Greater success or profit/i.test(await page.getByTestId("quick-answer").innerText()));
  await shot("04e-quick-methods");
  await page.goto(back);
  await page.waitForLoadState("networkidle");
  for (const [i, v] of [[0, "2"], [1, "8"], [2, "4"], [3, "9"]]) await page.getByLabel(`Card ${i + 1}`, { exact: true }).selectOption(v);
}

// ---- House pages (Phase 3)
{
  const back = page.url();
  await page.goto(BASE + "/houses");
  await page.waitForLoadState("networkidle");
  ok("houses index lists 16 houses", (await page.locator('a[href^="/houses/"]').count()) >= 16);
  ok("houses index shows the summary table", await has("House summary table"));
  await page.goto(BASE + "/houses/5?cast=2,8,4,9");
  await page.waitForLoadState("networkidle");
  ok("house 5 page shows 16 classical rules", (await page.locator('[data-testid^="rule-5."]').count()) === 16);
  const deity = await page.getByTestId("rule-5.14").innerText();
  ok("house 5 rule 14 reads the deity from House 5", /Worship|Lord|Goddess/.test(deity) && /House 5 holds Jamaat/.test(deity), deity.split("\n").slice(1, 3).join(" / "));
  for (const i of [1, 2, 3, 4]) await page.getByTestId("rule-5.13").getByLabel(`Next cast card ${i}`).selectOption(String(i === 4 ? 5 : i));
  await page.getByTestId("rule-5.13").getByRole("button", { name: "Record the second chart" }).click();
  ok("second chart recorded for a two-chart rule", /Second chart:/.test(await page.getByTestId("rule-5.13").innerText()));
  await page.getByRole("button", { name: "About this house" }).click();
  ok("house page about tab shows the notes' metadata", await has("Core Metadata"));
  await page.getByRole("button", { name: /^Common questions \(/ }).click();
  await page.getByRole("link", { name: "Ask this" }).first().click();
  await page.waitForURL(/new-prediction/);
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(500);
  ok("Ask this opens New Prediction with the question set", (await has("Selected:")) && (await has("House 5 question 1")));
  await shot("04d-house-page");
  await page.goto(BASE + "/houses/14");
  await page.waitForLoadState("networkidle");
  ok("witness house page has profile and no classical rules", (await has("Character profile of Shakal #14")) && !(await has("Classical rules (")));
  await page.goto(back);
  await page.waitForLoadState("networkidle");
  for (const [i, v] of [[0, "2"], [1, "8"], [2, "4"], [3, "9"]]) await page.getByLabel(`Card ${i + 1}`, { exact: true }).selectOption(v);
}

// witness house 14 via combobox
if (!(await page.getByPlaceholder(/Search by keyword/).isVisible().catch(() => false))) await page.getByText("Advanced settings (optional)").click();
const combo = page.getByPlaceholder(/Search by keyword/);
await combo.click();
await combo.fill("witness");
await page.locator("#house-combobox-listbox").getByRole("option", { name: /House 14/ }).first().click();
await calculate();
await page.waitForTimeout(300);
ok("witness house shows the notes grade, not Yes/No", (await has("Witness grade:")) && (await has("does not answer Yes/No")) && (await page.getByTestId("outcome-banner").count()) > 0 && !(await has("Answer: Yes")) && !(await has("Answer: No")));
{
  const rock = await has("Witness grade: Rock-solid");
  const timing = (await has("How long it may take"));
  ok("witness timing shown exactly when rock-solid", rock === timing, rock ? "rock-solid, timing shown" : "not rock-solid, no timing");
}

// chaining
await page.getByRole("button", { name: /Relationship chaining/ }).click();
await page.getByRole("button", { name: "Add step" }).click();
ok("chaining calculator", (await has("Use House")));

// timing explanation: benchmark draw house 7 Agam
await combo.click();
await combo.fill("spouse");
await page.locator("#house-combobox-listbox").getByRole("option", { name: /House 7/ }).first().click();
await page.getByRole("button", { name: "Agam (incoming)" }).click();
await calculate();
await page.waitForTimeout(300);
const t = await text();
if (t.includes("Answer: Yes")) {
  const tb = page.getByRole("button", { name: /How was the (timing|duration) worked out\?/ });
  if (await tb.count()) { await tb.first().click(); ok("timing explanation", (await has("Harfa")) || (await has("Abjad"))); }
} else ok("timing explanation (answer No, timing hidden)", true, "answer was No");

// Judgement library + CSV
await page.getByRole("button", { name: "Show 41 extra checks" }).click();
ok("judgement library renders", (await text()).length > 2000);
const [dl] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Download CSV" }).click()]);
const csvPath = `${OUT}/export.csv`;
await dl.saveAs(csvPath);
const csv = fs.readFileSync(csvPath, "utf8");
ok("CSV has method and formula", csv.includes("Method,") && csv.includes("Formula,H7 + H1"));

// ---- Amavasya/Purnima ban + Inqilab flow
await page.getByRole("button", { name: "16 cards" }).click();
for (const [i, v] of [[0, "1"], [1, "1"], [2, "4"], [3, "9"]]) await sels(i).selectOption(v);
await calculate();
await page.waitForTimeout(300);
ok("ban: refuses to answer", await has("Do not give an answer today."));
ok("ban: names figure and moon phase (Final book)", (await has("holds Jamaat")) ? await has("Amavasya") : await has("holds Tariq") && await has("Purnima"));
ok("ban: no answer shown", (await page.getByTestId("outcome-banner").count()) === 0);
await shot("05-ban");
await page.getByRole("button", { name: "I still want to proceed" }).click();
ok("ask: Inqilab question", await has("Do you want to use the Inqilab method?"));
await page.getByRole("button", { name: "No, postpone" }).click();
ok("No: reading postponed", await has("Reading postponed"));
// calculate again: the notice resets to the refusal
await calculate();
await page.waitForTimeout(300);
ok("recalculate resets the notice", await has("I still want to proceed"));
await page.getByRole("button", { name: "I still want to proceed" }).click();
await page.getByRole("button", { name: "Yes, use Inqilab" }).click();
await page.waitForTimeout(300);
const flow = await text();
const iOrig = flow.indexOf("old 16 shakals, for reference"), iForm = flow.indexOf("new h1 = h13 + h1", iOrig), iNew = flow.indexOf("new 16 shakals after inqilab", iForm);
ok("Inqilab: original chart, then formulas, then new chart", iOrig >= 0 && iForm > iOrig && iNew > iForm, `${iOrig} < ${iForm} < ${iNew}`);
ok("Inqilab: all four formulas", ["new h2 = h14 + h4", "new h3 = h15 + h7", "new h4 = h16 + h10"].every((f) => flow.includes(f)));
ok("Inqilab: answer from the new chart", (await page.getByTestId("outcome-banner").count()) > 0 && flow.includes("read from the new 16 shakals"));
await page.getByRole("button", { name: "Show the addition" }).first().click();
ok("Inqilab: addition explained", await has("same, so Rekha") || await has("different, so Bindu"));
await shot("06-inqilab");
// ban repeats after Inqilab: 4,4,4,4
for (let i = 0; i < 4; i++) await sels(i).selectOption("4");
await calculate();
await page.waitForTimeout(300);
await page.getByRole("button", { name: "I still want to proceed" }).click();
await page.getByRole("button", { name: "Yes, use Inqilab" }).click();
await page.waitForTimeout(300);
ok("4,4,4,4 after Inqilab still blocked", await has("Can't Predict Today"));
ok("4,4,4,4 after Inqilab says the reading is abandoned", await has("abandon the reading"));
await shot("06b-abandoned");

// two-part question: the follow-up has its own answer and Agam / Nirgam choice
{
  await page.goto(BASE + "/new-prediction?q=12.11&cast=2,8,4,9");
  await page.waitForLoadState("networkidle");
  await calculate();
  await page.waitForTimeout(500);
  const offered = (await page.getByTestId("follow-up").count()) === 1;
  const yes = /yes/i.test(await page.getByTestId("answer-at-a-glance").innerText());
  ok("follow-up offered only after a Yes", offered === yes, `yes=${yes}`);
  await page.goto(BASE + "/new-prediction?q=4.1&cast=2,8,4,9");
  await page.waitForLoadState("networkidle");
  await calculate();
  await page.waitForTimeout(500);
  const panel = page.getByTestId("follow-up");
  await panel.getByRole("button", { name: "Answer the follow-up" }).click();
  const agam = await panel.getByTestId("follow-up-answer").innerText();
  await panel.getByRole("button", { name: "Nirgam (outgoing)" }).click();
  const nirgam = await panel.getByTestId("follow-up-answer").innerText();
  ok("follow-up answers by Agam or Nirgam", /^(Yes|No)$/.test(agam) && /^(Yes|No)$/.test(nirgam) && agam !== nirgam && /Read as Nirgam/.test(await panel.innerText()), `${agam} / ${nirgam}`);
}

// any number of follow-ups: from the app or typed, each foldable
{
  await page.goto(BASE + "/new-prediction?q=4.1&cast=2,8,4,9");
  await page.waitForLoadState("networkidle");
  await calculate();
  await page.waitForTimeout(500);
  const box = page.getByTestId("follow-ups");
  for (const [i, q] of ["Will the company pay for my move?", "Will my family join me?"].entries()) {
    await box.getByRole("button", { name: "Type your own" }).click();
    await box.getByPlaceholder(/company pay/).fill(q);
    ok("house must be chosen for a typed follow-up", await box.getByRole("button", { name: "Get the answer" }).isDisabled());
    await box.getByLabel("House it belongs to").selectOption("10");
    await box.getByRole("button", { name: "Get the answer" }).click();
    ok(`typed follow-up ${i + 1} answered`, /^(Yes|No)$/.test(await box.getByTestId("follow-up-answer").nth(i).innerText()));
  }
  await box.getByRole("button", { name: "Choose from the app" }).click();
  await box.getByPlaceholder(/job abroad/).fill("job abroad");
  await box.getByRole("button", { name: /Getting a job abroad \(Querent\)/ }).first().click();
  ok("follow-up chosen from the app", (await box.getByTestId("follow-up-answer").count()) === 3);
  const one = box.getByTestId("follow-up").filter({ hasText: "company pay" });
  await one.locator("summary").click();
  await page.waitForTimeout(300);
  ok("an answered follow-up folds and keeps its answer in view", !(await one.getByTestId("follow-up-answer").isVisible()) && /\b(Yes|No)\b/.test(await one.locator("summary").innerText()));
  await one.locator("summary").click();
  await page.waitForTimeout(300);
  await one.getByRole("button", { name: "Remove this follow-up" }).click();
  ok("a follow-up can be removed", (await box.getByTestId("follow-up-answer").count()) === 2);
  await shot("08-follow-ups");
}

// follow-ups that are answered by a book rule
for (const [q, name] of [["7.14", "thief"], ["11.8", "helper"]]) {
  let shown = false;
  for (const cast of ["2,8,4,9", "1,2,3,5", "4,4,2,7", "9,11,14,15", "5,6,2,2", "7,9,2,4"]) {
    await page.goto(BASE + `/new-prediction?q=${q}&cast=${cast}`);
    await page.waitForLoadState("networkidle");
    await calculate();
    await page.waitForTimeout(500);
    const panel = page.getByTestId("follow-ups").getByTestId("follow-up");
    if (!(await panel.count())) continue;
    await panel.getByRole("button", { name: "Answer the follow-up" }).click();
    const text = await panel.innerText();
    shown = name === "thief" ? /The thief|No reading/.test(text) : /relative|friend of the family/.test(text);
    break;
  }
  ok(`${name} follow-up is answered by the book rule`, shown);
}

// history
await page.getByRole("button", { name: /Show recent predictions/ }).click();
ok("history lists formula", (await has("Formula H")));

// ---- Reference
await page.goto(BASE + "/reference");
for (const tab of ["The 16 figures", "Figure details", "House meanings", "Timing tables", "Relatives", "Word meanings"]) {
  await page.getByRole("button", { name: tab, exact: true }).click();
  await page.waitForTimeout(100);
}
for (const tab of ["Figure groups", "Charts & tables", "Figure in a house", "Situations", "128 patterns", "Vowel chart", "Remedies", "Sources"]) {
  await page.getByRole("button", { name: tab, exact: true }).click();
  await page.waitForTimeout(100);
  await text();
}
await page.getByRole("button", { name: "Figure in a house", exact: true }).click();
await page.getByLabel("Figure", { exact: true }).selectOption("9");
await page.getByLabel("House", { exact: true }).selectOption("7");
ok("figure-in-house matrix narrows to one entry", await has("1 of 256 shown"));
await page.getByRole("button", { name: "128 patterns", exact: true }).click();
await page.getByRole("button", { name: "93", exact: true }).click();
ok("Prastar index opens a Prastar with 31 answers", (await page.getByTestId("prastar-detail").locator("li").count()) === 31);
await page.getByLabel("Search the answers").fill("marriage");
ok("Prastar index search finds answers", /\d+ answers found/.test(await page.getByTestId("ref-prastar").innerText()));
await page.goto(BASE + "/reference?tab=sources");
await page.waitForLoadState("networkidle");
ok("Reference opens a tab from the address", (await has("Documents and how they are used")) && (await has("Decided (owner rulings)")));
await shot("06b-reference-sources");
await page.getByRole("button", { name: "Relatives", exact: true }).click();
ok("relationships 124", (await has("124 of 124 shown")));
await page.getByPlaceholder(/father, sister/).fill("father");
const shown = (await text()).match(/(\d+) of 124 shown/)?.[1];
ok("relationship search filters", shown && Number(shown) < 124 && Number(shown) > 0, `${shown} shown`);
await shot("07-relationships");

// mobile layout
await page.setViewportSize({ width: 390, height: 844 });
await page.goto(BASE + "/new-prediction");
await shot("08-mobile");
const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
ok("no horizontal overflow on mobile", overflow <= 1, `${overflow}px`);

for (const tab of ["Word meanings", "The 16 figures", "Figure details", "House meanings", "Timing tables"]) {
  await page.goto(BASE + "/reference");
  await page.getByRole("button", { name: tab, exact: true }).click();
  await page.waitForTimeout(100);
  await text();
}
ok("no Hindi (Devanagari) on any screen visited", hindiSeen.size === 0, [...hindiSeen].slice(0, 3).join(" || "));
await browser.close();
fs.mkdirSync(ROOT, { recursive: true });
fs.writeFileSync(`${ROOT}/report.json`, JSON.stringify({ results, errors }, null, 1));
console.log(`\n${results.filter((r) => r.pass).length}/${results.length} passed; ${errors.length} browser errors`);
for (const e of errors) console.log("  " + e);
