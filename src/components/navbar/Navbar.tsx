"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { IoBagOutline, IoClose, IoMenu, IoSearch } from "react-icons/io5";
import { FaRegUser } from "react-icons/fa";
import { useSearchStore } from "@/store/search-store";
import CartCount from "./CartCount";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const { openSearch } = useSearchStore();

  return (
    <header className="border-b border-border bg-background">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* logo */}
        <Link href="/" className="text-3xl font-bold tracking-tight text-foreground">
          Fashion.
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                className={`relative text-sm font-medium uppercase transition-colors ${isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                  }`}
                href={link.href}
                key={link.href}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Desktop Buttons */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            {/* search */}
            <button onClick={() => openSearch()} className="rounded-full p-2 text-foreground transition-colors hover:bg-surface">
              <IoSearch size={22} />
            </button>

            {/* user */}
            <button
              className="rounded-full p-2 text-foreground transition-colors hover:bg-surface"
              onClick={() => router.push("/signin")}
            >
              <FaRegUser size={22} />
            </button>

            {/* cart badge */}
            <button
              onClick={() => router.push("/cart")}
              className="relative rounded-full p-2 text-foreground transition"
            >
              <IoBagOutline size={23} />

              <CartCount />
            </button>

          </div>

          {/* mobile menu toggle */}
          <button
            className="rounded-full p-2 text-foreground transition-colors hover:bg-surface md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <IoClose size={24} /> : <IoMenu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="flex flex-col px-4 py-4">
            {navLinks.map((link) => (
              <Link
                className="rounded-md px-2 py-3 text-muted-foreground transition hover:bg-surface hover:text-foreground"
                href={link.href}
                key={link.href}
              >
                {link.label}
              </Link>
            ))}

            <button
              className="mt-4 rounded-lg bg-primary py-3 text-sm font-medium text-primary-foreground transition hover:bg-primary-hover"
              onClick={() => router.push("/signin")}
            >
              Sign In
            </button>
          </div>
        </div>
      )}
    </header>
  );
}