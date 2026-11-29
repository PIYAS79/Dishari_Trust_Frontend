
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NoticesSection from "@/components/news &  notices/NoticesSection";

export const metadata = {
  title: "Notices - DISHARI Trust",
  description: "Official notices and announcements from DISHARI Trust.",
};

const notices = [
  {
    id: 1,
    title: "Admission Notice",
    date: "01 December 2026",
    department: "General",
    views: 74,
    category: "General",
    description:
      "Important announcements regarding admission procedures and upcoming academic sessions.",
    file: "dummy.pdf",
  },
  {
    id: 2,
    title: "Holiday Schedule",
    date: "15 November 2026",
    department: "Administration",
    views: 78,
    category: "Administrative",
    description:
      "Official holiday schedule and important information for students, parents, and staff.",
    file: "test.pdf",
  },
  {
    id: 3,
    title: "Annual Report",
    date: "30 October 2026",
    department: "Administration",
    views: 41,
    category: "Reports",
    description:
      "Annual institutional report containing important information and organizational updates.",
    file: "Annual%20Report.pdf",
  },
];

export default function NoticesPage() {
  return (
    <>
      <Header />

      <main className="min-h-screen flex-1 bg-ivory text-ink">
        <NoticesSection notices={notices} />
      </main>

      <Footer />
    </>
  );
}
