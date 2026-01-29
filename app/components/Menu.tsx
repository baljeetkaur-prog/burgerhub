"use client";

import Image from "next/image";
import "./Menu.css";

const menuItems = [
  {
    img: "/images/burger1.jpg",
    name: "Ultra Burger",
    price: 250,
    desc: "A juicy classic stacked with fresh lettuce, ripe tomatoes, and our signature sauce."
  },
  {
    img: "/images/burger2.jpg",
    name: "Chef’s Burger",
    price: 270,
    desc: "Crafted by our chef with premium ingredients and a bold, rich flavor profile."
  },
  {
    img: "/images/burger3.jpg",
    name: "BBQ Burger",
    price: 230,
    desc: "Smoky BBQ sauce, caramelized onions, and a perfectly grilled patty."
  },
  {
    img: "/images/burger4.jpg",
    name: "Grilled Burger",
    price: 240,
    desc: "Flame-grilled to perfection for a smoky, mouthwatering bite."
  },
  {
    img: "/images/burger5.jpg",
    name: "Triple Burger",
    price: 350,
    desc: "Three juicy patties stacked high for the ultimate hunger crusher."
  },
  {
    img: "/images/burger6.jpg",
    name: "Chicken Burger",
    price: 220,
    desc: "Crispy chicken fillet with fresh veggies and creamy mayo."
  },
  {
    img: "/images/burger7.jpg",
    name: "Buffalo Burger",
    price: 280,
    desc: "Spicy buffalo sauce paired with tender meat for a fiery kick."
  },
  {
    img: "/images/burger8.jpg",
    name: "Double Cheese Burger",
    price: 300,
    desc: "Loaded with double cheese slices for extra gooey goodness."
  },
  {
    img: "/images/burger9.jpg",
    name: "Bouffe Burger",
    price: 300,
    desc: "A rich and indulgent burger packed with bold flavors and textures."
  },
  {
    img: "/images/burger1.jpg",
    name: "Junior Burger",
    price: 180,
    desc: "Perfectly sized for a light bite without compromising on taste."
  }
];



export default function Menu() {
  return (
    <section className="menu-section">
      <div className="container">

        {/* ===== TITLE ===== */}
        <div className="menu-heading text-center">
          <h5 className="menu-title">Our Menu</h5>
          <p className="menu-desc">
            A burger house to provide you with the best. Because we want you to taste something tastier.
          </p>
        </div>

        {/* ===== MENU LIST ===== */}
        <div className="menu-list">
          {menuItems.map((item, index) => (
            <div key={index} className="menu-item">

              {/* LEFT IMAGE */}
              <div className="menu-img">
                <Image
                  src={item.img}
                  alt={item.name}
                  width={120}
                  height={120}
                />
              </div>

              {/* RIGHT CONTENT */}
              <div className="menu-content">
                <div className="menu-top">
  <div className="menu-text">
  <div className="menu-heading-row">
    <h4 className="menu-name">{item.name}</h4>
  </div>

<p className="menu-item-desc">{item.desc}</p>
</div>



<div className="menu-prices">
  <span className="price">₹{item.price}</span>
</div>

                </div>

               
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
