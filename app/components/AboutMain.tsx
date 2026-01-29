import Image from "next/image";
import "./AboutMain.css";
import Link from "next/link";

export default function AboutMain() {
  return (
    <main className="about-page">
      {/* Banner Section */}
      <section className="about-banner">
        <Image
          src="/images/menu-bg.jpg"
          alt="About Us Banner"
          fill
          className="about-bg"
        />
        <div className="about-overlay" />
        <div className="about-content">
          <h1>About Us</h1>
          <div className="about-breadcrumb">
            <a href="/">Home</a> <span>/</span> <span>About</span>
          </div>
        </div>
      </section>

      {/* Split About Section */}
      <section className="about-section-split">
        <div className="about-left">
          <p className="small-heading">We Are BurgerHub</p>
          <h2 className="big-heading">
            Passionate about crafting the juiciest burgers, we bring flavor and joy to every bite.
          </h2>
          <p className="about-paragraph">
            Welcome to BurgerHub, where love for burgers meets culinary excellence. At BurgerHub, we carefully select the freshest ingredients to create juicy, flavorful patties, perfectly toasted buns, and delicious toppings that satisfy every craving. Our chefs blend classic techniques with bold flavors to deliver an unforgettable burger experience. Whether you're here for a quick bite, a family meal, or a gourmet indulgence, BurgerHub is the destination for burger enthusiasts seeking quality, taste, and a warm, welcoming atmosphere. Join us and experience the ultimate burger adventure!
          </p>
        </div>

        <div className="about-right">
          <Image
            src="/images/burgerhub.png"
            alt="Burger Hub"
            width={500}
            height={500}
            style={{ objectFit: "cover"}}
          />
        </div>
      </section>

      {/* Full Width Image Section */}
      <section className="about-fullwidth-image">
        <Image
          src="/images/burger_hub.jpeg"
          alt="Our Ambiance"
          fill
          className="fullwidth-image"
          priority
        />
      </section>
      {/* BLACK INFO SECTION */}
<section className="about-black-section">
  <div className="about-black-container">

    {/* ROW 1 */}
    <div className="about-black-row">
      <div className="about-black-left">
        <p className="small-heading">OUR STORY</p>
        <h2 className="big-heading">Innovation in every burger we craft</h2>
      </div>

      <div className="about-black-right">
        <p>
          BurgerHub was born from a simple idea — to serve burgers that people
          genuinely crave. What started as a passion for bold flavors and perfectly
          grilled patties has grown into a destination for burger lovers. From our
          first kitchen to every plate we serve today, we continue to push boundaries
          while staying true to quality, freshness, and great taste.
        </p>
      </div>
    </div>

    {/* ROW 2 */}
    <div className="about-black-row">
      <div className="about-black-left">
        <p className="small-heading">OUR MISSION</p>
        <h2 className="big-heading">Crafting unforgettable burger experiences</h2>
      </div>

      <div className="about-black-right">
        <p>
          Our mission is to deliver burgers made with premium ingredients, bold
          combinations, and consistent quality. Every burger at BurgerHub is crafted
          with care — from juicy patties and fresh buns to signature sauces — ensuring
          every bite delivers satisfaction, comfort, and flavor.
        </p>
      </div>
    </div>

    {/* ROW 3 */}
    <div className="about-black-row">
      <div className="about-black-left">
        <p className="small-heading">OUR VISION</p>
        <h2 className="big-heading">Redefining the future of burgers</h2>
      </div>

      <div className="about-black-right">
        <p>
          We envision BurgerHub as a brand that sets new standards for burger culture.
          A place where creativity meets consistency, where innovation drives flavor,
          and where every guest feels at home. Our goal is to grow while staying true
          to what matters most — great burgers, great people, and great experiences.
        </p>
      </div>
    </div>

  </div>
</section>
{/* OWNER / CHEF SECTION */}
{/* OWNER / CHEF SECTION */}
<section className="about-chef-section">
  <div className="about-chef-container">

    {/* LEFT */}
    <div className="about-chef-left">
      <p className="chef-label">Master Chef</p>
      <h3 className="chef-name">Rohan Malhotra</h3>

      <div className="chef-image-main">
        <Image
          src="/images/owner_burgerhub.png"
          alt="Owner"
          width={1000}
          height={700}
        />
      </div>

      <p className="chef-footer-text">
        Feel the extraordinary love with our dishes. We have millions of flavors.
      </p>
    </div>

    {/* RIGHT */}
    <div className="about-chef-right">
      <p className="chef-label">BurgerHub Restaurant</p>

      <h2 className="chef-heading">
        Luxury restaurant, luxurious environment.
        Now it’s time to eat something special.
      </h2>

      <p className="chef-paragraph">
        A culinary haven where passion and flavors unite. With a commitment to
        exceptional dining experiences, we showcase the art of gastronomy through
        carefully crafted dishes using the finest ingredients. Immerse yourself
        in our warm ambiance, impeccable service, and diverse menu inspired by
        global cuisines. Join us as we invite you to indulge in a remarkable
        culinary journey that will leave you with unforgettable memories.
      </p>

      {/* TABLE IMAGE BELOW RIGHT SECTION */}
      <div className="chef-table-image">
        <Image
          src="/images/table.jpg"
          alt="Restaurant Table"
          width={1600}
          height={600}
        />
      </div>
    </div>

  </div>
</section>
{/* NUMBERS & CHEFS SECTION */}
<section className="about-numbers-chefs">
  <div className="numbers-chefs-container">

    {/* LEFT SIDE */}
    <div className="numbers-left">
      {/* Number 1 */}
    {/* Number 1 */}
<div className="number-block">
  {/* LEFT */}
  <div className="number-left">
    <h2 className="big-number">1200</h2>
    <p className="small-number" style={{ color: "#BB961F" }}>
      Kind Dishes & Drinks
    </p>
  </div>

  {/* RIGHT */}
  <p className="number-desc">
    Delightful dishes and refreshing drinks crafted with kindness.
  </p>
</div>

<div className="number-divider" />

{/* Number 2 */}
<div className="number-block">
  <div className="number-left">
    <h2 className="big-number">500</h2>
    <p className="small-number" style={{ color: "#BB961F" }}>
      Happy Customers
    </p>
  </div>

  <p className="number-desc">
    Thousands of happy customers enjoying our burgers daily.
  </p>
</div>

<div className="number-divider" />

{/* Number 3 */}
<div className="number-block">
  <div className="number-left">
    <h2 className="big-number">50</h2>
    <p className="small-number" style={{ color: "#BB961F" }}>
      Awards & Recognitions
    </p>
  </div>

  <p className="number-desc">
    Celebrating culinary excellence through awards and accolades.
  </p>
</div>


      {/* Image below numbers */}
      <div className="number-image">
        <Image
          src="/images/chef_cooking.jpg"
          alt="Chef Cooking"
          width={600}
          height={300}
        />
      </div>

      {/* Small footer text */}
      <p className="number-footer-text">Good times count in good restaurants.</p>
    </div>

    {/* RIGHT SIDE */}
    <div className="numbers-right">
      <p className="right-small-heading" style={{ color: "#BB961F" }}>Our Chefs</p>
      <h2 className="right-heading">The best chefs of the kitchen are always here. We never compromise with our service and quality.</h2>
      <p className="right-paragraph">
        Our talented chefs are the heart and soul of Bouffe, bringing their passion and expertise to every plate. With culinary artistry and innovation, they create extraordinary dishes that ignite the senses and elevate your dining experience.
      </p>

      {/* Chef images in circles */}
      <div className="chef-images-grid">
        {[
          { img: "/images/chef-1.png", name: "Chef Rohan", title: "Head Chef", exp: "23 years of experience and 6 years of international experience." },
          { img: "/images/chef-2.png", name: "Chef Aditi", title: "Sous Chef", exp: "15 years of experience and 3 years of international experience." },
          { img: "/images/chef-3.png", name: "Chef Sameer", title: "Pastry Chef", exp: "10 years of experience and 2 years of international experience." },
          { img: "/images/chef-4.png", name: "Chef Priya", title: "Grill Chef", exp: "5 years of experience and 6 months of international experience." },
        ].map((chef, idx) => (
          <div key={idx} className="chef-card">
            <Image
              src={chef.img}
              alt={chef.name}
              width={100}
              height={100}
              style={{ borderRadius: "50%" }}
            />
            <h4 className="chef-name">{chef.name}</h4>
            <p className="chef-title">{chef.title}</p>
            <p className="chef-exp">{chef.exp}</p>
          </div>
        ))}
      </div>

      {/* CTA Button */}
      <div className="cta-button-container">
      <Link href="/order">
  <button type="button" className="cta-button">
    Order Now
  </button>
</Link>
      </div>
    </div>

  </div>
</section>
{/* GALLERY SECTION */}
<section className="about-gallery-section">
  <div className="gallery-grid">
    {[
      "/images/gallery1.jpg",
      "/images/gallery2.jpeg",
      "/images/gallery3.jpeg",
      "/images/gallery4.jpg",
      "/images/gallery5.jpeg",
      "/images/gallery6.jpg",
    ].map((src, idx) => (
      <div key={idx} className="gallery-item">
        <Image
          src={src}
          alt={`Gallery ${idx + 1}`}
          fill
          style={{ objectFit: "cover" }}
        />
      </div>
    ))}
  </div>
</section>








    </main>
  );
}
