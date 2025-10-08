import type { RoadTrip } from '@shared/schema';
import { HTML5Video } from './video/HTML5Video';
import { MapPin, Route, Clock } from 'lucide-react';
import { Image } from '@imagekit/react';

interface RoadTripCardProps {
  trip: RoadTrip;
}

export function RoadTripCard({ trip }: RoadTripCardProps) {
  const renderMedia = () => {
    if (trip.mediaType === 'video') {
      return (
        <HTML5Video
          src={trip.mediaUrl}
          poster={trip.poster}
          className="mb-6"
        />
      );
    }

    return (
      <Image
        urlEndpoint='https://ik.imagekit.io/ikmedia'
        src={trip.mediaUrl}
        alt={`${trip.title} scenic view`}
        className="w-full h-80 object-cover rounded-lg mb-6"
        data-testid={`image-${trip.id}`}
      />
    );

  };

  return (
    <div className="mb-16 bg-card rounded-xl shadow-lg overflow-hidden border border-border card-hover" data-testid={`road-trip-card-${trip.id}`}>
      <div className="p-6 sm:p-8">
        <div className="mb-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2" data-testid={`trip-title-${trip.id}`}>
            {trip.id}. {trip.title}
          </h2>
          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              {trip.location}
            </span>
            <span className="flex items-center gap-1">
              <Route className="w-4 h-4" />
              {trip.distance}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {trip.duration}
            </span>
          </div>
        </div>

        {renderMedia()}

        <div className="prose">
          <h3>{trip.description}</h3>
          {trip.content.split('\n\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
          <div className="flex flex-wrap gap-2 mt-6">
            {trip.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-sm"
                data-testid={`tag-${tag.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
