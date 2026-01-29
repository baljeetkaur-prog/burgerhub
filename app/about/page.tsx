"use client";

import dynamic from "next/dynamic";

// dynamically import About component
const AboutMain = dynamic(() => import("../components/AboutMain"), {
  ssr: false,
});

export default function AboutPage() {
  return <AboutMain />;
}
