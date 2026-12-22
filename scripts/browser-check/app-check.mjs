// Launch the installed /Applications/Ramal.app and check the new features render and calculate inside Electron.
import { createRequire } from "node:module";
const require = createRequire(new URL("../../package.json", import.meta.url));
const { _electron } = require("playwright");

const app = await _electron.launch({ executablePath: "/Applications/Ramal.app/Contents/MacOS/Ramal" });
const win = await app.firstWindow();
const errors = [];
win.on("pageerror", (e) => errors.push(e.message));
win.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
await win.waitForLoadState("domcontentloaded");
const lower = async () => (await win.locator("body").innerText()).toLowerCase();
const res = [];
const ok = (n, c, d = "") => { res.push(c); console.log(`${c ? "PASS" : "FAIL"}  ${n}${d ? "  -- " + d : ""}`); };

ok("app window opens", true, win.url());
await win.getByRole("link", { name: "Ask a Question" }).first().click();
await win.waitForTimeout(800);
const skip = win.getByRole("button", { name: "Skip" }); // first-launch welcome tour
if (await skip.count()) await skip.first().click();
// The installed app keeps the user's Guided-mode choice; show all steps for the check and put the choice back afterwards.
const guidedToggle = win.getByRole("button", { name: /^Guided mode: on/ });
let wasGuided = false;
const showAllSteps = async () => { // the stored choice loads after first paint, so check again whenever the question box is missing
  await win.waitForTimeout(300);
  if ((await guidedToggle.count()) > 0) { wasGuided = true; await guidedToggle.click(); await win.waitForTimeout(300); }
};
await showAllSteps();
ok("casting method step present", (await lower()).includes("1. casting method"));
await win.getByRole("button", { name: "Dice marks" }).click();
ok("dice grid present", (await lower()).includes("one throw gives all four shakals"));
await win.getByRole("button", { name: "16 cards" }).click();
const sels = (i) => win.getByLabel(`Card ${i + 1}`, { exact: true });
for (const [i, v] of [[0, "2"], [1, "8"], [2, "4"], [3, "9"]]) await sels(i).selectOption(v);
await showAllSteps();
await win.getByPlaceholder(/job abroad/).fill("job abroad");
await win.getByRole("button", { name: /Getting a job abroad \(Querent\)/ }).first().click();
await win.getByRole("button", { name: "Calculate", exact: true }).click();
await win.waitForTimeout(500);
const t = await lower();
ok("result calculates", (await win.locator('[data-testid="outcome-banner"]').count()) > 0);
ok("scenario formula applied", t.includes("house 10:") && t.includes("house 12:"));
ok("prastar panel", t.includes("prastar answers"));
// Amavasya/Purnima ban and Inqilab inside the app
for (const [i, v] of [[0, "1"], [1, "1"], [2, "4"], [3, "9"]]) await sels(i).selectOption(v);
await win.getByRole("button", { name: "Calculate", exact: true }).click();
await win.waitForTimeout(400);
ok("ban refuses and names Purnima", (await lower()).includes("do not give an answer today") && (await lower()).includes("purnima"));
await win.getByRole("button", { name: "I still want to proceed" }).click();
await win.getByRole("button", { name: "Yes, use Inqilab" }).click();
await win.waitForTimeout(400);
const q = await lower();
ok("Inqilab shows original, formulas, new chart, answer",
  q.indexOf("old 16 shakals, for reference") >= 0 && q.indexOf("new h1 = h13 + h1") > q.indexOf("old 16 shakals, for reference") &&
  q.indexOf("new 16 shakals after inqilab") > q.indexOf("new h4 = h16 + h10") && (await win.locator('[data-testid="outcome-banner"]').count()) > 0);
await win.goto(new URL("/reference/", win.url()).href);
await win.waitForTimeout(500);
await win.getByRole("button", { name: "Relatives", exact: true }).click();
ok("relationships tab", (await lower()).includes("124 of 124 shown"));
await win.getByRole("link", { name: "Life Areas" }).first().click();
await win.waitForTimeout(500);
await win.locator('a[href^="/houses/5"]').first().click();
await win.waitForTimeout(700);
ok("house 5 page with its classical rules", (await win.locator('[data-testid^="rule-5."]').count()) === 16);
if (process.env.SHOT_DIR) await win.screenshot({ path: `${process.env.SHOT_DIR}/ramal-e2e-app.png` });
if (wasGuided) { await win.goto(new URL("/new-prediction/", win.url()).href); await win.getByRole("button", { name: /^Guided mode: one step/ }).click(); }
await app.close();
console.log(`${res.filter(Boolean).length}/${res.length} passed; ${errors.length} errors`);
errors.forEach((e) => console.log("  " + e));
