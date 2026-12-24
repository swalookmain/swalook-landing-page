'use client';

import { usePathname } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CallButton from '@/components/CallButton';
import WhatsAppButton from '@/components/WhatsAppButton';
import SiteSearch from '@/components/search/SiteSearch';
import Toaster from '@/components/Toaster';

export default function SiteChrome({ children }) {
  const pathname = usePathname() || '';
  const isAdsPage =
    pathname === '/salon-software' || pathname.startsWith('/salon-software/');

  return (
    <>
      {!isAdsPage && <Navbar />}
      <main className={isAdsPage ? 'adsLanding' : undefined}>{children}</main>
      {!isAdsPage && <Footer />}
      {/* Ads page already has Call / WhatsApp in the header — avoid duplicate FAB */}
      {!isAdsPage && <CallButton />}
      {!isAdsPage && <WhatsAppButton />}
      {/* The ads page keeps its visitors on one page: no site search there */}
      {!isAdsPage && <SiteSearch />}
      <Toaster />
    </>
  );
}
