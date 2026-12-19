import Hero from '../../sections/home/Hero/Hero';
import PromiseMarquee from '../../sections/home/PromiseMarquee/PromiseMarquee';
import ShopByCategory from '../../sections/home/ShopByCategory/ShopByCategory';
import FeaturedProducts from '../../sections/home/FeaturedProducts/FeaturedProducts';
import ShopByShape from '../../sections/home/ShopByShape/ShopByShape';
import ShopByStyle from '../../sections/home/ShopByStyle/ShopByStyle';
import PromoBanner from '../../sections/home/PromoBanner/PromoBanner';
import WhyChooseUs from '../../sections/home/WhyChooseUs/WhyChooseUs';
import Testimonials from '../../sections/home/Testimonials/Testimonials';
import { HowItWorks, InstagramFeed, Transparency } from '../../sections/home/Transparency/Transparency';
import { FloatingBook, GemDivider } from '../../components/motion/HomeDelights';

// The home page uses a dark theme so jewellery photographed on black blends into the page.
export default function Home() {
  return (
    <div className="theme-dark grain overflow-x-clip bg-noir text-white">
      {/* a "Book a visit" pill that slides in after the hero */}
      <FloatingBook />

      <Hero />
      <PromiseMarquee />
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
