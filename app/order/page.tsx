"use client";

import dynamic from "next/dynamic";

// dynamically import Order component
const OrderMain = dynamic(() => import("../components/OrderForm"), {
  ssr: false,
});

export default function OrderPage() {
  return <OrderMain />;
}
