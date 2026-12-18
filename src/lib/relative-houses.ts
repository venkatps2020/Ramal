// Base relatives for the chaining calculator: notes section 3.3 rows that are a single anchor house
// ("Start at Father = House 4") rather than an already-chained derivation.
import { NOTES_RELATIONSHIPS } from "@/lib/data/notes-relationships";

export interface BaseRelative {
  relation: string;
  house: number;
}

export const BASE_RELATIVES: BaseRelative[] = NOTES_RELATIONSHIPS.filter(
  (r) => !/\+\s*\d+\s*houses/i.test(r.steps) && /^Start at /.test(r.steps)
).map((r) => ({ relation: r.relation, house: r.targetHouse }));
