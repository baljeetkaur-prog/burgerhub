"use client"

import Image from "next/image"
import "./Services.css"; 

export default function Services() {
  return (
    <section
      style={{
        backgroundImage: "url('/images/bg-image.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="container">  

        {/* ------------------- SERVICES ------------------- */}
        <div className="row align-items-start g-3">

          {/* SERVICE 1 */}
          <div className="col-lg-4">
            <div className="d-flex flex-column flex-lg-row align-items-start gap-3">
              <div className="service-icon-wrap">
                <Image
                  src="/images/service-1.png"
                  alt="Call Center"
                  width={70}
                  height={70}
                  className="service-icon"
                />
              </div>
              <div>
                <h6 className="service-subtitle">Call center</h6>
                <h4 className="service-title">
                  Good communication provides great success
                </h4>
              </div>
            </div>
            <p className="service-desc">
              Efficient and reliable call center services for seamless customer support.
            </p>
          </div>

          {/* SERVICE 2 */}
          <div className="col-lg-4">
            <div className="d-flex flex-column flex-lg-row align-items-start gap-3">
              <div className="service-icon-wrap">
                <Image
                  src="/images/service-2.png"
                  alt="Fast Service"
                  width={70}
                  height={70}
                  className="service-icon"
                />
              </div>
              <div>
                <h6 className="service-subtitle">Fast service</h6>
                <h4 className="service-title">
                  Customer’s experience is our highest priority
                </h4>
              </div>
            </div>
            <p className="service-desc">
              Experience quick and efficient service that ensures your food is served fresh and hot in no time.
            </p>
          </div>

          {/* SERVICE 3 */}
          <div className="col-lg-4">
            <div className="d-flex flex-column flex-lg-row align-items-start gap-3">
              <div className="service-icon-wrap">
                <Image
                  src="/images/service-3.png"
                  alt="Excellent Flavor"
                  width={70}
                  height={70}
                  className="service-icon"
                />
              </div>
              <div>
                <h6 className="service-subtitle">Excellent flavor</h6>
                <h4 className="service-title">
                  Discover the new taste of the burger
                </h4>
              </div>
            </div>
            <p className="service-desc">
              Delight your taste buds with our exceptional flavors that will leave you craving for more.
            </p>
          </div>

        </div>

        {/* ------------------- ENJOY BURGER SECTION ------------------- */}
        <div className="enjoy-section">
              <div className="container text-center">

          {/* Title */}
          <h5 className="enjoy-title">Enjoy your burger</h5>

          {/* Paragraph */}
          <p className="enjoy-desc">
            Our burgers presents a seasonal selection from our trusted farmers, foragers and hunters. The pleasure of a tasty burger on your plate.
          </p>

          {/* 3 Pointers */}
          <div className="row pointers-row mt-5 align-items-start justify-content-center">

            {/* Pointer 1 */}
            <div className="col-md-4 pointer-item d-flex flex-column flex-md-row align-items-start gap-3 mb-4">
              <div className="pointer-number-wrap">
                <span className="pointer-number">1</span>
              </div>
              <div className="pointer-text">
                <h6 className="pointer-title">Special Beef Meatballs</h6>
                <p className="pointer-desc">
                  Discover our signature beef meatballs, perfectly seasoned and crafted with a special blend of flavors for a truly unique culinary experience.
                </p>
              </div>
            </div>

            {/* Pointer 2 */}
            <div className="col-md-4 pointer-item d-flex flex-column flex-md-row align-items-start gap-3 mb-4 justify-content-center">
              <div className="pointer-number-wrap">
                <span className="pointer-number">2</span>
              </div>
              <div className="pointer-text">
                <h6 className="pointer-title">Best Cheddar Cheese</h6>
                <p className="pointer-desc">
                  Savor the extraordinary with our special beef meatballs, a tantalizing blend of flavors that will elevate your dining experience.
                </p>
              </div>
            </div>

            {/* Pointer 3 */}
            <div className="col-md-4 pointer-item d-flex flex-column flex-md-row align-items-start gap-3 mb-4 justify-content-end">
              <div className="pointer-number-wrap">
                <span className="pointer-number">3</span>
              </div>
              <div className="pointer-text">
                <h6 className="pointer-title">Homemade Burger Buns</h6>
                <p className="pointer-desc">
                  Taste the difference with our homemade burger buns, freshly baked to perfection for the ultimate burger indulgence.
                </p>
              </div>
            </div>

          </div>

          {/* Centered Image */}
          <div className="burger-map mt-5">
            <Image
              src="/images/burger-map.png"
              alt="Burger Map"
              width={1500}
              height={600}
            />
          </div>
          {/* ------------------- ADDITIONAL POINTERS ------------------- */}
<div className="row pointers-row mt-5 align-items-start justify-content-center">

  {/* Pointer 4 */}
  <div className="col-md-4 pointer-item d-flex flex-column flex-md-row align-items-start gap-3 mb-4">
    <div className="pointer-number-wrap">
      <span className="pointer-number">4</span>
    </div>
    <div className="pointer-text">
      <h6 className="pointer-title">Fresh & Organic Vegetables</h6>
      <p className="pointer-desc">
        Savor the goodness of fresh and organic vegetables, handpicked to add a healthy and vibrant touch to your favorite dishes.
      </p>
    </div>
  </div>

  {/* Pointer 5 */}
  <div className="col-md-4 pointer-item d-flex flex-column flex-md-row align-items-start gap-3 mb-4 justify-content-center">
    <div className="pointer-number-wrap">
      <span className="pointer-number">5</span>
    </div>
    <div className="pointer-text">
      <h6 className="pointer-title">Best Pickle Slices</h6>
      <p className="pointer-desc">
        Elevate your burger experience with our best pickle slices, delivering a perfect balance of tanginess and crunch in every bite.
      </p>
    </div>
  </div>

  {/* Pointer 6 */}
  <div className="col-md-4 pointer-item d-flex flex-column flex-md-row align-items-start gap-3 mb-4 justify-content-end">
    <div className="pointer-number-wrap">
      <span className="pointer-number">6</span>
    </div>
    <div className="pointer-text">
      <h6 className="pointer-title">Most Delicious Sauces</h6>
      <p className="pointer-desc">
        Immerse your taste buds in pure bliss with our most delicious sauces, perfectly crafted to complement and enhance every flavor sensation.
      </p>
    </div>
  </div>

</div>


        </div>
        </div>

      </div>
    </section>
  )
}
