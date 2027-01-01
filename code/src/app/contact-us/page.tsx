import React from "react";
// import Contact from "../../components/Contact";
import AboutContact from "@/components/AboutContact";
import { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Talk to ZenMicro about improving your CI/CD pipelines and Kubernetes platform and reducing cognitive load for your developers.",
  path: "/contact-us/",
});

const ContactUsPage = () => {
  return (
    <div>
      <AboutContact headingLevel="h1" />
    </div>
  );
};

export default ContactUsPage;
