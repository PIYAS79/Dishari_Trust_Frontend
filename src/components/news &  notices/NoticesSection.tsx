
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  FileText,
  Eye,
  ChevronDown,
  ExternalLink,
} from "lucide-react";

type Notice = {
  id: number;
  title: string;
  date: string;
  department: string;
  views: number;
  category: string;
  description: string;
  file: string;
};

export default function NoticesSection({ notices = [] }: { notices?: Notice[] }) {  const [category, setCategory] = useState("All Notices");

  const categories = [
    "All Notices",
    ...new Set(notices.map((notice) => notice.category)),
  ];

  const filteredNotices = useMemo(() => {
    if (category === "All Notices") return notices;

    return notices.filter(
      (notice) => notice.category === category
    );
  }, [notices, category]);

  return (
    <section className="relative overflow-hidden py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        {/* Section Heading */}
        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-dish">
            Notice Board
          </span>

          <h1 className="mt-4 font-serif text-3xl font-medium text-forest sm:text-4xl lg:text-5xl">
            Notices
          </h1>

          <p className="mt-3 max-w-2xl text-base leading-relaxed text-dim sm:text-lg">
            Stay informed with the latest announcements,
            important updates, and official publications
            from DISHARI Trust.
          </p>

          {/* Decorative Line */}
          <div className="mt-6 h-1 w-24 rounded-full bg-gold" />
        </div>

        {/* Notice Count & Filter */}
        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <p className="text-sm text-dim">
            Showing{" "}
            <span className="font-bold text-forest">
              {filteredNotices.length}
            </span>{" "}
            {filteredNotices.length === 1 ? "notice" : "notices"}
          </p>

          <div className="flex items-center gap-3">
            <label
              htmlFor="notice-category"
              className="text-xs font-bold uppercase tracking-wider text-dish"
            >
              Category
            </label>

            <div className="relative">
              <select
                id="notice-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="min-w-[160px] appearance-none rounded-lg border border-dish/20 bg-white py-2.5 pl-4 pr-10 text-sm font-medium text-forest outline-none transition focus:border-dish focus:ring-2 focus:ring-dish/10"
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={16}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-dish"
              />
            </div>
          </div>
        </div>

        {/* Notice Cards */}
        <div className="space-y-4">
          {filteredNotices.length > 0 ? (
            filteredNotices.map((notice) => (
              <article
                key={notice.id}
                className="group flex flex-col gap-5 rounded-2xl border border-dish/15 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-dish/30 hover:shadow-lg sm:flex-row sm:items-center sm:gap-5 sm:px-6 sm:py-5"
              >
                {/* Document Icon */}
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-mist text-dish transition-colors duration-300 group-hover:bg-dish group-hover:text-white">
                  <FileText
                    size={27}
                    strokeWidth={1.8}
                  />
                </div>

                {/* Notice Information */}
                <div className="min-w-0 flex-1">

                  <h2 className="font-serif text-lg font-semibold leading-snug text-forest transition-colors duration-300 group-hover:text-dish sm:text-xl">
                    {notice.title}
                  </h2>

                  {/* Notice Metadata */}
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm">

                    <span className="text-dim">
                      Date:{" "}
                      <span className="font-medium text-dish">
                        {notice.date}
                      </span>
                    </span>

                    <span className="hidden text-gold sm:inline">
                      •
                    </span>

                    <span className="text-dim">
                      Department:{" "}
                      <span className="font-medium text-dish">
                        {notice.department}
                      </span>
                    </span>

                    <span className="hidden text-gold sm:inline">
                      •
                    </span>

                    <span className="text-dim">
                      Views:{" "}
                      <span className="font-medium text-dish">
                        {notice.views}
                      </span>
                    </span>
                  </div>

                  {/* Description */}
                  <p className="mt-2 line-clamp-1 text-sm leading-relaxed text-dim/80">
                    {notice.description}
                  </p>
                </div>

                {/* View Notice Button */}
                <div className="flex shrink-0 items-center sm:pl-2">
                  <Link
                    href={`/assets/notices/${notice.file}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${notice.title}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-dish px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-forest hover:shadow-md sm:w-auto"
                  >
                    <Eye size={17} />
                    <span>View Notice</span>
                    <ExternalLink
                      size={14}
                      className="ml-1 opacity-70"
                    />
                  </Link>
                </div>
              </article>
            ))
          ) : (
            /* Empty State */
            <div className="rounded-2xl border border-dish/15 bg-white px-5 py-16 text-center shadow-sm">
              <FileText
                size={40}
                className="mx-auto mb-4 text-dish/40"
              />

              <h3 className="font-serif text-xl text-forest">
                No Notices Found
              </h3>

              <p className="mt-2 text-sm text-dim">
                There are currently no notices in this category.
              </p>

              <button
                onClick={() => setCategory("All Notices")}
                className="mt-5 text-sm font-semibold text-dish underline underline-offset-4 hover:text-forest"
              >
                View All Notices
              </button>
            </div>
          )}
        </div>

        {/* Bottom Note */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-gold/20 pt-6 sm:flex-row sm:items-center">
          <p className="text-sm text-dim">
            For further information, please contact DISHARI Trust administration.
          </p>

          <span className="text-xs font-semibold uppercase tracking-wider text-dish">
            DISHARI Trust · Official Notice Board
          </span>
        </div>

      </div>
    </section>
  );
}
