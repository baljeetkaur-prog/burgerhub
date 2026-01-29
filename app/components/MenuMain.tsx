import Link from "next/link";
import Image from "next/image";
import "./MenuMain.css"; 

const burgers = [
  {
    name: "Ultra Burger",
    price: 250,
    img: "/images/ultra_burger.png",
    desc: "A supreme delight stacked with juicy beef patties, fresh lettuce, ripe tomatoes, crispy pickles, and our signature special sauce – a true burger experience."
  },
  {
    name: "BBQ Burger",
    price: 230,
    img: "/images/bbq_burger.png",
    desc: "Smoky, tangy BBQ sauce draped over a tender beef patty, topped with melted cheddar, caramelized onions, and a hint of smoky flavor that bursts in every bite."
  },
  {
    name: "Triple Burger",
    price: 350,
    img: "/images/triple_burger.png",
    desc: "Three layers of succulent beef patties stacked high with extra cheese, crisp lettuce, and fresh tomatoes – a giant feast for burger lovers."
  },
  {
    name: "Buffalo Burger",
    price: 280,
    img: "/images/buffalo_burger.png",
    desc: "A spicy buffalo sauce-coated patty paired with crunchy lettuce and juicy tomatoes, finished with a creamy ranch dressing to balance the heat."
  },
  {
    name: "Bouffe Burger",
    price: 300,
    img: "/images/bouffe_burger.png",
    desc: "A gourmet burger crafted with premium beef, artisan cheese, fresh greens, and a rich sauce blend – perfect for foodies seeking bold flavors."
  },
  {
    name: "Chef's Burger",
    price: 270,
    img: "/images/chef_burger.png",
    desc: "Our chef’s signature creation: a juicy patty layered with caramelized onions, gourmet cheese, fresh lettuce, and a secret sauce for a truly unforgettable taste."
  },
  {
    name: "Grilled Burger",
    price: 240,
    img: "/images/grilled_burger.png",
    desc: "Perfectly grilled to smoky perfection, this burger combines a tender patty with crisp lettuce, fresh tomatoes, and a touch of creamy mayo."
  },
  {
    name: "Chicken Burger",
    price: 220,
    img: "/images/chicken_burger.png",
    desc: "Juicy grilled chicken breast topped with crunchy lettuce, ripe tomatoes, and creamy mayo, all served in a soft bun for a lighter yet delicious option."
  },
  {
    name: "Double Cheese Burger",
    price: 300,
    img: "/images/double_cheese_burger.png",
    desc: "Two layers of melted cheese hugging a hearty beef patty, finished with fresh veggies and a rich sauce – the ultimate cheese lover’s delight."
  },
  {
    name: "Junior Burger",
    price: 180,
    img: "/images/junior_burger.png",
    desc: "A perfectly sized burger for kids or light eaters, with a tender patty, fresh veggies, and just the right amount of sauce for a tasty, easy-to-enjoy meal."
  },
];
const sides = [
  {
    name: "French Fries",
    price: 120,
    img: "/images/french_fries.png",
    desc: "Golden, crispy fries seasoned to perfection – the ultimate classic side to pair with any burger."
  },
  {
    name: "Loaded Fries",
    price: 180,
    img: "/images/loaded_fries.png",
    desc: "Crispy fries topped with melted cheese, smoky bacon bits, jalapeños, and a drizzle of creamy sauce for a flavor explosion."
  },
  {
    name: "Onion Rings",
    price: 150,
    img: "/images/onion_rings.png",
    desc: "Crunchy, golden onion rings fried to perfection – a crispy and savory treat alongside your favorite burger."
  },
  {
    name: "Nuggets / Wings",
    price: 200,
    img: "/images/nuggets.png",
    desc: "Juicy chicken nuggets and wings coated with flavorful seasoning, perfect for sharing or enjoying solo."
  },
  {
    name: "Coleslaw",
    price: 100,
    img: "/images/coleslaw.png",
    desc: "Fresh, creamy coleslaw made with crisp cabbage, carrots, and a tangy dressing – a refreshing side to balance your meal."
  },
];
const drinks = [
  {
    name: "Soft Drinks",
    price: 80,
    img: "/images/soft_drinks.png",
    desc: "Refreshing carbonated beverages to quench your thirst and complement any meal."
  },
  {
    name: "Milkshakes",
    price: 150,
    img: "/images/milk_shakes.png",
    desc: "Creamy, rich milkshakes in classic flavors – chocolate, vanilla, or strawberry – perfect for dessert or a treat."
  },
  {
    name: "Iced Tea / Lemonade",
    price: 100,
    img: "/images/iced_tea.png",
    desc: "Cool, refreshing iced tea or freshly squeezed lemonade – ideal for a hot day."
  },
  {
    name: "Coffee",
    price: 120,
    img: "/images/coffee.png",
    desc: "Hot or cold, aromatic coffee made to perfection – energize your meal or enjoy a relaxing pause."
  },
];
const desserts = [
  {
    name: "Brownies",
    price: 150,
    img: "/images/brownies.png",
    desc: "Rich, fudgy chocolate brownies with a soft center – a chocolate lover's dream."
  },
  {
    name: "Ice Cream",
    price: 120,
    img: "/images/ice_creams.png",
    desc: "Creamy and cold ice cream available in classic flavors – vanilla, chocolate, and strawberry."
  },
  {
    name: "Cheesecake",
    price: 200,
    img: "/images/cheese_cake.png",
    desc: "Smooth, creamy cheesecake with a buttery crust – a perfect indulgent dessert."
  },
  {
    name: "Churros",
    price: 130,
    img: "/images/churros.png",
    desc: "Crispy, golden churros dusted with sugar and served with chocolate dipping sauce."
  },
];





