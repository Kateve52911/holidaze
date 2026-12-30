import heroImage from '@/assets/images/hero_hans-bQTVoJHrkO0-unsplash.jpg';
import HeroSearch from '../search/HeroSearch';

export default function Hero() {
  return (
    <section className="relative">
      <div className="relative overflow-hidden h-78 lg:h-98 rounded-md">
        <img
          src={heroImage}
          alt=""
          className="absolute top-0 left-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-foreground/30"></div>
        <div className="relative h-full flex flex-col items-center justify-center w-full p-2">
          <h1 className="text-background">Slow down. Stay awhile.</h1>
        </div>
      </div>
      <div className="mt-4 lg:mt-0 w-full px-4 lg:absolute lg:inset-x-0 lg:bottom-6">
        <HeroSearch />
      </div>
    </section>
  );
}
