import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Rules & Regulation - DISHARI Trust",
  description: "Rules and regulations of DISHARI Trust",
};

const rules: string[] = [
  "All members are expected to follow the residential schedule and daily routines set by the institution.",
  "Respect, dignity and courteous behavior must be maintained toward residents, staff and visitors at all times.",
  "Medical check-ups and therapy sessions must be attended as scheduled unless a valid reason is provided.",
  "Personal belongings should be used responsibly and kept in designated areas.",
  "Visitors are allowed only during approved visiting hours and must register at reception.",
  "Any form of misconduct, harassment or unsafe behavior will be addressed according to institutional policy.",
  "Participation in vocational and recreational activities is encouraged for personal development.",
  "The institution reserves the right to update these rules as needed for the safety and well-being of all members.",
];

export default function RulesRegulationPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen flex-1 bg-ivory text-ink">
        <section className="relative overflow-hidden">
          {/* soft background glows */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sprout/20 blur-3xl" />
          <div className="pointer-events-none absolute -left-24 top-1/2 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-5 pb-24 pt-20">
            {/* Page heading */}
            <h1 className="font-serif text-4xl text-forest sm:text-5xl font-medium mt-10">
              Rules &amp; Regulations
            </h1>

            {/* Rules grid */}
            <ol className="mt-10 grid gap-5 md:grid-cols-2">
              {rules.map((rule, index) => (
                <li
                  key={index}
                  className="group relative flex gap-4 overflow-hidden rounded-2xl bg-white p-5 shadow-sm ring-1 ring-dish/10 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:ring-gold/50"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-dish to-leaf text-sm font-medium text-champ transition group-hover:from-gold group-hover:to-golddeep group-hover:text-forest">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="pt-1 text-[15px] leading-relaxed text-ink/80">
                    {rule}
                  </p>
                  <span className="absolute bottom-0 left-5 h-0.5 w-0 bg-gold transition-all duration-300 group-hover:w-20" />
                </li>
              ))}
            </ol>


          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}