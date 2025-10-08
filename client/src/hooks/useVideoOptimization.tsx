import { useState } from 'react';
import type { VideoOptimizationMode } from '@shared/schema';

export function useVideoOptimization() {
  const [optimizationMode, setOptimizationMode] = useState<VideoOptimizationMode>('none');

  const getOptimizationBadge = (mode: VideoOptimizationMode) => {
    switch (mode) {
      case 'none':
        return { text: 'No Optimization', className: 'badge-none' };
      case 'imagekit':
        return { text: 'ImageKit Optimized', className: 'badge-basic' };
      case 'hls':
        return { text: 'HLS Adaptive', className: 'badge-advanced' };
      default:
        return { text: 'No Optimization', className: 'badge-none' };
    }
  };

  const getOptimizationInfo = (mode: VideoOptimizationMode) => {
    switch (mode) {
      case 'none':
        return 'Video loads entire file - no optimization applied';
      case 'imagekit':
        return 'Optimized with WebM format and compression via ImageKit';
      case 'hls':
        return 'Adaptive Bitrate Streaming with HLS - adjusts quality based on network';
      default:
        return 'Video loads entire file - no optimization applied';
    }
  };

  return {
    optimizationMode,
    setOptimizationMode,
    getOptimizationBadge,
    getOptimizationInfo,
  };
}
