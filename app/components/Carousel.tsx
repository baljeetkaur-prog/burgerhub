"use client"

import Image from "next/image"
import "./Carousel.css"
import Link from "next/link";


export default function Carousel() {
  return (
    <section className="carousel-section">
      <div className="container carousel-content">

        {/* LEFT CONTENT */}
        <div className="carousel-left">
          <Image
            src="/images/burger-text.png"
            alt="Burger Text"
            width={480}
            height={200}
            className="burger-text-img"
          />

          <p className="carousel-desc">
            Welcome to Burger Hub, your ultimate burger destination! Indulge in
            mouthwatering creations crafted with premium ingredients and served
            with a side of unmatched flavor. Satisfaction guaranteed!
          </p>

         <Link href="/order">
  <button type="button" className="carousel-btn">
    Order Now
  </button>
</Link>
        </div>

        {/* RIGHT CONTENT */}
        <div className="carousel-right">
          {/* Top-right Text */}
          <p className="top-right-text">
            A good burger is the foundation of genuine happiness. Just good burger from fresh ingredients. Enjoy your burger.
          </p>

          {/* Arrow Top */}
          <Image
            src="/images/arrow-up.png"
            alt="Arrow Up"
            width={75}
            height={75}
            className="arrow arrow-up"
          />

          {/* Burger Image */}
          <Image
            src="/images/navbar-burger.png"
            alt="Burger"
            width={650}
            height={650}
            className="burger-img"
            priority
          />

     

          {/* Below Price Text */}
          <p className="below-price-text">
            The delicious burger that perfectly fits your lifestyle. Discover the new burger taste of the Burger Hub.
          </p>

          {/* Arrow Bottom */}
          <Image
            src="/images/arrow-down.png"
            alt="Arrow Down"
            width={75}
            height={75}
            className="arrow arrow-down"
          />
        </div>

      </div>

    </section>
  )
}
