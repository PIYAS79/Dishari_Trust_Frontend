"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ComponentType, ReactNode } from "react";
import { Check, Eye, Heart, ListChecks, Target } from "lucide-react";

const MISSION = [
  "To provide comprehensive care, rehabilitation and therapeutic support to every member.",
  "To develop skills and create opportunities for meaningful participation in everyday life.",
  "To ensure dignity, safety and a loving, family-like environment.",
];

const OBJECTIVES = [
  "To ensure dignified, safe and secure residential care for every member.",
  "To provide regular medical care, therapy and rehabilitation by qualified professionals.",
  "To develop practical, vocational and life skills that foster independence.",
  "To involve families, volunteers and well-wishers as partners in each member's journey.",
  "To build an inclusive community where every member feels respected and a sense of belonging.",
];

const WHO_IMAGE = "/assets/identity.jpg"; // real photo from assets

type PanelProps = {
  innerRef: (el: HTMLDivElement | null) => void;
  right?: boolean;
  icon: ComponentType<{ className?: string }>;
  title: string;
  className?: string;
  children: ReactNode;
};

function Panel({ innerRef, right, icon: Icon, title, className = "", children }: PanelProps) {
  return (
    <div
      ref={innerRef}
      className={`relative z-10 ml-10 rounded-3xl bg-white p-7 shadow-sm ring-1 ring-dish/10 transition hover:shadow-lg hover:ring-gold/40 sm:p-8 lg:w-[46%] ${right ? "lg:ml-auto" : "lg:ml-0"
        } ${className}`}
    >
      <h3 className="flex items-center gap-3 text-2xl font-bold text-dish">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-dish to-leaf text-champ">
          <Icon className="h-5 w-5" />
        </span>
        {title}
      </h3>
      {children}
    </div>
  );
}

