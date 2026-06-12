import Link from "next/link";
import Image from "next/image";
import { Briefcase, CheckCircle } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/anaya_logo.webp" alt="Anaya Logo" width={32} height={32} className="object-contain" />
          <span className="font-bold text-xl tracking-tight text-[#111111]">Anaya</span>
        </Link>
        <div className="flex items-center gap-6">
          <Link href="/" className="text-sm font-medium text-[#6B7280] hover:text-[#8dc63f] transition-colors flex items-center gap-2">
            <Briefcase size={16} />
            Careers
          </Link>
          <Link href="/verify" className="text-sm font-medium text-[#6B7280] hover:text-[#8dc63f] transition-colors flex items-center gap-2">
            <CheckCircle size={16} />
            Verify
          </Link>
        </div>
      </div>
    </nav>
  );
}
