import Link from "next/link";
type Service = {
  key: string;
  title: string;
  description: string;
  image: string;
  alt: string;
};

const SERVICES: Service[] = [
  {
    key: "residential",
    title: "Residential Care & Accommodation",
    description:
      "Providing a safe and supportive residential environment with comfortable accommodation, personal care, daily living assistance, catering, housekeeping, and long-term supervision.",
    image: "/assets/services/Residential%20Care%20%26%20Accommodation.jpeg",
    alt: "Residential accommodation and daily care at DISHARI Trust",
  },
  {
    key: "clinical",
    title: "Advanced Clinical & Medical Care",
    description:
      "Developing specialized medical and clinical facilities tailored to individual healthcare needs, including medical consultation, first aid, health monitoring, and appropriate clinical support.",
    image: "/assets/services/Advanced%20Clinical%20%26%20Medical%20Care.jpeg",
    alt: "Medical consultation and clinical care at DISHARI Trust",
  },
  {
    key: "therapy",
    title: "Specialized Therapeutic & Rehabilitation Services",
    description:
      "Providing individualized therapeutic support and rehabilitation activities to encourage functional development, confidence, participation, and greater independence in everyday life.",
    image: "/assets/services/Specialized%20Therapeutic%20%26%20Rehabilitation%20Services.jpeg",
    alt: "Therapeutic and rehabilitation support at DISHARI Trust",
  },
  {
    key: "vocational",
    title: "Vocational Training & Skill Development",
    description:
      "Creating opportunities to develop practical skills through cooking, bakery, basic digital learning, arts and crafts, and gardening, encouraging creativity and greater independence.",
    image: "/assets/services/Vocational%20Training%20%26%20Skill%20Development.jpeg",
    alt: "Vocational training and skill development at DISHARI Trust",
  },
  {
    key: "daycare",
    title: "Day-Care & Non-Residential Support",
    description:
      "Extending day-care, medical consultation, and therapeutic support to eligible non-residential members of Bangladesh Army families through structured daytime activities and rehabilitation opportunities.",
    image: "/assets/services/Day-Care%20%26%20Non-Residential%20Support.jpeg",
    alt: "Day-care and non-residential support at DISHARI Trust",
  },
];

export default function Services() {
  return (
    <section className="bg-ivory py-20">
      <div className="mx-auto max-w-7xl px-5">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-serif text-3xl text-forest sm:text-5xl font-medium">Our Services</h2>
          <Link
            href="/services"
            className="inline-flex items-center gap-1 text-sm font-medium text-dish hover:underline"
          >
            View All
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.slice(0, 4).map((service) => (
            <article
              key={service.key}
              className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-serif text-lg text-forest font-medium">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-dim text-justify">{service.description}</p>
                <Link
                  href={`/services#${service.key}`}
                  className="mt-auto pt-4 text-sm font-semibold text-dish hover:underline"
                >
                  Read More →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
