import { Route, Routes } from 'react-router-dom';
import Layout from '../components/layout/Layout/Layout';
import Home from '../pages/Home/Home';
import Shop from '../pages/Shop/Shop';
import ProductDetail from '../pages/ProductDetail/ProductDetail';
import Account from '../pages/Account/Account';
import Checkout from '../pages/Checkout/Checkout';
import Cart from '../pages/Cart/Cart';
import Wishlist from '../pages/Wishlist/Wishlist';
import Compare from '../pages/Compare/Compare';
import OurStory from '../pages/OurStory/OurStory';
import TestimonialsPage from '../pages/Testimonials/Testimonials';
import Education from '../pages/Education/Education';
import PriceBeat from '../pages/PriceBeat/PriceBeat';
import NaturalDiamonds from '../pages/NaturalDiamonds/NaturalDiamonds';
import LabGrownDiamonds from '../pages/LabGrownDiamonds/LabGrownDiamonds';
import Journal from '../pages/Journal/Journal';
import JournalArticle from '../pages/Journal/JournalArticle';
import BookAppointment from '../pages/BookAppointment/BookAppointment';
import Contact from '../pages/Contact/Contact';
import NotFound from '../pages/NotFound/NotFound';
import Policy from '../pages/Policy/Policy';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="shop/:category" element={<Shop />} />
        <Route path="shop/:category/:type" element={<Shop />} />
        <Route path="ring-styles/:style" element={<Shop />} />
        <Route path="product/:slug" element={<ProductDetail />} />
        <Route path="account" element={<Account />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="cart" element={<Cart />} />
        <Route path="wishlist" element={<Wishlist />} />
        <Route path="compare" element={<Compare />} />
        <Route path="about" element={<OurStory />} />
        <Route path="our-story" element={<OurStory />} />
        <Route path="testimonials" element={<TestimonialsPage />} />
        <Route path="education" element={<Education />} />
        <Route path="price-beat-program" element={<PriceBeat />} />
        <Route path="natural-diamonds" element={<NaturalDiamonds />} />
        <Route path="lab-grown-diamonds" element={<LabGrownDiamonds />} />
        <Route path="journal" element={<Journal />} />
        <Route path="journal/:slug" element={<JournalArticle />} />
        <Route path="contact" element={<Contact />} />
        <Route path="book-an-appointment" element={<BookAppointment />} />
        <Route path="policies/:slug" element={<Policy />} />
        {/* The old site's address, so saved links still arrive */}
        <Route path="shipping-pickup-returns" element={<Policy slug="shipping-pickup" />} />
        <Route path="returns-exchanges" element={<Policy slug="returns-exchanges" />} />
        <Route path="privacy-policy" element={<Policy slug="privacy-policy" />} />
        <Route path="terms-and-conditions" element={<Policy slug="terms-and-conditions" />} />
        <Route path="diamond-standards" element={<Policy slug="diamond-standards" />} />
        <Route path="warranty-care-sizing" element={<Policy slug="warranty-care-sizing" />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
