import Link from "next/link";
import { Shield, Zap, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/5 bg-deep-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-brand-blue to-brand-cyan" />
              <span className="text-xl font-bold tracking-tighter text-white">ATHRIX</span>
            </Link>
            <p className="text-gray-500 text-sm italic">Engineering Intelligence.</p>
          </div>

          <div className="flex space-x-6">
            <a href="https://www.linkedin.com/company/athrix-official/" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-brand-cyan transition-colors">
              <Shield size={20} />
            </a>
            <a href="#" className="text-gray-500 hover:text-brand-cyan transition-colors">
              <Zap size={20} />
            </a>
            <a href="#" className="text-gray-500 hover:text-brand-cyan transition-colors">
              <Globe size={20} />
            </a>
          </div>

          <div className="text-gray-600 text-xs">
            © {new Date().getFullYear()} Athrix Systems Inc. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
