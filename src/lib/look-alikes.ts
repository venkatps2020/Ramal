// The two houses closest to each of Houses 1-12, chosen by hand from the "Don't mix up" groups and the cheat sheet's
// "Don't mix up" lines. Every pair shares at least one group. Houses 13-16 have none.
const LOOK_ALIKES: Record<number, number[]> = {
  1: [6, 9], // health and disease; lucky and auspicious days
  2: [11, 12], // money held, new gains, spending
  3: [9, 11], // dreams and schooling; younger and elder siblings
  4: [3, 10], // changing house and short trips; mother and father
  5: [7, 9], // love and marriage; where education is read
  6: [7, 12], // court case and who wins; disease and hospital
  7: [5, 6], // secret and known affairs; court case
  8: [2, 12], // whose money and debt; hidden enemies
  9: [5, 12], // where education is read; journeys inside and abroad
  10: [2, 4], // line of business; mother and father
  11: [2, 3], // gains and money held; elder and younger siblings
  12: [6, 9], // disease and hospital; foreign and inland journeys
};

export function lookAlikes(house: number): number[] {
  return LOOK_ALIKES[house] ?? [];
}
