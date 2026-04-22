"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Sparkles, X } from "lucide-react";
import { useAuthModal } from "@/components/auth/auth-provider";
import { auth } from "@/lib/firebase/client";
import { onAuthStateChanged, User } from "firebase/auth";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Docs", href: "/docs" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const { openAuthModal } = useAuthModal();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/90 px-4 pt-4 backdrop-blur-xl">
        <div className="mx-auto flex h-[66px] w-full max-w-[980px] items-center justify-between border border-gray-200 bg-white px-4 sm:px-5">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center">
              <Sparkles className="h-5 w-5 text-black" />
            </div>
          </Link>

          {/* Nav Links */}
          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) =>
              link.href.startsWith("/") ? (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-[15px] font-medium text-gray-700 hover:text-black"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[15px] font-medium text-gray-700 hover:text-black"
                >
                  {link.label}
                </a>
              )
            )}
          </nav>

          {/* CTA (AUTH AWARE) */}
          <div className="hidden md:block">
            {user ? (
              <Link href="/app" className="button-primary">
                App
              </Link>
            ) : (
              <button onClick={openAuthModal} className="button-primary">
                Get Started
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="flex h-10 w-10 items-center justify-center border border-gray-200 bg-white text-black md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* MOBILE MENU */}
      <div
        className={`fixed inset-0 z-[100] bg-white transition-all duration-300 md:hidden ${
          mobileMenuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div className="relative h-full w-full">
          
          <button
            onClick={closeMenu}
            className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center border border-gray-200 bg-white"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="section-container flex h-full flex-col px-8 pt-28">
            
            <nav className="flex flex-col items-start">
              {navLinks.map((link) =>
                link.href.startsWith("/") ? (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={closeMenu}
                    className="w-full border-b border-gray-200 py-6 text-[32px] font-medium text-black"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={closeMenu}
                    className="w-full border-b border-gray-200 py-6 text-[32px] font-medium text-black"
                  >
                    {link.label}
                  </a>
                )
              )}
            </nav>

            <div className="mt-8 flex flex-col gap-4">
              {user ? (
                <Link
                  href="/app"
                  onClick={closeMenu}
                  className="button-primary"
                >
                  App
                </Link>
              ) : (
                <button
                  onClick={() => {
                    closeMenu();
                    openAuthModal();
                  }}
                  className="button-primary"
                >
                  Get Started
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}