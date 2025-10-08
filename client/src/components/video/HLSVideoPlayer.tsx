import { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

interface HLSVideoPlayerProps {
  src: string;
  poster?: string;
  className?: string;
  lazyLoad?: boolean;
  autoPause?: boolean;
  representations?: string;
}

export function HLSVideoPlayer({
  src,
  poster,
  className = '',
  lazyLoad = true,
  autoPause = true,
  representations = "360_480_720_1080"
}: HLSVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const isInitializedRef = useRef(false);
  const wasPlayingRef = useRef(false);
  const [isLoaded, setIsLoaded] = useState(false);
  
  const { isIntersecting, elementRef } = useIntersectionObserver({
    threshold: 0.5,
    rootMargin: '100px'
  });

  const manifestUrl = `https://ik.imagekit.io/ikmedia/${src}/ik-master.m3u8?tr=sr-${representations}`;

  useEffect(() => {
    const shouldInitialize = (isIntersecting || !lazyLoad) && !isInitializedRef.current;
    
    if (!shouldInitialize) return;

    const loadHLS = async () => {
      const video = videoRef.current;
      if (!video) return;

      isInitializedRef.current = true;

      if (Hls.isSupported()) {
        const hls = new Hls({
          capLevelToPlayerSize: true, //cap highest representation loaded
          maxDevicePixelRatio: 2,
          maxBufferLength: 10, //5 seconds
          maxBufferSize: 1*1024*1024, //1MB
        });

        hlsRef.current = hls;

        hls.loadSource(manifestUrl);
        hls.attachMedia(video);

        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          setIsLoaded(true);
          console.log('HLS manifest loaded successfully');
        });

        hls.on(Hls.Events.ERROR, (event, data) => {
          if (data.fatal) {
            switch (data.type) {
              case Hls.ErrorTypes.NETWORK_ERROR:
                console.error('Network error encountered, trying to recover');
                hls.startLoad();
                break;
              case Hls.ErrorTypes.MEDIA_ERROR:
                console.error('Media error encountered, trying to recover');
                hls.recoverMediaError();
                break;
              default:
                console.error('Fatal error, cannot recover', data);
                hls.destroy();
                break;
            }
          }
        });
      } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = manifestUrl;
        setIsLoaded(true);
        console.log('HLS natively supported, using native playback');
      } else {
        console.error('HLS is not supported in this browser');
      }
    };

    loadHLS();
  }, [manifestUrl, isIntersecting, lazyLoad]);

  useEffect(() => {
    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
      isInitializedRef.current = false;
    };
  }, [manifestUrl]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !autoPause || !isInitializedRef.current) return;

    if (!isIntersecting && !video.paused) {
      wasPlayingRef.current = true;
      video.pause();
    } else if (isIntersecting && wasPlayingRef.current) {
      wasPlayingRef.current = false;
      video.play().catch(err => {
        console.log('Auto-play failed:', err);
      });
    }
  }, [isIntersecting, autoPause]);

  return (
    <div ref={elementRef} className={className}>
      <div className="video-container" data-testid="hls-video-container">
        <video
          ref={videoRef}
          controls
          poster={poster}
          preload="none"
          data-testid="hls-video-player"
          autoPlay muted
        >
          Your browser does not support HLS video playback.
        </video>
      </div>
    </div>
  );
}
