"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, ShieldCheck } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function VerifySearchPage() {
  const [certId, setCertId] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (certId.trim()) {
      router.push(`/verify/${certId.trim()}`);
    }
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center py-24 px-6 bg-[#F8F8F7]">
        <div className="w-full max-w-xl">
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-green-50 text-[#8dc63f] rounded-full flex items-center justify-center mx-auto mb-6">
              <ShieldCheck size={32} />
            </div>
            <h1 className="text-3xl font-bold text-[#111111] mb-4">Verify Certificate</h1>
            <p className="text-[#6B7280]">
              Enter the unique certificate ID below to verify its authenticity and check the credential details.
            </p>
          </div>

          <div className="card shadow-xl shadow-black/5">
            <form onSubmit={handleSearch} className="flex flex-col gap-4">
              <div>
                <label htmlFor="certId" className="block text-sm font-medium text-[#111111] mb-2">Certificate ID</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#9CA3AF]">
                    <Search size={18} />
                  </div>
                  <input
                    type="text"
                    id="certId"
                    value={certId}
                    onChange={(e) => setCertId(e.target.value)}
                    placeholder="e.g. V1A-9XKL"
                    className="block w-full pl-11 pr-4 py-3 bg-[#F8F8F7] border border-[#E5E7EB] rounded-xl focus:ring-2 focus:ring-[#8dc63f]/20 focus:border-[#8dc63f] outline-none transition-all"
                    required
                  />
                </div>
              </div>
              <button type="submit" className="btn-primary w-full mt-2">
                Verify Credential
              </button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
