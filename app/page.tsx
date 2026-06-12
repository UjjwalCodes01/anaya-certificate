import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { ArrowRight, Globe, Heart, Rocket, Target, Users } from "lucide-react";

const stats = [
  { label: "Happy Clients", value: "150+" },
  { label: "Team Members", value: "35+" },
  { label: "Years Experience", value: "8+" },
  { label: "ROI Generated", value: "$10M+" },
];

const perks = [
  { icon: Globe, title: "Work Anywhere", desc: "Remote-first culture with flexible hours." },
  { icon: Heart, title: "Health & Wellness", desc: "Comprehensive health coverage for you and your family." },
  { icon: Rocket, title: "Growth Budget", desc: "Annual stipend for courses, books, and conferences." },
  { icon: Target, title: "Impactful Work", desc: "Work with top brands and see your direct impact." },
];

const openRoles = [
  { title: "Senior SEO Specialist", dept: "Marketing", type: "Full-time", location: "Remote / Lucknow" },
  { title: "Performance Marketing Manager", dept: "Paid Ads", type: "Full-time", location: "Remote" },
  { title: "Frontend Developer (Next.js)", dept: "Engineering", type: "Full-time", location: "Remote / Lucknow" },
  { title: "Creative Designer", dept: "Design", type: "Contract", location: "Remote" },
];

export default function CareersPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-24 pb-32 overflow-hidden">
          <div className="absolute inset-0 bg-[#8dc63f]/5" />
          <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
            <div className="badge mb-6">We're Hiring</div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-[#111111] mb-6">
              Boundless Possibilities.<br/>
              <span className="text-[#8dc63f]">Limitless Growth.</span>
            </h1>
            <p className="text-xl text-[#6B7280] max-w-2xl mx-auto mb-10">
              Join Anaya Performance Marketing Agency. We're on a mission to redefine digital growth, and we need passionate people to build the future with us.
            </p>
            <div className="flex items-center justify-center gap-4">
              <a href="#open-roles" className="btn-primary">
                View Open Roles
                <ArrowRight size={18} className="ml-2" />
              </a>
            </div>
          </div>
        </section>

        {/* Stats Strip */}
        <section className="border-y border-[#E5E7EB] bg-white">
          <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-[#E5E7EB]/0 md:divide-x md:divide-[#E5E7EB]">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center md:px-4">
                  <div className="text-4xl font-bold text-[#111111] mb-2">{stat.value}</div>
                  <div className="text-sm font-medium text-[#6B7280] uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Perks Section */}
        <section className="py-24 bg-[#F8F8F7]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl font-bold text-[#111111] mb-4">Why join Anaya?</h2>
              <p className="text-[#6B7280]">We believe in taking care of our team so they can take care of our clients. Here's what you get when you join us.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {perks.map((perk) => (
                <div key={perk.title} className="card text-center group">
                  <div className="w-12 h-12 rounded-2xl bg-green-50 text-[#8dc63f] flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                    <perk.icon size={24} />
                  </div>
                  <h3 className="font-semibold text-[#111111] mb-2">{perk.title}</h3>
                  <p className="text-sm text-[#6B7280]">{perk.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Open Roles Section */}
        <section id="open-roles" className="py-24 bg-white">
          <div className="max-w-4xl mx-auto px-6">
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-[#111111] mb-4">Open Positions</h2>
              <p className="text-[#6B7280]">Don't see a role that fits? Email us anyway at <a href="mailto:careers@digitalanaya.com" className="text-[#8dc63f] hover:underline">careers@digitalanaya.com</a></p>
            </div>
            
            <div className="flex flex-col gap-4">
              {openRoles.map((role, i) => (
                <div key={i} className="card flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-[#8dc63f]">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-bold text-[#111111]">{role.title}</h3>
                      <span className="badge">{role.dept}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-[#6B7280]">
                      <span className="flex items-center gap-1.5"><Users size={14}/> {role.type}</span>
                      <span className="flex items-center gap-1.5"><Globe size={14}/> {role.location}</span>
                    </div>
                  </div>
                  <a href={`mailto:careers@digitalanaya.com?subject=Application for ${role.title}`} className="btn-outline shrink-0">
                    Apply Now
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
