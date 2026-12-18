import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import AnnouncementBar from '../AnnouncementBar/AnnouncementBar';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import CompareBar from '../CompareBar/CompareBar';

export default function Layout() {
  const { pathname } = useLocation();

  // Scroll to top on every route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <>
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
