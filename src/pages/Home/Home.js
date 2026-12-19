import Hero from '../../sections/home/Hero/Hero';
import PressMarquee from '../../sections/home/PressMarquee/PressMarquee';
import ShopByCategory from '../../sections/home/ShopByCategory/ShopByCategory';
import FeaturedProducts from '../../sections/home/FeaturedProducts/FeaturedProducts';
import ShopByShape from '../../sections/home/ShopByShape/ShopByShape';
import ShopByStyle from '../../sections/home/ShopByStyle/ShopByStyle';
import PromoBanner from '../../sections/home/PromoBanner/PromoBanner';
import WhyChooseUs from '../../sections/home/WhyChooseUs/WhyChooseUs';
import Testimonials from '../../sections/home/Testimonials/Testimonials';
import { HowItWorks, InstagramFeed, Transparency } from '../../sections/home/Transparency/Transparency';
import { BackToTop, GemDivider } from '../../components/motion/HomeDelights';

// The home page uses a dark theme so jewellery photographed on black blends into the page.
export default function Home() {
  return (
    <div className="theme-dark grain overflow-x-clip bg-noir text-white">
      {/* round back-to-top button with a gold progress ring, after the hero */}
      <BackToTop />

      <Hero />
      <PressMarquee />
      <ShopByCategory />
      <GemDivider />
      <ShopByShape />
      <FeaturedProducts />
      <GemDivider />
      <ShopByStyle />
      <PromoBanner />
      <HowItWorks />
      <GemDivider />
      <Transparency />
      <WhyChooseUs />
      <Testimonials />
      <InstagramFeed />
    </div>
  );
}
