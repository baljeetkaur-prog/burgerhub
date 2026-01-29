"use client";

import dynamic from "next/dynamic";

// dynamically import ContactMain
const ContactMain = dynamic(() => import("../components/ContactMain"), {
  ssr: false,
});

export default function ContactPage() {
  return <ContactMain />;
}
