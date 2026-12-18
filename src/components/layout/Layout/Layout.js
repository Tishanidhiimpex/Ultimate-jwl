import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import AnnouncementBar from '../AnnouncementBar/AnnouncementBar';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import CompareBar from '../CompareBar/CompareBar';
import { CursorFollower, PageCurtain, scrollToTop, useAutoReveal, useMagnetic, useSmoothScroll } from '../../motion/SiteMotion';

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
      <CursorFollower />
      <AnnouncementBar />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <CompareBar />
    </>
  );
}
