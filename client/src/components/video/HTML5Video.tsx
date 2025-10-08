interface HTML5VideoProps {
  src: string;
  poster?: string;
  preload?: 'auto' | 'metadata' | 'none';
  autoplay?: boolean;
  muted?: boolean;
  controls?: boolean;
  className?: string;
}

export function HTML5Video({
  src,
  poster,
  preload = 'auto',
  autoplay = true,
  muted = true,
  controls = true,
  className = '',
}: HTML5VideoProps) {
  return (
    <div className={className}>
      <div className="video-container" data-testid="plain-video-container">
        <video
          controls={controls}
          poster={poster}
          preload={preload}
          autoPlay={autoplay}
          muted={muted}
          data-testid="plain-video-player"
        >
          <source src={`https://d1o2glsg6m692z.cloudfront.net/${src}`} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
    </div>
  );
}
