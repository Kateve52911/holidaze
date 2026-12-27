import heroImage from '@/assets/images/hero_hans-bQTVoJHrkO0-unsplash.jpg';

export default function Hero() {
  return (
    <section className="relative rounded-md overflow-hidden h-78 lg:h-98 mx-10">
      <img
        src={heroImage}
        alt=""
        className="absolute top-0 left-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-foreground/30"></div>
      <div className="relative h-full flex flex-col items-center justify-center w-full p-2">
        <h1 className="text-background">Slow down. Stay awhile.</h1>
      </div>
    </section>
  );
}
