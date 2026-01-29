"use client";

import dynamic from "next/dynamic";

const MenuMain = dynamic(() => import("../components/MenuMain"), {
  ssr: false,
});

export default function MenuPage() {
  return <MenuMain />;
}
