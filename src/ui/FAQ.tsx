import { Plus } from "lucide-react";
const questions = [
  [
    "Where do I pick up and return the car?",
    "All trips start and end at Terminal 1 of Madrid Barajas Airport. The demo uses a pick-up and return window of 10:00–22:00.",
  ],
  [
    "How is the price calculated?",
    "The daily rate is multiplied by the number of days between pick-up and return. For example, Monday to Thursday counts as three days.",
  ],
  [
    "Does this create a real booking?",
    "This is a portfolio demo. Use sample contact details. No payment is taken and no email is sent. My bookings shows your simulated trips in this browser tab until you close it.",
  ],
];
export default function FAQ() {
  return (
    <section id="faq" className="mt-20 scroll-mt-8">
      <h2 className="title mb-7">Frequently asked questions</h2>
      {questions.map(([q, a]) => (
        <details className="group border-b border-slate-300" key={q}>
          <summary className="flex items-center justify-between gap-5 py-5 font-semibold">
            {q}
            <Plus className="shrink-0 group-open:rotate-45" size={19} />
          </summary>
          <p className="max-w-2xl pb-6 leading-relaxed text-slate-600">{a}</p>
        </details>
      ))}
    </section>
  );
}
