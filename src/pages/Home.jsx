import ScrollProgress from '../components/restaurant/ScrollProgress';
import Header from '../components/restaurant/Header';
import Hero from '../components/restaurant/Hero';
import About from '../components/restaurant/About';
import FoodFeature from '../components/restaurant/FoodFeature';
import MenuPreview from '../components/restaurant/MenuPreview';
import CocktailFeature from '../components/restaurant/CocktailFeature';
import Gallery from '../components/restaurant/Gallery';
import Events from '../components/restaurant/Events';
import Reservation from '../components/restaurant/Reservation';
import Visit from '../components/restaurant/Visit';
import Footer from '../components/restaurant/Footer';
import MobileCTA from '../components/restaurant/MobileCTA';

export default function Home() {
  return (
    <div className="film-grain bg-obsidian text-champagne min-h-screen">
      <ScrollProgress />
      <Header />
      <Hero />
      <About />
      <FoodFeature />
      <MenuPreview />
      <CocktailFeature />
      <Gallery />
      <Events />
      <Reservation />
      <Visit />
      <Footer />
      <MobileCTA />
    </div>
  );
}
