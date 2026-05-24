import Navbar from "./components/layout/Navbar";
import HeroSection from "./components/sections/HeroSection";
import TrendingSection from "./components/sections/TrendingSection";
import ProductsSection from "./components/sections/ProductsSection";
import ReviewsSection from "./components/sections/ReviewsSection";
import BestSection from "./components/sections/BestSection";
import Footer from "./components/layout/Footer";

export default function App() {
  return (
    <div
      className="
    min-h-screen
    overflow-hidden
    bg-[radial-gradient(circle_at_top,#16351A_0%,#0B1D0B_45%,#071207_100%)]
    text-white
    relative
  "
    >
      <Navbar />

      <HeroSection />

      <TrendingSection />

      <ProductsSection />

      <ReviewsSection />

      <BestSection />

      <Footer />
    </div>
  );
}
