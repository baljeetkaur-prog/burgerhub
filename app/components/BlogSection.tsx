"use client";

import Image from "next/image";
import { FaUser } from "react-icons/fa";
import "./BlogSection.css";

const blogs = [
  {
    img: "/images/blog1.jpg",
    label: "Food",
    title: "The Art of Perfect Burgers",
    date: "Jan 20, 2026",
    description:
      "Discover the secrets behind creating the most flavorful and juicy burgers at home or in restaurants.",
  },
  {
    img: "/images/blog2.jpg",
    label: "Recipe",
    title: "5 Must-Try Burger Recipes",
    date: "Jan 22, 2026",
    description:
      "Step up your burger game with these five mouthwatering recipes, perfect for any occasion.",
  },
  {
    img: "/images/blog3.jpg",
    label: "Tips",
    title: "How to Grill Burgers Like a Pro",
    date: "Jan 25, 2026",
    description:
      "Learn the essential grilling tips that ensure your burgers are always juicy, flavorful, and perfectly cooked.",
  },
];

export default function BlogSection() {
  return (
    <section className="blog-section">
      <div className="container">
        <h2 className="blog-heading">Read Our Blogs</h2>

        <div className="blog-list">
          {blogs.map((blog, index) => (
            <div key={index} className="blog-item">
              <div className="blog-image-wrapper">
                <Image
                  src={blog.img}
                  alt={blog.title}
                  width={400}
                  height={250}
                  className="blog-image"
                />
                <span className="blog-label">{blog.label}</span>
              </div>

              <div className="blog-content">
                <h3 className="blog-title">{blog.title}</h3>

                <div className="blog-meta">
                  <span className="blog-date">{blog.date}</span>
                  <span className="blog-admin">
                    <FaUser className="admin-icon" /> Admin
                  </span>
                </div>

                <p className="blog-desc">{blog.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