export default function VisionAndMission() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const roadRef = useRef<SVGPathElement>(null);
  const glowRef = useRef<SVGPathElement>(null);
  const rocketRef = useRef<SVGGElement>(null);

  const [d, setD] = useState("");
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [end, setEnd] = useState({ x: 0, y: 0 });
  const [done, setDone] = useState(false);

  const setCard = (i: number) => (el: HTMLDivElement | null) => {
    cardRefs.current[i] = el;
  };

  /* Build the road from the real card positions */
  const build = useCallback(() => {
    const wrap = wrapRef.current;
    if (!wrap || cardRefs.current.some((c) => !c)) return;

    const wr = wrap.getBoundingClientRect();
    const b = cardRefs.current.map((el) => {
      const r = el!.getBoundingClientRect();
      return { l: r.left - wr.left, t: r.top - wr.top, w: r.width, h: r.height };
    });
    const bottom = b[3].t + b[3].h;
    const R = 48;
    let path: string;
    let ex: number;

    if (window.innerWidth >= 1024) {
      const c = b.map((x) => x.l + x.w / 2);
      const m = b.map((x) => x.t + x.h / 2);
      path =
        `M${c[0]} ${m[0]} V${m[1] - R} A${R} ${R} 0 0 0 ${c[0] + R} ${m[1]} H${c[1]} ` +
        `V${m[2] - R} A${R} ${R} 0 0 1 ${c[1] - R} ${m[2]} H${c[2]} ` +
        `V${m[3] - R} A${R} ${R} 0 0 0 ${c[2] + R} ${m[3]} H${c[3]} V${bottom}`;
      ex = c[3];
    } else {
      path = `M18 ${b[0].t + 32} V${bottom}`;
      ex = 18;
    }

    setD(path);
    setEnd({ x: ex, y: bottom });
    setSize({ w: wr.width, h: wr.height });
  }, []);

  /* Move the rocket according to scroll */
  const update = useCallback(() => {
    const road = roadRef.current;
    const wrap = wrapRef.current;
    const rocket = rocketRef.current;
    const glow = glowRef.current;
    if (!road || !wrap || !rocket || !glow) return;

    const len = road.getTotalLength();
    if (!len) return;

    const r = wrap.getBoundingClientRect();
    const y0 = road.getPointAtLength(0).y;
    const y1 = road.getPointAtLength(len).y;
    const prog = Math.min(1, Math.max(0, (window.innerHeight * 0.55 - r.top - y0) / (y1 - y0)));

    const l = prog * len;
    const pt = road.getPointAtLength(l);
    const a = road.getPointAtLength(Math.max(0, l - 1));
    const z = road.getPointAtLength(Math.min(len, l + 1));
    const angle = (Math.atan2(z.y - a.y, z.x - a.x) * 180) / Math.PI;

    rocket.setAttribute("transform", `translate(${pt.x} ${pt.y}) rotate(${angle})`);
    glow.style.strokeDasharray = `${l} ${len + 10}`;
    setDone(prog >= 0.985);
  }, []);

  useEffect(() => {
    build();
    const wrap = wrapRef.current;
    const ro = new ResizeObserver(build);
    if (wrap) ro.observe(wrap);
    window.addEventListener("resize", build);
    document.fonts?.ready.then(build);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", build);
    };
  }, [build]);

  useEffect(() => {
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [update, d]);

  return (
    <section className="relative bg-mist py-20">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="mt-3 font-serif text-4xl font-bold text-forest sm:text-5xl">Mission &amp; Vision</h2>

        <div ref={wrapRef} className="relative mt-8 flex flex-col gap-10 lg:gap-14">
          {/* Road + rocket (sits under the cards) */}
          <svg
            width={size.w}
            height={size.h}
            className="pointer-events-none absolute left-0 top-0 z-0 overflow-visible"
            aria-hidden="true"
          >
            <path d={d} fill="none" stroke="#06361A" strokeWidth={27} strokeLinejoin="round" />
            <path ref={roadRef} d={d} fill="none" stroke="#0B5A2A" strokeWidth={21} />
            <path d={d} fill="none" stroke="#FBF8EF" strokeWidth={2} strokeDasharray="10 12" opacity={0.85} />
            <path ref={glowRef} d={d} fill="none" stroke="#D9A520" strokeWidth={3} strokeDasharray="0 9999" />

            <g ref={rocketRef} style={{ opacity: d ? 1 : 0 }}>
              <g transform="scale(1.25)">
                <g transform="translate(-11 0)">
                  <path d="M0 0 L-9 -3.5 L-6 0 L-9 3.5 Z" fill="#D9A520">
                    <animateTransform attributeName="transform" type="scale" values="1 1;1.5 1;1 1" dur="0.25s" repeatCount="indefinite" />
                  </path>
                </g>
                <path d="M-4 -5 L-11 -10 L-9 -1 Z M-4 5 L-11 10 L-9 1 Z" fill="#A87912" />
                <path d="M15 0 C8 -8 -4 -8 -11 -4 L-11 4 C-4 8 8 8 15 0 Z" fill="#FBF8EF" stroke="#06361A" strokeWidth={1.2} />
                <circle cx={3} cy={0} r={2.8} fill="#0B5A2A" stroke="#D9A520" />
              </g>
            </g>
          </svg>

          {/* 1 · Mission */}
          <Panel innerRef={setCard(0)} icon={Target} title="Mission">
            <ul className="mt-5 space-y-3 text-[15px] text-dim">
              {MISSION.map((m) => (
                <li key={m} className="flex gap-3 text-justify">
                  <span className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-gold" />
                  {m}
                </li>
              ))}
            </ul>
          </Panel>

          {/* 2 · Who We Are */}
          <Panel innerRef={setCard(1)} right icon={Heart} title="Who We Are">
            <div className="mt-5 grid gap-5 sm:grid-cols-[0.9fr_1.1fr]">
              <div className="relative self-start">
                <div className="absolute -bottom-2 -right-2 h-full w-full rounded-2xl border-2 border-gold/50" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={WHO_IMAGE}
                  alt="DISHARI Trust community"
                  className="relative aspect-[4/3] w-full rounded-2xl bg-dish object-cover"
                />
              </div>
              <div className="space-y-3 text-[15px] leading-relaxed text-dim">
                <p className="text-justify">
                  DISHARI Trust is a charitable residential home for adults with special needs from Bangladesh
                  Army families, built on respect, routine and compassion.
                </p>
                <p className="text-justify">
                  We offer safe residential care, therapy, skill training and recreation, so every member can
                  live with dignity and grow with confidence.
                </p>
              </div>
            </div>
          </Panel>

          {/* 3 · Vision */}
          <Panel innerRef={setCard(2)} icon={Eye} title="Vision">
            <div className="mt-5 space-y-3 text-justify text-[15px] leading-relaxed text-dim text-justify">
              <p>
                Building an inclusive society where every individual with special needs can live with dignity,
                security, independence and a sense of belonging.
              </p>
              <p>
                We believe that every individual deserves respect, opportunities and the freedom to develop
                their abilities. Support should not create dependency; it should empower individuals to live as
                independently and meaningfully as possible.
              </p>
            </div>
          </Panel>

          {/* 4 · Objectives */}
          <Panel innerRef={setCard(3)} right icon={ListChecks} title="Objectives" className="pb-10 sm:pb-10">
            <ol className="mt-5 space-y-4 text-[15px] leading-relaxed text-dim">
              {OBJECTIVES.map((o, i) => (
                <li key={o} className="flex gap-3 text-justify">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md bg-dish text-[10px] font-bold text-champ">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {o}
                </li>
              ))}
            </ol>
          </Panel>

          {/* Finish badge */}
          <span
            style={{ left: end.x, top: end.y, opacity: d ? 1 : 0 }}
            className={`absolute z-20 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-white shadow-lg ring-4 ring-mist transition duration-500 ${done ? "scale-125 bg-gold" : "bg-leaf"
              }`}
          >
            <Check className="h-5 w-5" strokeWidth={2.5} />
          </span>
        </div>
      </div>
    </section>
  );
}