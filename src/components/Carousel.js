// src/components/Carousel.js
import React, { useEffect, useState } from "react";

const slides = [
  { title: "New Spring Collection", subtitle: "Discover new trends" },
  { title: "Premium Sale", subtitle: "Up to 30% OFF" },
];

const Carousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setCurrentSlide((prev) => (prev + 1) % slides.length),
      5000
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-96 flex items-center justify-center bg-blue-700 text-white">
      <h1 className="text-5xl font-bold">{slides[currentSlide].title}</h1>
    </div>
  );
};

export default Carousel;
