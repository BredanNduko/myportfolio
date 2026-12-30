import { createFileRoute } from "@tanstack/react-router";
import { ContactSection } from "@/components/site/contact-section";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    seo({
      title: "Contact | Bredan Nduko",
      description: "Email Bredan Nduko about remote work, roles in Nairobi or a project.",
      path: "/contact",
    }),
  component: () => (
    <div className="contact-page">
      <ContactSection as="h1" />
    </div>
  ),
});
