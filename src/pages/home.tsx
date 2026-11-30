import { useEffect } from 'react';
import { Layout } from '@/components/layout';
import { Hero, ReceptionInfo, Team, Services, Sustainability, News, Contact } from '@/components/sections';
import { useReveal, useSeo } from '@/lib/seo';

export default function Home() {
  useSeo('/');
  useReveal();
  useEffect(() => {
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, []);
  return (
    <Layout home>
      <Hero />
      <ReceptionInfo />
      <Team />
      <Services />
      <Sustainability />
      <News />
      <Contact />
    </Layout>
  );
}
