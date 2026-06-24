import { unstable_setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import SignatureDishes from '@/components/SignatureDishes';
import Menu from '@/components/Menu';
import CheeseShop from '@/components/CheeseShop';
import Breakfast from '@/components/Breakfast';
import WineDrinks from '@/components/WineDrinks';
import KidsMenu from '@/components/KidsMenu';
import Gallery from '@/components/Gallery';
import Faq from '@/components/Faq';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function HomePage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <SignatureDishes />
        <Menu />
        <CheeseShop />
        <Breakfast />
        <WineDrinks />
        <KidsMenu />
        <Gallery />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
