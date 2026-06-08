import Link from "next/link";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-[#020817] border-t border-slate-100 dark:border-slate-800 py-12 transition-colors duration-300">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-6 md:mb-0 text-center md:text-left">
          <Link href="#home" className="text-2xl font-bold tracking-tighter block mb-2 text-slate-900 dark:text-white">
            Yashvardhan<span className="text-orange-500">.</span>
          </Link>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            © {currentYear} Yashvardhan Singh Champawat. All rights reserved.
          </p>
        </div>

        <div className="flex space-x-4">
          <a
            href="https://github.com/YashvardhanSinghChampawat"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-orange-50 dark:hover:bg-orange-950/30 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
          >
            <FaGithub size={20} />
          </a>
          <a
            href="https://linkedin.com/in/yashvardhan-singh-b31800328"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-orange-50 dark:hover:bg-orange-950/30 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
          >
            <FaLinkedin size={20} />
          </a>
          <a
            href="mailto:yashschampwat@gmail.com"
            className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-orange-50 dark:hover:bg-orange-950/30 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
          >
            <Mail size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
