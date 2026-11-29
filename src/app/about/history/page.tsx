import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Our History - DISHARI Trust",
  description: "The journey of DISHARI Trust: care, dignity and dedication.",
};

const story = [
  "DISHARI Trust began with a simple question asked by families of the Bangladesh Army: where can our special adult children live with dignity once we are no longer able to care for them every day?",
  "Moved by that need, officers, spouses and well-wishers came together to imagine a safe, loving home. They shared their time, their resources and their hope, and the idea slowly became a promise.",
  "It is a matter of pride that so many people gave generously and willingly. Their trust gave the founding team the strength to move from a dream to a real, caring community.",
  "Today the Trust stands as a home built on respect, routine and compassion, committed to the well-being of every member.",
];

const timeline = [
  { year: "2018", title: "A Seed of an Idea", text: "Army families came together with one shared hope: a place where special adults could live with dignity and belonging." },
  { year: "2019", title: "Trust Established", text: "DISHARI Trust was formally founded, with a board of trustees committed to care, transparency and compassion." },
  { year: "2020", title: "Doors Open", text: "The first residential members were welcomed into a warm, supervised home built around routine and respect." },
  { year: "2021", title: "Care & Therapy Wing", text: "Dedicated spaces for therapy, health check-ups and daily support were introduced under trained caregivers." },
  { year: "2022", title: "Skills & Creativity", text: "Vocational and recreational programs began, helping members build confidence through work, art and play." },
  { year: "2023", title: "Reaching Out", text: "Outreach with families and volunteers grew, widening the circle of support around every member." },
  { year: "2024", title: "Growing Together", text: "Facilities were expanded with safer, more accessible living and activity spaces." },
  { year: "2025", title: "Looking Ahead", text: "The Trust continues to grow, guided by one promise: dignity, care and a future for every member." },
];

const achievements = [
  {
    title: "Care & Well-being",
    text: "Consistent, compassionate daily support with regular health check-ups and therapy for every member.",
    icon: <path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0112 6a5.5 5.5 0 019.5 6c-2.5 4.5-9.5 9-9.5 9z" />,
  },
  {
    title: "Skills & Creativity",
    text: "Vocational training, art and recreational activities that help members grow in confidence and independence.",
    icon: <path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7L12 3z" />,
  },
  {
    title: "Community Support",
    text: "Strong partnerships with families, volunteers and well-wishers who stand beside the Trust.",
    icon: (
      <>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" />
        <circle cx="17.5" cy="9" r="2.5" />
        <path d="M17 14c2.8 0 4.5 1.8 4.5 4.5" />
      </>
    ),
  },
];

const voices = [
  { text: "The Trust gave our son a safe, joyful home. We sleep peacefully knowing he is loved and cared for.", by: "Family Member" },
  { text: "Spending time with the members taught me more about kindness than anything else could.", by: "Volunteer" },
  { text: "A true example of what a community can do when it chooses compassion.", by: "Well-wisher" },
];

export default function HistoryPage() {
  return (
    <>
      <Header />
     <main className="flex-1 bg-ivory text-ink">
        {/* ───────── Hero + Founding ───────── */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sprout/20 blur-3xl" />
          <svg
            className="pointer-events-none absolute right-0 top-10 hidden h-48 w-[28rem] text-gold/30 md:block"
            viewBox="0 0 400 180" fill="none" stroke="currentColor" strokeWidth="2"
            strokeDasharray="6 8" strokeLinecap="round" aria-hidden="true"
          >
            <path d="M0 160C80 160 90 60 170 70s90 80 160 20 70-60 70-60" />
            <circle cx="170" cy="70" r="5" fill="currentColor" />
            <circle cx="330" cy="90" r="5" fill="currentColor" />
          </svg>

          <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-20">
            <h1 className="mt-10 font-serif text-4xl font-medium text-forest sm:text-5xl">Our History</h1>

            <div className="mt-10 rounded-2xl bg-white p-7 shadow-sm ring-1 ring-dish/10 sm:p-10">
              <div className="flex items-center gap-3">
                <h2 className="font-serif text-2xl font-bold text-forest">Founding &amp; Background</h2>
              </div>

              <div className="mt-6 space-y-5 leading-relaxed text-dim">
                {story.map((p, i) => (
                  <p
                    key={i}
                    className={
                      i === 0
                        ? "first-letter:float-left first-letter:mr-3 first-letter:text-6xl first-letter:font-bold first-letter:leading-[0.85] first-letter:text-golddeep"
                        : "border-t border-dish/10 pt-5"
                    }
                  >
                    {p}
                  </p>
                ))}
              </div>

              <figure className="relative mt-10 overflow-hidden rounded-2xl bg-gradient-to-br from-forest via-dish to-forest px-8 py-10 text-center ring-1 ring-gold/30">
                <span className="absolute left-6 top-0 font-serif text-[7rem] leading-none text-gold/30">&ldquo;</span>
                <blockquote className="relative mx-auto max-w-2xl font-serif text-xl font-medium leading-relaxed text-champ sm:text-2xl">
                  Every member deserves a home where they are seen, valued and never alone.
                </blockquote>
                <div className="mx-auto mt-5 h-0.5 w-12 rounded-full bg-gold" />
              </figure>
            </div>
          </div>
        </section>

        {/* ───────── Timeline ───────── */}
        <section className="mx-auto max-w-5xl px-5 py-14">
          <h2 className="font-serif text-2xl font-bold text-forest sm:text-3xl">Milestones &amp; Timeline</h2>

          <ol className="relative mt-10 space-y-8">
            <span className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-gold via-leaf to-transparent md:left-1/2" />
            {timeline.map((t, i) => {
              const left = i % 2 === 0;
              return (
                <li
                  key={t.year}
                  className={`relative pl-12 md:w-1/2 md:pl-0 ${left ? "md:pr-12" : "md:ml-auto md:pl-12"}`}
                >
                  <span
                    className={`absolute left-4 top-7 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full bg-ivory ring-2 ring-gold ${
                      left ? "md:left-auto md:right-0 md:translate-x-1/2" : "md:left-0"
                    }`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-dish" />
                  </span>

                  <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-dish/10 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:ring-gold/50">
                    <span className="inline-block rounded-full bg-gradient-to-r from-dish to-leaf px-3 py-0.5 text-xs font-bold tracking-wider text-champ">
                      {t.year}
                    </span>
                    <h3 className="mt-3 text-lg font-bold text-forest">{t.title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-dim">{t.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {/* ───────── Achievements ───────── */}
        <section className="mx-auto max-w-7xl px-5 pb-16">
          <h2 className="font-serif text-2xl font-bold text-forest sm:text-3xl">Achievements</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {achievements.map((a) => (
              <div
                key={a.title}
                className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-dish/10 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mist text-dish transition group-hover:bg-dish group-hover:text-champ">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {a.icon}
                  </svg>
                </span>
                <h3 className="mt-4 text-lg font-bold text-forest">{a.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-dim">{a.text}</p>
              </div>
            ))}
          </div>
        </section>


      </main>
      <Footer />
    </>
  );
}
