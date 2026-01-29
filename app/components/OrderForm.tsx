"use client";
import { useState } from "react";
import Image from "next/image";
import ReCAPTCHA from "react-google-recaptcha";
import toast, { Toaster } from "react-hot-toast";
import "./OrderForm.css";
type MenuItem = {
  name: string;
  price: number;
};

type Category = "Burgers" | "Sides" | "Drinks" | "Desserts";


const data: Record<Category, MenuItem[]> = {
  Burgers: [
    { name: "Ultra Burger", price: 250 },
    { name: "BBQ Burger", price: 230 },
    { name: "Triple Burger", price: 350 },
    { name: "Buffalo Burger", price: 280 },
    { name: "Bouffe Burger", price: 300 },
    { name: "Chef's Burger", price: 270 },
    { name: "Grilled Burger", price: 240 },
    { name: "Chicken Burger", price: 220 },
    { name: "Double Cheese Burger", price: 300 },
    { name: "Junior Burger", price: 180 }
  ],
  Sides: [
    { name: "French Fries", price: 120 },
    { name: "Loaded Fries", price: 180 },
    { name: "Onion Rings", price: 150 },
    { name: "Nuggets / Wings", price: 200 },
    { name: "Coleslaw", price: 100 }
  ],
  Drinks: [
    { name: "Soft Drinks", price: 80 },
    { name: "Milkshakes", price: 150 },
    { name: "Iced Tea / Lemonade", price: 100 },
    { name: "Coffee", price: 120 }
  ],
  Desserts: [
    { name: "Brownies", price: 150 },
    { name: "Ice Cream", price: 120 },
    { name: "Cheesecake", price: 200 },
    { name: "Churros", price: 130 }
  ]
};

export default function OrderForm() {
 const [category, setCategory] = useState<Category>("Burgers");
const [order, setOrder] = useState<MenuItem[]>([]);
  const [captchaValue, setCaptchaValue] = useState<string | null>(null);

const toggleItem = (item: MenuItem) => {

    setOrder((prev) =>
      prev.find((i) => i.name === item.name)
        ? prev.filter((i) => i.name !== item.name)
        : [...prev, item]
    );
  };

  const total = order.reduce((sum, i) => sum + i.price, 0);

  const handleCaptchaChange = (value: string | null) => {
    setCaptchaValue(value);
    console.log("Captcha value:", value);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!captchaValue) {
      toast.error("Please complete the CAPTCHA!");
      return;
    }

    if (order.length === 0) {
      toast.error("Please select at least one item!");
      return;
    }

    const form = e.currentTarget;
    const formData = new FormData(form);

    // Append order details
    formData.append(
      "order",
      order.map((i) => `${i.name} (₹${i.price})`).join(", ")
    );
    formData.append("total", total.toString());

    try {
      const response = await fetch("https://formspree.io/f/xaqjedgd", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" }
      });

      if (response.ok) {
        toast.success("Order placed successfully!");
        form.reset();
        setOrder([]);
        setCaptchaValue(null);
      } else {
        toast.error("Failed to place order. Try again.");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to place order. Try again.");
    }
  };

  return (
    <main className="order-page">
      <Toaster position="top-right" reverseOrder={false} />

      {/* Banner */}
      <section className="order-banner">
        <Image
          src="/images/menu-bg.jpg"
          alt="Order Banner"
          fill
          className="order-bg"
        />
        <div className="order-overlay" />
        <div className="order-content">
          <h1>Place Your Order</h1>
          <div className="order-breadcrumb">
            <a href="/">Home</a> <span>/</span> <span>Order</span>
          </div>
        </div>
      </section>

      <section className="order-section-split">
        <div className="order-left">
          <p className="order-small-heading">Hungry? Let's Order!</p>
          <h2 className="order-big-heading">
            Choose your favorite meals, sides, and drinks. Place your order and we’ll prepare it fresh for you!
          </h2>
          <p className="order-paragraph">
            Browse our menu, select your items, and fill in your details. Fast, fresh, and delicious!
          </p>
        </div>

        <div className="order-right">
          <h3>Select Your Items</h3>

          <select
            className="category-select"
            value={category}
        onChange={(e) => setCategory(e.target.value as Category)}
          >
            {Object.keys(data).map((cat) => (
              <option key={cat}>{cat}</option>
            ))}
          </select>

          <div className="items-grid">
            {data[category].map((item) => (
              <div
                key={item.name}
                className={`item-card ${order.find((i) => i.name === item.name) ? "active" : ""}`}
                onClick={() => toggleItem(item)}
              >
                <h4>{item.name}</h4>
                <span>₹{item.price}</span>
              </div>
            ))}
          </div>

          <div className="order-summary">
            <h3>Your Order</h3>
            {order.length === 0 && <p className="empty">No items selected</p>}

            {order.map((item) => (
              <div key={item.name} className="summary-row">
                <span>{item.name}</span>
                <span>
                  ₹{item.price} 
                  <button className="remove-btn" onClick={() => toggleItem(item)}>×</button>
                </span>
              </div>
            ))}

            <div className="total">
              <strong>Total</strong>
              <strong>₹{total}</strong>
            </div>

            {/* Formspree + CAPTCHA */}
            <form className="customer-form" onSubmit={handleSubmit}>
              <input type="text" name="name" placeholder="Your Name" required />
              <input type="tel" name="phone" placeholder="Phone Number" required />
              <textarea name="instructions" placeholder="Special instructions" />

              <div className="order-captcha">
                <ReCAPTCHA
                  sitekey="6LfX4FksAAAAAKISDQn6w4fJkwh5JWXSvsLmOzfI"
                  onChange={handleCaptchaChange}
                />
              </div>

              <button type="submit" className="order-cta-button">Place Order</button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
