type Member = {
  img: string;
  name: string;
  rank: string;
  role: string;
  text: string;
};

const MEMBERS: Member[] = [
  {
    img: "https://www.proyash.edu.bd/storage/img/homeSections/administrative/muqBuGphqYXrlYkwRNuqpjiWcBSvdgBqbogvG0OH.jpg",
    name: "Brig Gen Syed Fazle Gaus, ndc, afwc, psc",
    rank: "Chairman",
    role: "Chairman, DISHARI Trust",
    text: "Leads the Trust with a lifetime of service to the Bangladesh Army family, guiding its mission of care and dignity.",
  },
  {
    img: "https://www.proyash.edu.bd/storage/img/homeSections/administrative/S0g4ja2zZSDPDTaXQZjv1ZCQV1WzGDbEj1ABbUAL.jpg",
    name: "Lt Col Farhana Afrin, psc, ASC",
    rank: "Managing Trustee",
    role: "Managing Trustee",
    text: "Oversees daily operations, ensuring residential members receive compassionate, quality support every day.",
  },
  {
    img: "https://www.proyash.edu.bd/storage/img/homeSections/administrative/3o6aLXWGiBfQX00QKamnoA8oqvR26QPq2oUDSFj1.jpg",
    name: "Col Md Altaf Ali, PSC",
    rank: "Secretary",
    role: "Secretary, Trustee Board",
    text: "Coordinates governance, administration and community outreach for the Trust and its members.",
  },
];

export default function AdministrativeBody() {
  return (
    <section className="bg-forest py-20 text-mist">
      <div className="mx-auto max-w-6xl px-5">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-champ">
            Leadership
          </p>
          <h2 className="mt-3 font-serif text-4xl font-medium text-ivory sm:text-5xl">
            Administrative Body
          </h2>
        </div>

        <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {MEMBERS.map((m) => (
            <article key={m.name} className="group relative flex flex-col">
              {/* Photo */}
              <div className="relative h-[26rem] overflow-hidden rounded-3xl ring-1 ring-champ/20">
                <img
                  src={m.img}
                  alt={m.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-forest/90 via-forest/40 to-transparent" />
              </div>

              {/* Floating info panel */}
              <div className="relative z-10 -mt-20 mx-4 flex flex-1 flex-col items-center rounded-2xl bg-ivory px-5 pb-6 pt-8 text-center shadow-[0_18px_40px_-12px_rgba(0,0,0,0.55)] ring-1 ring-gold/30 transition-transform duration-300 group-hover:-translate-y-1.5">
                {/* Rank badge */}
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-golddeep via-gold to-golddeep px-4 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-forest shadow-md ring-2 ring-ivory">
                  {m.rank}
                </span>

                <h3 className="flex min-h-[3.5rem] items-center text-lg font-medium leading-snug text-dish">
                  {m.name}
                </h3>

                {/* Divider */}
                <div className="my-3 flex w-full items-center gap-3" aria-hidden="true">
                  <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/60" />
                  <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
                  <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/60" />
                </div>

                <p className="text-sm font-medium text-golddeep">{m.role}</p>
                <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-dim">
                  {m.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}