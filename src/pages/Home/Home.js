import ScrollProgress from '../../components/motion/ScrollProgress';
import Hero from '../../sections/home/Hero/Hero';
import PromiseMarquee from '../../sections/home/PromiseMarquee/PromiseMarquee';
import ShopByCategory from '../../sections/home/ShopByCategory/ShopByCategory';
import FeaturedProducts from '../../sections/home/FeaturedProducts/FeaturedProducts';
import ShopByShape from '../../sections/home/ShopByShape/ShopByShape';
import ShopByStyle from '../../sections/home/ShopByStyle/ShopByStyle';
import PromoBanner from '../../sections/home/PromoBanner/PromoBanner';
import WhyChooseUs from '../../sections/home/WhyChooseUs/WhyChooseUs';
import Testimonials from '../../sections/home/Testimonials/Testimonials';
import Newsletter from '../../sections/home/Newsletter/Newsletter';
import { HowItWorks, InstagramFeed, Transparency } from '../../sections/home/Transparency/Transparency';

// The home page uses a dark theme so jewellery photographed on black blends into the page.
export default function Home() {
  return (
    <div className="theme-dark grain overflow-x-clip bg-noir text-white">
      <ScrollProgress />
      <Hero />
      <PromiseMarquee />
      <ShopByCategory />
      <ShopByShape />
      <FeaturedProducts />
      <ShopByStyle />
      <PromoBanner />
      <HowItWorks />
      <Transparency />
      <WhyChooseUs />
      <Testimonials />
      <InstagramFeed />
      <Newsletter />
    </div>
  );
}
