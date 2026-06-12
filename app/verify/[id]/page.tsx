import { notFound } from "next/navigation";
import Image from "next/image";
import { db } from "../../lib/db";
import { CheckCircle, XCircle, Calendar, User, Briefcase, Award } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

// We use dynamic rendering here because users might type arbitrary IDs
export const dynamic = "force-dynamic";

export default async function VerifyResultPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = await params;
  const certificate = await db.certificate.findUnique({
    where: { id },
  });

  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center py-24 px-6 bg-[#F8F8F7]">
        <div className="w-full max-w-2xl">
          {!certificate ? (
            <div className="card text-center py-16 px-6 border-red-100">
              <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <XCircle size={32} />
              </div>
              <h1 className="text-2xl font-bold text-[#111111] mb-2">Invalid Certificate</h1>
              <p className="text-[#6B7280] mb-8">
                We couldn't find a certificate matching the ID: <span className="font-mono bg-gray-100 px-2 py-1 rounded text-gray-800">{id}</span>
              </p>
              <a href="/verify" className="btn-outline">Search Again</a>
            </div>
          ) : (
            <div className="card p-0 overflow-hidden relative">
              {/* Header */}
              <div className="bg-[#111111] p-8 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Image src="/anaya_logo.webp" alt="Anaya Logo Watermark" width={200} height={200} className="object-contain" />
                </div>
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 relative z-10 p-4">
                  <Image src="/anaya_logo.webp" alt="Anaya Logo" width={80} height={80} className="object-contain" />
                </div>
                <h1 className="text-2xl font-bold text-white relative z-10 flex items-center justify-center gap-2">
                  Verified Credential <CheckCircle className="text-[#8dc63f]" size={24} />
                </h1>
                <p className="text-[#8dc63f] font-medium relative z-10">This certificate is authentic and valid.</p>
              </div>
              
              {/* Details */}
              <div className="p-8 pb-10">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <div className="text-sm font-medium text-[#9CA3AF] mb-1 flex items-center gap-2"><User size={14}/> Issued To</div>
                    <div className="text-xl font-bold text-[#111111]">{certificate.employeeName}</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-[#9CA3AF] mb-1 flex items-center gap-2"><Briefcase size={14}/> Role / Title</div>
                    <div className="text-xl font-bold text-[#111111]">{certificate.role}</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-[#9CA3AF] mb-1 flex items-center gap-2"><Award size={14}/> Certificate Type</div>
                    <div className="text-[#111111] font-medium">{certificate.certificateType}</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-[#9CA3AF] mb-1 flex items-center gap-2"><Calendar size={14}/> Issue Date</div>
                    <div className="text-[#111111] font-medium">
                      {new Date(certificate.issueDate).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </div>
                  </div>
                </div>

                <div className="mt-10 pt-8 border-t border-[#E5E7EB] flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="text-xs text-[#9CA3AF] uppercase tracking-wider font-semibold mb-1">Certificate ID</div>
                    <div className="font-mono text-sm bg-gray-100 px-3 py-1.5 rounded-lg border border-gray-200 inline-block text-gray-800">
                      {certificate.id}
                    </div>
                  </div>
                  <a href="/verify" className="text-sm text-[#8dc63f] font-semibold hover:underline">
                    Verify another
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
