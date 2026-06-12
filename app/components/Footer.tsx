import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto py-12 border-t border-[#E5E7EB] bg-white">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-[#9CA3AF]">
        <p>&copy; {new Date().getFullYear()} Anaya Performance Marketing Agency. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <a href="https://www.digitalanaya.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#8dc63f] transition-colors">
            Main Website
          </a>
          <Link href="/verify" className="hover:text-[#8dc63f] transition-colors">
            Verify Certificate
          </Link>
          <Link href="/admin/login" className="hover:text-[#8dc63f] transition-colors">
            Admin Login
          </Link>
        </div>
      </div>
    </footer>
  );
}
