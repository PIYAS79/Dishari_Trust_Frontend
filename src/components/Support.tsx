import Link from "next/link";
export default function Support() {
  return (
    <section id="support" className="relative overflow-hidden py-16 text-forest">
      <div className="absolute inset-0 bg-champ" />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: "url('/assets/grid_bg.png')",
          backgroundRepeat: "repeat",
          backgroundSize: "auto",
          backgroundBlendMode: "multiply",
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-5">
        <div>
          <h2 className="max-w-xl font-serif text-3xl sm:text-5xl font-medium">Help build a future beyond childhood</h2>
          <p className="mt-2 max-w-lg">Fundraising is an ongoing activity of the Trust. Get in touch to talk about how to contribute.</p>
        </div>
        <Link href="#contact" className="rounded bg-forest px-7 py-3 font-medium text-champ hover:bg-dish">
          Support DISHARI
        </Link>
      </div>
    </section>
  );
}
