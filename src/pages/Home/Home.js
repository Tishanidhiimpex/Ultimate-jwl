import Hero from '../../sections/home/Hero/Hero';
import ShopByCategory from '../../sections/home/ShopByCategory/ShopByCategory';
import FeaturedProducts from '../../sections/home/FeaturedProducts/FeaturedProducts';
import ShopByShape from '../../sections/home/ShopByShape/ShopByShape';
import ShopByStyle from '../../sections/home/ShopByStyle/ShopByStyle';
import PromoBanner from '../../sections/home/PromoBanner/PromoBanner';
import WhyChooseUs from '../../sections/home/WhyChooseUs/WhyChooseUs';
import Testimonials from '../../sections/home/Testimonials/Testimonials';
import Newsletter from '../../sections/home/Newsletter/Newsletter';

export default function Home() {
  return (
    <>
      <Hero />
      <ShopByCategory />
      <ShopByShape />
      <FeaturedProducts />
      <ShopByStyle />
      <PromoBanner />
      <WhyChooseUs />
      <Testimonials />
      <Newsletter />
    </>
  );
}
