export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div 
        className="absolute inset-0" 
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80&blur=10')",
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      ></div>
      <div className="absolute inset-0 bg-[#00000080]"></div>
      
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-12">
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            The World's Most Epic Road Trips
          </h1>
          <p className="text-lg sm:text-xl text-white/90 leading-relaxed">
            Discover breathtaking journeys across continents. From the vast Russian landscapes to scenic coastal drives, 
            experience the ultimate road trip adventures.
          </p>
        </div>
      </div>
    </section>
  );
}
