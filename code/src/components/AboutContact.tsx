import Contact from "./Contact";

const AboutContact = ({ headingLevel }: { headingLevel?: "h1" | "h2" }) => (
  <Contact
    formName="about_contact_form"
    source="about_page"
    headingLevel={headingLevel}
  />
);

export default AboutContact;