export default function MenuMain() {
  return (
   <main className="menu-page">
      {/* Banner Section */}
      <section className="menumain-banner">
        <Image
          src="/images/menu-bg.jpg"
          alt="Menu Banner"
          fill
          priority
          className="menumain-bg"
        />
        <div className="menumain-overlay" />
        <div className="menumain-content">
          <h1>Our Menu</h1>
          <div className="menumain-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Menu</span>
          </div>
        </div>
      </section>

      {/* Burgers Section */}
      <section className="burgers-section">
        <h2>Burgers (Main Star)</h2>
        <p>Indulge in our mouth-watering burgers crafted for every craving.</p>

        <div className="burgers-grid">
          {burgers.map((burger, index) => (
            <div key={index} className="burger-card">
          <div className="burger-image">
<Image
  src={burger.img}
  alt={burger.name}
  fill
  style={{ objectFit: "cover" }}
  className="burger-img"
/>
</div>
              <div className="burger-info">
                <span className="burger-name">{burger.name}</span>
                <span className="burger-price">₹{burger.price}</span>
              </div>
              <hr className="burger-divider" />
              <p className="burger-desc">{burger.desc}</p>
            </div>
          ))}
        </div>
      </section>
<section className="menu-section">
  <h2>Sides</h2>
  <p>Perfect companions to make your burger experience even better.</p>

  <div className="burgers-grid"> {/* reuse the same grid layout */}
    {sides.map((side, index) => (
      <div key={index} className="burger-card">
        <div className="burger-image">
          <Image
            src={side.img}
            alt={side.name}
            fill
            style={{ objectFit: "cover" }}
            className="burger-img"
          />
        </div>
        <div className="burger-info">
          <span className="burger-name">{side.name}</span>
          <span className="burger-price">₹{side.price}</span>
        </div>
        <hr className="burger-divider" />
        <p className="burger-desc">{side.desc}</p>
      </div>
    ))}
  </div>
</section>
<section className="menu-section">
  <h2>Drinks</h2>
  <p>Simple, clean grouping of beverages to complete your meal.</p>

  <div className="burgers-grid"> {/* reuse the same grid layout */}
    {drinks.map((drink, index) => (
      <div key={index} className="burger-card">
        <div className="burger-image">
          <Image
            src={drink.img}
            alt={drink.name}
            fill
            style={{ objectFit: "cover" }}
            className="burger-img"
          />
        </div>
        <div className="burger-info">
          <span className="burger-name">{drink.name}</span>
          <span className="burger-price">₹{drink.price}</span>
        </div>
        <hr className="burger-divider" />
        <p className="burger-desc">{drink.desc}</p>
      </div>
    ))}
  </div>
</section>
<section className="menu-section">
  <h2>Desserts</h2>
  <p>Only a few items—kept tight and delicious for the perfect ending to your meal.</p>

  <div className="burgers-grid"> {/* reuse same grid layout */}
    {desserts.map((dessert, index) => (
      <div key={index} className="burger-card">
        <div className="burger-image">
          <Image
            src={dessert.img}
            alt={dessert.name}
            fill
            style={{ objectFit: "cover" }}
            className="burger-img"
          />
        </div>
        <div className="burger-info">
          <span className="burger-name">{dessert.name}</span>
          <span className="burger-price">₹{dessert.price}</span>
        </div>
        <hr className="burger-divider" />
        <p className="burger-desc">{dessert.desc}</p>
      </div>
    ))}
  </div>
</section>




    </main>
  );
}
