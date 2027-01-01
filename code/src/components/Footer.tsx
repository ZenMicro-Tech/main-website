import logo from "@/images/logo.png";
import Image from "next/image";
import Link from "next/link";
import { company } from "@/lib/content";

const Footer = () => {
  return (
    <div className="border-t border-line bg-navy-deep">
      <div className="container py-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image className="h-8 w-auto" src={logo} alt="" />
              <span className="text-lg font-semibold tracking-tight">ZenMicro</span>
            </Link>
            <p className="mt-3 max-w-[280px] text-sm leading-relaxed text-muted">
              {company.tagline}
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-8 gap-y-3 text-[15px] text-muted md:pt-1 [&>a:hover]:text-white [&>a]:transition-colors">
            <Link href={"/"}>Home</Link>
            <Link href={"/services"}>Services</Link>
            <Link href={"/about-us"}>About Us</Link>
            <Link href={"/blog"}>Blog</Link>
            <Link href={"/contact-us"}>Contact Us</Link>
          </nav>
        </div>
        <p className="mt-10 border-t border-line pt-6 text-sm text-muted">
          © {new Date().getFullYear()} ZenMicro. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
