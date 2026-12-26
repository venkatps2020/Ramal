import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import FollowUpPanel from "@/components/FollowUpPanel";
import { FOLLOW_UPS } from "@/lib/data/follow-ups";
import { runPrediction } from "@/lib/engines/predict";

const base = runPrediction({ draw: { figureIds: [2, 8, 4, 9] }, questionHouse: 12, questionType: "AGAM", shortTiming: false, method: "AUTO" });
const shown = (key: string, status: "YES" | "NO") => renderToStaticMarkup(<FollowUpPanel followUp={FOLLOW_UPS[key]} first={{ ...base, status }} />).includes(FOLLOW_UPS[key].follow.slice(0, 20));

describe("when a follow-up is offered", () => {
  it("after Yes; after No only for the job-at-risk one; always for those not depending on it", () => {
    expect([shown("12.11", "YES"), shown("12.11", "NO")]).toEqual([true, false]);
    expect([shown("10.21", "YES"), shown("10.21", "NO")]).toEqual([false, true]);
    expect([shown("4.1", "YES"), shown("4.1", "NO")]).toEqual([true, true]);
  });
});
