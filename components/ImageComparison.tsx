import React, { useState, useRef, useEffect, useCallback } from 'react';

interface ImageComparisonProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
}

const ImageComparison: React.FC<ImageComparisonProps> = ({
  beforeImage,
  afterImage,
  beforeLabel = "Original",
  afterLabel = "Retrofit"
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isResizing, setIsResizing] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const startResizing = useCallback(() => setIsResizing(true), []);
  const stopResizing = useCallback(() => setIsResizing(false), []);

  const handleMove = useCallback((clientX: number) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
      const percent = (x / rect.width) * 100;
      setSliderPosition(percent);
    }
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isResizing) handleMove(e.clientX);
    };
    const handleTouchMove = (e: TouchEvent) => {
      if (isResizing) handleMove(e.touches[0].clientX);
    };

    if (isResizing) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', stopResizing);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', stopResizing);
    };

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', stopResizing);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', stopResizing);
    };
  }, [isResizing, handleMove, stopResizing]);

  const handleContainerMouseDown = (e: React.MouseEvent) => {
    handleMove(e.clientX);
    startResizing();
  };
  
  const handleContainerTouchStart = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
    startResizing();
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full select-none rounded-xl overflow-hidden cursor-col-resize group shadow-xl ring-1 ring-stone-900/5 bg-stone-100"
      onMouseDown={handleContainerMouseDown}
      onTouchStart={handleContainerTouchStart}
    >
        {/* 
          Hidden copy of the Before Image to set the container height 
          based on the image's intrinsic aspect ratio.
        */}
        <img 
            src={beforeImage} 
            alt="spacer" 
            className="w-full h-auto opacity-0 pointer-events-none block" 
        />

        {/* Background: Retrofit (After) */}
        <div className="absolute inset-0 w-full h-full">
            <img 
                src={afterImage} 
                alt="Retrofit" 
                className="w-full h-full object-fill"
                draggable={false}
            />
            <div className="absolute top-4 right-4 bg-stone-900/70 text-white text-xs font-bold px-3 py-1.5 rounded-full backdrop-blur-md z-10 pointer-events-none shadow-sm uppercase tracking-wider">
                {afterLabel}
            </div>
        </div>

        {/* Foreground: Original (Before) - Clipped */}
        <div 
            className="absolute inset-0 w-full h-full overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
            <img 
                src={beforeImage} 
                alt="Original" 
                className="w-full h-full object-fill"
                draggable={false}
            />
            <div className="absolute top-4 left-4 bg-stone-900/70 text-white text-xs font-bold px-3 py-1.5 rounded-full backdrop-blur-md z-10 pointer-events-none shadow-sm uppercase tracking-wider">
                {beforeLabel}
            </div>
        </div>

        {/* Slider Handle */}
        <div 
            className="absolute top-0 bottom-0 w-1 bg-white cursor-col-resize z-20 shadow-[0_0_15px_rgba(0,0,0,0.5)]"
            style={{ left: `${sliderPosition}%` }}
        >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-stone-600 hover:scale-110 hover:text-stone-900 transition-all border border-stone-200">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 15L12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9" />
                </svg>
            </div>
        </div>
    </div>
  );
};

export default ImageComparison;