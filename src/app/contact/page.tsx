import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact | Heat Pumps RUS",
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader solid />
      <main className="wrap contact">
        <div>
          <h1>Get in touch</h1>
          <p className="lead">
            Questions about a heat pump, grants or your existing installation? Leave your details and we will get back
            to you soon.
          </p>
          <div className="info">
            <div><small>Opening hours</small><b>Mon to Fri, 08:30 – 17:30</b></div>
            <div><small>Response time</small><b>Within 2 working days</b></div>
            <div><small>Prefer to visit?</small><b>Book a visit to our showroom</b></div>
          </div>
        </div>
        <ContactForm />
      </main>
    </>
  );
}
