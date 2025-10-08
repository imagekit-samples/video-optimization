import { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { HeroSection } from '@/components/HeroSection';
import { RoadTripCard } from '@/components/RoadTripCard';
import { Button } from '@/components/ui/button';
import { Clipboard, Share2 } from 'lucide-react';
import roadTripsData from '@/data/roadTrips.json';
import type { RoadTrip } from '@shared/schema';

export default function Home() {
  const [roadTrips] = useState<RoadTrip[]>(roadTripsData as RoadTrip[]);

  return (
    <div className="min-h-screen w-full">
      <Header />
      <HeroSection />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <article className="max-w-4xl mx-auto">
          {/* Article Introduction */}
          {/* <div className="prose mb-12">
            <p className="text-lg text-muted-foreground">
              There's something magical about the open road—the freedom to explore, the changing landscapes, 
              and the unexpected adventures that await around every bend. We've curated a collection of the 
              world's most spectacular road trips that promise unforgettable experiences, from arctic tundras 
              to sun-soaked coastlines.
            </p>
          </div> */}
          
          {/* Road Trip Cards */}
          {roadTrips.map((trip) => (
            <RoadTripCard 
              key={trip.id}
              trip={trip}
            />
          ))}
          
          {/* Conclusion Section */}
          <div className="mt-16 p-8 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl border border-border">
            <h2 className="text-2xl font-bold text-foreground mb-4">Start Your Adventure</h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              These epic road trips represent just a fraction of the world's incredible driving routes. Each 
              journey offers unique experiences, unforgettable sights, and the freedom to explore at your own 
              pace. Whether you're drawn to coastal drives, mountain passes, or cross-continental expeditions, 
              there's a road trip waiting to become your next great adventure.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="inline-flex items-center justify-center gap-2" data-testid="button-plan-trip">
                <Clipboard className="w-5 h-5" />
                Plan Your Trip
              </Button>
              <Button variant="outline" className="inline-flex items-center justify-center gap-2" data-testid="button-share-article">
                <Share2 className="w-5 h-5" />
                Share Article
              </Button>
            </div>
          </div>
        </article>
      </main>
      
      <Footer />
    </div>
  );
}
