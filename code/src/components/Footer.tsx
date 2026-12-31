import logo from "@/images/logo.png";
import Image from "next/image";
import Link from "next/link";
import { company } from "@/lib/content";

const Footer = () => {
  return (
    <div className="md:pt-[64px] pt-[20px] md:pb-[48px] pb-[20px] text-white container mx-auto">
      <div className="w-full">
        <div className="flex md:flex-row flex-col md:gap-0 gap-6 justify-between items-center relative w-full">
          <div className="flex items-center gap-4">
            <Image
              className="md:w-[63px] w-[50px] md:h-[56px] h-[40px]"
              src={logo}
              alt="ZenMicro"
            />
            <p className="text-white/60 text-sm max-w-[260px]">
              {company.tagline}
            </p>
          </div>
          <div className="flex flex-wrap flex-shrink-0 md:gap-10 gap-3 items-center">
            <Link className="text-[20px]" href={"/"}>
              Home
            </Link>
            <Link href={"/services"}>Services</Link>
            <Link href={"/about-us"}>About Us</Link>
            <Link href={"/blog"}>Blog</Link>
            <Link href={"/contact-us"}>Contact Us</Link>
          </div>
        </div>
        <div className="md:h-16 h-8 border-b"></div>
        <p className="text-white/40 text-sm text-center mt-6">
          © {new Date().getFullYear()} ZenMicro. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
