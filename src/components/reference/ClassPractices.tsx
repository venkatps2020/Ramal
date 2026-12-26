import { CLASS_LABEL, CLASS_RULES } from "@/lib/data/class-notes";
import { FIGURES } from "@/lib/data/figures";

const PRACTICES: Array<{ title: string; intro: string; steps: string[] }> = [
  {
    title: "Pendulum: checking a Yes or No",
    intro: "Used as a second check after a reading, for example to ask whether an answer is right or whether a suggested name will suit.",
    steps: [
      "Give your pendulum a name you like, and use that name when you talk to it.",
      "Hold it, chant your mantra, and let it become still.",
      "Ask: \"How will you show Yes today?\" Note how it moves, then ask it to stop.",
      "Ask: \"How will you show No today?\" Note that movement too. Check both every time, as they can change.",
      "Test it with questions about yourself that you already know the answer to, such as the colour of your shirt.",
      "Then ask your question. Only Yes or No questions can be answered. A faster swing is taken as a firmer answer.",
    ],
  },
  {
    title: "64 cards: the question in mind and its solution",
    intro: "Needs the 64-card set from class. The words written on the cards are not in this app.",
    steps: [
      "Keep all the cards face down and shuffle them. Do not sort or arrange them.",
      "Chant your mantra: for example \"Om Gam Ganapataye Namah\", then \"Om Hreem Saam Sadashivaya Namah\", or the one for your own planet.",
      "With the question in mind, take out two cards and set them aside without looking.",
      "Open them: one is taken as the problem and the other as the solution. If no solution appears, draw a third card.",
      "With a client: set the two cards aside when they arrive and open them only after the consultation is over.",
    ],
  },
];

const BUSINESS = CLASS_RULES.find((r) => r.key === "class.2A")!.parts![0].table!;

export default function ClassPractices() {
  return (
    <div className="space-y-4" data-testid="ref-class-practices">
      <p className="text-xs font-semibold uppercase tracking-wide text-violet-800 dark:text-violet-200">{CLASS_LABEL}</p>
      <section className="rounded-xl bg-white p-4 ring-1 ring-black/10 dark:bg-white/[0.03] dark:ring-white/10">
        <h3 className="section-title text-lg">Business or field that brings profit</h3>
        <p className="mt-1 text-sm text-black/70 dark:text-white/70">Find the figure in House 2 of the chart, then read its suitable areas of work.</p>
        <ul className="mt-2 divide-y divide-black/10 text-sm dark:divide-white/10">
          {FIGURES.map((f) => (
            <li key={f.id} className="py-2">
              <p className="font-semibold">{f.id}. {f.sourceName}</p>
              <p className="text-black/75 dark:text-white/75">{BUSINESS[f.id]}</p>
            </li>
          ))}
        </ul>
      </section>
      {PRACTICES.map((p) => (
        <section key={p.title} className="rounded-xl bg-white p-4 ring-1 ring-black/10 dark:bg-white/[0.03] dark:ring-white/10">
          <h3 className="section-title text-lg">{p.title}</h3>
          <p className="mt-1 text-sm text-black/70 dark:text-white/70">{p.intro}</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm">
            {p.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
