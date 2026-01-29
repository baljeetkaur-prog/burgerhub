"use client";

import Image from "next/image";
import "./FoodCategories.css";

const foodItems = [
  {
    img: "/images/item1.jpg",
    title: "Sandwiches",
    desc: "Indulge in our scrumptious sandwiches, packed with a symphony of flavors and textures that will satisfy your cravings.",
  },
  {
    img: "/images/item2.jpg",
    title: "Burgers",
    desc: "Sink your teeth into our mouthwatering burgers, crafted with premium ingredients and served with a side of pure satisfaction.",
  },
  {
    img: "/images/item3.jpg",
    title: "Nuggets",
    desc: "Experience crispy and flavorful nuggets, made from tender and juicy meat, for a delightful snack that will leave you wanting more.",
  },
  {
    img: "/images/item4.jpg",
    title: "Kids",
    desc: "Delight your little ones with our specially crafted meals and treats, ensuring a tasty and enjoyable dining experience for kids of all ages.",
  },
  {
    img: "/images/item5.png",
    title: "Salads",
    desc: "Discover the refreshing goodness of our salads, bursting with vibrant flavors and nutritious ingredients for a wholesome dining experience.",
  },
];

export default function FoodCategories() {
  return (
    <section className="food-categories">
      <div className="container">

        {/* GRID */}
        <div className="food-grid">

          {foodItems.map((item, index) => (
            <div key={index} className="food-item">
              <Image
                src={item.img}
                alt={item.title}
                width={600}
                height={400}
                className="food-image"
              />
              <div className="food-overlay">
                <h4 className="food-title">{item.title}</h4>
                <p className="food-desc">{item.desc}</p>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
