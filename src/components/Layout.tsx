import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navigation from "./Navigation";
import Footer from "./Footer";

const Layout = () => {
    const location = useLocation();
    // Don't show the standard header/footer on certain marketing landing pages or admin pages
    // Note: Most of these are already outside this exact layout in App.tsx, but this is an extra safety measure.
    const isNoHeaderFooterRoute = location.pathname.startsWith('/admin') ||
        ['/ad/end-of-lease-cleaning', '/regular-cleaning', '/deep-cleaning', '/booking-confirmed', '/thank-you'].includes(location.pathname);

    if (isNoHeaderFooterRoute) {
        return <Outlet />;
    }

    // Pages whose hero has a full-bleed dark background — navbar starts transparent
    const transparentNavRoutes = [
        '/',
        '/about',
        '/contact',
        '/pricing',
        '/services/residential',
        '/services/commercial',
        '/services/deep-cleaning',
        '/services/window-cleaning',
        '/services/carpet',
        '/services/pressure-washing',
        '/services/tile-grout',
        '/services/end-of-lease',
        '/services/solar-panel',
    ];
    const isHomePage = transparentNavRoutes.includes(location.pathname) || location.pathname.startsWith('/blog');

    return (
        <div className="flex flex-col min-h-screen">
            <Navigation isTransparent={isHomePage} />
            <main className="flex-grow">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default Layout;
