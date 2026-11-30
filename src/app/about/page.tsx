import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

import {
  Eye,
  Target,
  Heart,
  ShieldCheck,
  Users,
  Sparkles,
  Home,
  Stethoscope,
  Activity,
  Briefcase,
  Utensils,
  Smile,
  Clock,
  HeartHandshake,
} from "lucide-react";
import VisionAndMission from "@/components/about/VisionAndMission";

export const metadata = {
  title: "About - DISHARI Trust",
  description: "About DISHARI Trust",
};

const services = [
  { icon: Home, title: "Residential Care & Accommodation", desc: "A permanent, supportive home with comfortable living spaces." },
  { icon: Stethoscope, title: "Medical & Clinical Support", desc: "Health monitoring, consultation and clinical care." },
  { icon: Activity, title: "Therapeutic & Rehabilitation Services", desc: "Individualized therapy for functional development." },
  { icon: Briefcase, title: "Vocational Training & Skill Development", desc: "Practical skills for creativity and independence." },
  { icon: Utensils, title: "Daily Living & Independent Life Skills", desc: "Support for everyday routines and self-reliance." },
  { icon: Smile, title: "Recreational & Social Activities", desc: "Engagement, joy and community participation." },
  { icon: Clock, title: "Day Care & Community Support", desc: "Structured daytime care for eligible members." },
  { icon: HeartHandshake, title: "Counseling & Emotional Well-being", desc: "Compassionate guidance and emotional care for confidence and stability." },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-ivory text-ink">
        {/* Hero */}
        <section className="relative h-[62vh] min-h-[420px] overflow-hidden">
          <Image
            src="/assets/Banner_Wide.jpeg"
            alt="DISHARI Trust community"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest/85 via-forest/60 to-transparent" />
          <div className="relative mx-auto flex h-full max-w-7xl items-center px-5">
            <div className="max-w-2xl text-ivory">
              <p className="text-sm uppercase tracking-widest text-white">About DISHARI Trust</p>
              <h1 className="mt-4 font-serif text-4xl sm:text-5xl font-medium text-champ">A Place Where Every Life Matters</h1>
            </div>
          </div>
        </section>

        {/* Vision, Mission, Philosophy */}
        <VisionAndMission />

        {/* Services & Support Framework */}
        <section className="bg-ivory py-24">
          <div className="mx-auto max-w-7xl px-5">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-medium uppercase tracking-widest text-dish">Our Support System</p>
              <h2 className="mt-3 font-serif text-3xl text-forest sm:text-4xl">Services & Support Framework</h2>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((s) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.title}
                    className="rounded-2xl border border-forest/10 bg-white p-5 transition-shadow duration-200 hover:shadow-md"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-mist text-dish">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-serif text-lg text-forest">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-dim text-justify">{s.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Commitment */}
        <section className="relative overflow-hidden py-24">
          <Image
            src="/assets/about/commitment.jpg"
            alt="Care and companionship"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-forest/80" />
          <div className="relative mx-auto max-w-4xl px-5 text-center text-ivory">
            <p className="text-sm uppercase tracking-widest text-champ">Our Commitment</p>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Every individual deserves a future filled with dignity, opportunity and belonging.
            </h2>
            <p className="mt-6 text-mist/90">
              Long-term care and support beyond childhood, so every special adult can live meaningfully.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}