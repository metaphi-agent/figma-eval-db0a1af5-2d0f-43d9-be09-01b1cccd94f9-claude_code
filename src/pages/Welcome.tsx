import React, { useState } from 'react';
import { Button } from '../components';

export function Welcome({ onComplete }: { onComplete: () => void }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: 'Welcome to Oker',
      subtitle: 'A curated space for home & living essentials',
      description: 'Discover unique pieces that transform your space into a sanctuary of style and comfort.'
    },
    {
      title: 'Discover your space effortlessly',
      subtitle: 'Shop by room, style, or brand',
      description: 'Browse through carefully selected collections designed to inspire your next home project.'
    },
    {
      title: 'Personalize your space',
      subtitle: 'Get recommendations tailored to your style',
      description: 'Tell us about your aesthetic preferences and we\'ll help you find the perfect pieces.'
    }
  ];

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onComplete();
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-accent-blush to-white-pure flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-8">
        {/* Hero Image Placeholder */}
        <div className="w-full max-w-md aspect-[4/3] bg-charcoal-10 rounded-2xl mb-8 flex items-center justify-center">
          <svg width="120" height="120" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke="currentColor" strokeWidth="1" className="text-charcoal-30"/>
            <polyline points="9 22 9 12 15 12 15 22" stroke="currentColor" strokeWidth="1" className="text-charcoal-30"/>
          </svg>
        </div>

        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold text-charcoal-500">
            {slides[currentSlide].title}
          </h1>
          <p className="text-lg font-semibold text-charcoal-100">
            {slides[currentSlide].subtitle}
          </p>
          <p className="text-base text-charcoal-50 max-w-sm">
            {slides[currentSlide].description}
          </p>
        </div>

        {/* Pagination Dots */}
        <div className="flex items-center gap-2 mt-8">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide
                  ? 'w-8 bg-charcoal-500'
                  : 'w-2 bg-charcoal-30'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="px-6 pb-8 space-y-3">
        <Button variant="primary" size="lg" fullWidth onClick={handleNext}>
          {currentSlide === slides.length - 1 ? 'Get Started' : 'Next'}
        </Button>
        {currentSlide < slides.length - 1 && (
          <button
            onClick={handleSkip}
            className="w-full text-center text-charcoal-50 py-3"
          >
            Skip
          </button>
        )}
      </div>
    </div>
  );
}
