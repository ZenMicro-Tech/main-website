import React from "react";
// import Header from "../../components/Header";
import Hero from "../../components/Hero";
import OurValues from "../../components/OurValues";
import SoftwareDevelopment from "../../components/SoftwareDevelopment";
// import Contact from "../../components/Contact";
import AboutContact from "@/components/AboutContact";
// import Footer from "@/components/Footer";
// import Footer from "../../components/Footer";
import PageTracker from "@/components/PageTracker";

import { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description:
    "ZenMicro is a small team of platform engineers helping organizations improve CI/CD and Kubernetes efficiency and reduce developer cognitive load.",
  path: "/about-us/",
});

const AboutUsPage = () => {
  return (
    <div>
      <PageTracker pageTitle="ZenMicro - About Us" />
      {/* <Header /> */}
      <Hero />
      <OurValues />
      <SoftwareDevelopment />
      <AboutContact />
    </div>
  );
};

export default AboutUsPage;
