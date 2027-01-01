"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import logo from "@/images/logo.png";
import Link from "next/link";
import { LuMenu, LuX } from "react-icons/lu";
import { trackButtonClick } from '@/lib/analytics';

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about-us", label: "About Us" },
  { href: "/contact-us", label: "Contact Us" },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const headerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // trailingSlash is enabled, so pathname can be "/contact-us/"
  const isActive = (path: string) =>
    (pathname.replace(/\/$/, "") || "/") === path;

  const renderLinks = () =>
    navLinks.map(({ href, label }) => (
      <Link
        key={href}
        href={href}
        aria-current={isActive(href) ? "page" : undefined}
        className={`text-[15px] transition-colors hover:text-white ${
          isActive(href) ? "font-medium text-white" : "text-muted"
        }`}
        onClick={() => setIsMenuOpen(false)}
      >
        {label}
      </Link>
    ));

  const renderCta = (location: string, className = "") => (
    <Link
      href="/contact-us"
      className={`btn btn-primary ${className}`}
      onClick={() => {
        trackButtonClick('Book a Consultation', location);
        setIsMenuOpen(false);
      }}
    >
      Book a Consultation
    </Link>
  );

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-40 border-b border-line bg-navy-deep"
    >
      <div className="container flex h-[71px] items-center justify-between">
        <div className="flex items-center gap-8 lg:gap-10">
          <Link href="/" className="flex items-center gap-2.5">
            <Image src={logo} alt="" className="h-9 w-auto" priority />
            <span className="text-lg font-semibold tracking-tight text-white">
              ZenMicro
            </span>
          </Link>
          <nav className="hidden items-center gap-6 md:flex lg:gap-8">{renderLinks()}</nav>
        </div>

        {renderCta("header_desktop", "hidden md:inline-flex")}

        <button
          className="-mr-2 p-2 text-2xl text-white md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <LuX /> : <LuMenu />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="border-t border-line md:hidden">
          <div className="container flex flex-col gap-6 py-6">
            <nav className="flex flex-col gap-5">{renderLinks()}</nav>
            {renderCta("header_mobile")}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
