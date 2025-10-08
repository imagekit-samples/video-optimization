import { Video } from '@imagekit/react';

interface ImageKitVideoProps {
  src: string;
  poster?: string;
  transformation?: Array<Record<string, string | number>>;
  className?: string;
  preload?: 'auto' | 'metadata' | 'none';
  autoplay?: boolean;
  muted?: boolean;
  controls?: boolean;
}

export function ImageKitVideo({
  src,
  poster,
  transformation = [],
  className = '',
  autoplay = true,
  muted = true,
  controls = true,
  preload = 'auto'
}: ImageKitVideoProps) {
  // Extract urlEndpoint and path from full URL
  const getUrlParts = (fullUrl: string) => {
    try {
      const url = new URL(fullUrl);
      const urlEndpoint = `${url.protocol}//${url.host}`;
      const path = url.pathname;
      return { urlEndpoint, path };
    } catch {
      // If not a valid URL, treat as relative path
      return { urlEndpoint: '', path: fullUrl };
    }
  };

  return (
    <div className={className}>
      <div className="video-container" data-testid="imagekit-video-container">
        <Video
          urlEndpoint="https://ik.imagekit.io/ikmedia/"
          src={src}
          transformation={transformation}
          controls={controls}
          preload={preload}
          autoPlay={autoplay}
          muted={muted}
          poster={poster}
          data-testid="imagekit-video-player"
        />
      </div>
    </div>
  );
}
