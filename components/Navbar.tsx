"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, LogIn, UserPlus } from "lucide-react";
import { logo } from "../app/assets";
import { navLinks } from "../app/constants";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/5 bg-white/5 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <Image src={logo} alt="FinSight" className="h-8 w-8" />
          <span className="text-base font-medium tracking-tight text-white">FinSight</span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-6 sm:flex">
          {navLinks.map((nav) => (
            <li key={nav.id}>
              <Link
                href={`#${nav.id}`}
                className="text-sm font-normal text-white/70 transition-colors hover:text-white"
              >
                {nav.title}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2.5 sm:flex">
          <button
            onClick={() => router.push("/signin")}
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
          >
            <LogIn className="h-4 w-4" />
            Sign in
          </button>
          <button
            onClick={() => router.push("/signup")}
            className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-black transition-all hover:bg-white/90"
          >
            Get started
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="sm:hidden text-white"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="sm:hidden border-t border-white/5 bg-white/5 backdrop-blur-xl"
          >
            <div className="flex flex-col gap-4 px-6 py-6">
              {navLinks.map((nav) => (
                <Link
                  key={nav.id}
                  href={`#${nav.id}`}
                  onClick={() => setOpen(false)}
                  className="text-sm font-normal text-white/70 hover:text-white"
                >
                  {nav.title}
                </Link>
              ))}

              <div className="mt-4 flex flex-col gap-2.5">
                <button
                  onClick={() => router.push("/signin")}
                  className="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white/80 hover:text-white"
                >
                  <LogIn className="h-4 w-4" />
                  Sign in
                </button>
                <button
                  onClick={() => router.push("/signup")}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-black"
                >
                  <UserPlus className="h-4 w-4" />
                  Get started
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
