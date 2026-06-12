"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import QRCode from "qrcode";
import { LogOut, PlusCircle, CheckCircle } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AdminDashboard() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    employeeName: "",
    role: "",
    certificateType: "Employee",
    issueDate: new Date().toISOString().split("T")[0],
  });
  const [loading, setLoading] = useState(false);
  const [successData, setSuccessData] = useState<{ id: string; qr: string } | null>(null);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccessData(null);

    try {
      const res = await fetch("/api/certificates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        const { certificate } = await res.json();
        
        // Generate QR code pointing to the verification page
        const verifyUrl = `${window.location.origin}/verify/${certificate.id}`;
        const qr = await QRCode.toDataURL(verifyUrl, {
          color: { dark: "#111111", light: "#FFFFFF" },
          margin: 1,
          width: 200,
        });

        setSuccessData({ id: certificate.id, qr });
        setFormData({ ...formData, employeeName: "", role: "" });
      }
    } catch (error) {
      alert("Failed to generate certificate");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#F8F8F7] py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-[#111111]">Admin Dashboard</h1>
            <button onClick={handleLogout} className="btn-outline flex items-center gap-2 px-4 py-2 min-h-0 text-sm">
              <LogOut size={16} /> Logout
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Form Column */}
            <div className="card shadow-xl shadow-black/5">
              <div className="flex items-center gap-2 mb-6">
                <PlusCircle className="text-[#8dc63f]" size={24} />
                <h2 className="text-xl font-bold text-[#111111]">Generate New</h2>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#111111] mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.employeeName}
                    onChange={(e) => setFormData({ ...formData, employeeName: e.target.value })}
                    className="w-full px-4 py-3 bg-[#F8F8F7] border border-[#E5E7EB] rounded-xl focus:ring-2 focus:ring-[#8dc63f]/20 focus:border-[#8dc63f] outline-none"
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#111111] mb-1">Role / Title</label>
                  <input
                    type="text"
                    required
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full px-4 py-3 bg-[#F8F8F7] border border-[#E5E7EB] rounded-xl focus:ring-2 focus:ring-[#8dc63f]/20 focus:border-[#8dc63f] outline-none"
                    placeholder="Senior Frontend Developer"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#111111] mb-1">Certificate Type</label>
                  <select
                    value={formData.certificateType}
                    onChange={(e) => setFormData({ ...formData, certificateType: e.target.value })}
                    className="w-full px-4 py-3 bg-[#F8F8F7] border border-[#E5E7EB] rounded-xl focus:ring-2 focus:ring-[#8dc63f]/20 focus:border-[#8dc63f] outline-none"
                  >
                    <option>Employee</option>
                    <option>Internship</option>
                    <option>Course Completion</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#111111] mb-1">Issue Date</label>
                  <input
                    type="date"
                    required
                    value={formData.issueDate}
                    onChange={(e) => setFormData({ ...formData, issueDate: e.target.value })}
                    className="w-full px-4 py-3 bg-[#F8F8F7] border border-[#E5E7EB] rounded-xl focus:ring-2 focus:ring-[#8dc63f]/20 focus:border-[#8dc63f] outline-none"
                  />
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full mt-2">
                  {loading ? "Generating..." : "Generate Certificate"}
                </button>
              </form>
            </div>

            {/* Success/Preview Column */}
            <div>
              {successData ? (
                <div className="card shadow-xl shadow-black/5 border-[#8dc63f] text-center p-8 animate-fade-up">
                  <div className="w-16 h-16 bg-green-50 text-[#8dc63f] rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-[#111111] mb-2">Successfully Generated!</h3>
                  <p className="text-sm text-[#6B7280] mb-6">
                    Certificate ID: <span className="font-mono bg-gray-100 px-2 py-1 rounded text-gray-800">{successData.id}</span>
                  </p>
                  
                  <div className="bg-white p-4 rounded-xl border border-[#E5E7EB] inline-block mb-6 shadow-sm">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={successData.qr} alt="Verification QR Code" className="w-48 h-48 mx-auto" />
                  </div>
                  
                  <div className="flex flex-col gap-3">
                    <a
                      href={`/verify/${successData.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline w-full"
                    >
                      Preview Verification Page
                    </a>
                  </div>
                </div>
              ) : (
                <div className="card shadow-xl shadow-black/5 border-dashed border-[#E5E7EB] h-full flex flex-col items-center justify-center text-center p-8 bg-transparent">
                  <div className="w-16 h-16 bg-gray-100 text-[#9CA3AF] rounded-full flex items-center justify-center mx-auto mb-4">
                    <PlusCircle size={28} />
                  </div>
                  <h3 className="text-lg font-bold text-[#111111] mb-2">Ready to Generate</h3>
                  <p className="text-sm text-[#6B7280]">
                    Fill out the form to create a new credential. The unique QR code and verification link will appear here.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
