import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import AnnouncementBar from '../AnnouncementBar/AnnouncementBar';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import CompareBar from '../CompareBar/CompareBar';
import ScrollProgress from '../../motion/ScrollProgress';
import { BackToTop } from '../../motion/HomeDelights';
import { CursorFollower, PageCurtain, RouteTransition, scrollToTop, useAutoReveal, useMagnetic, useSmoothScroll } from '../../motion/SiteMotion';

export default function Layout() {
  const { pathname } = useLocation();

  // Scroll to top on every route change
  useEffect(() => {
    scrollToTop(true);
  }, [pathname]);

  // Inner pages: headings, text, images and list items animate in as they scroll into view
  useAutoReveal(pathname);
  // Gliding scroll on desktop, and buttons/icons that lean toward the pointer
  useSmoothScroll();
  useMagnetic();

  return (
    <>
      {/* Brand intro curtain: only when the home page opens, not on every page change */}
      {pathname === '/' && <PageCurtain routeKey={pathname} />}
      {/* Every other page: gold loading bar sweeps across and the new page eases in */}
      <RouteTransition routeKey={pathname} />
      {/* Thin gold bar showing how far down the page you are (every page) */}
      <ScrollProgress />
      <CursorFollower />
      <AnnouncementBar />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <CompareBar />
      {/* Round back-to-top button with a gold progress ring (every page) */}
      <BackToTop />
    </>
  );
}
