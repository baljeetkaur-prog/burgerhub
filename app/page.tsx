import BlogSection from "./components/BlogSection";
import Carousel from "./components/Carousel";
import FoodCategories from "./components/FoodCategories";
import HappyCustomer from "./components/HappyCustomer";
import Menu from "./components/Menu";
import Services from "./components/Services";
import VideoBurger from "./components/VideoBurger";

export default function Home() {
  return (
    <main>
      <Carousel />
      <Services />
      <FoodCategories />
      <Menu />
      <VideoBurger />
      <BlogSection />
      <HappyCustomer />
    </main>
  );
}
