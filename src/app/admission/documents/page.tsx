import Header from "@/components/Header";
import Link from "next/link";
import Footer from "@/components/Footer";
import { FileText, Calendar, Download, Clock } from "lucide-react";

export const metadata = {
  title: "Admission Documents - DISHARI Trust",
  description: "Admission documents for DISHARI Trust",
};

const documents = [
  {
    name: "Admission Guidelines",
    file: "Admission%20Guidelines.pdf",
    desc: "Rules, eligibility criteria and step-by-step procedures for admission to DISHARI Trust.",
    published: "01 Jan 2026",
    validUntil: "31 Dec 2026",
    size: "120 KB",
  },
  {
    name: "Required Documents",
    file: "Required%20Documents.pdf",
    desc: "Complete checklist of documents needed to submit an admission application.",
    published: "01 Jan 2026",
    validUntil: "31 Dec 2026",
    size: "95 KB",
  },
  {
    name: "Fee Structure",
    file: "Fee%20Structure.pdf",
    desc: "Detailed breakdown of admission fees, monthly charges and payment terms.",
    published: "01 Jan 2026",
    validUntil: "31 Dec 2026",
    size: "110 KB",
  },
];

export default function AdmissionDocumentsPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-ivory text-ink min-h-screen">
        <section className="mx-auto max-w-7xl px-5 py-20">
          <h1 className="font-serif text-4xl text-forest sm:text-5xl mt-10 font-medium">Admission Documents</h1>
          <p className="mt-6 max-w-3xl text-dim">
            The following documents are published by the organization. Click to view or download.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {documents.map((doc) => (
              <div
                key={doc.name}
                className="group flex flex-col rounded-2xl border border-gold/20 bg-white p-6 shadow-sm transition hover:border-gold/60 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist text-dish">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-serif text-lg text-forest font-medium">{doc.name}</div>
                      <div className="text-xs text-dim">PDF · {doc.size}</div>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-dim text-justify">{doc.desc}</p>

                <div className="mt-5 grid grid-cols-2 gap-3 border-t border-gold/10 pt-4 text-xs text-dim">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-gold" />
                    <span>Published: {doc.published}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-gold" />
                    <span>Valid until: {doc.validUntil}</span>
                  </div>
                </div>

                <Link
                  href={`/assets/admission/documents/${doc.file}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-dish px-4 py-2.5 text-sm font-medium text-ivory transition hover:bg-forest"
                >
                  <Download className="h-4 w-4" />
                  View / Download
                </Link>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}