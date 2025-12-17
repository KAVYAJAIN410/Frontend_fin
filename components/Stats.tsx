"use client"

import { stats } from "../app/constants";
import { useState, useEffect, useRef } from 'react';

const Stats = () => {
  const [animatedValues, setAnimatedValues] = useState<{ [key: string]: number }>({});
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          animateNumbers();
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  const animateNumbers = () => {
    stats.forEach((stat) => {
      const targetValue = parseInt(stat.value.replace(/[^\d]/g, ''));
      const duration = 2000;
      const increment = targetValue / (duration / 16);
      let currentValue = 0;

      const timer = setInterval(() => {
        currentValue += increment;
        if (currentValue >= targetValue) {
          currentValue = targetValue;
          clearInterval(timer);
        }
        setAnimatedValues(prev => ({
          ...prev,
          [stat.id]: Math.floor(currentValue)
        }));
      }, 16);
    });
  };

  const formatValue = (originalValue: string, animatedValue: number | undefined) => {
    if (animatedValue === undefined) return originalValue;
    const suffix = originalValue.replace(/[\d]/g, '').replace(/[+]/g, '');
    const hasPlus = originalValue.includes('+');
    return `${animatedValue}${hasPlus ? '+' : ''}${suffix}`;
  };

  return (
    <section
      ref={sectionRef}
      className="flex flex-row flex-wrap justify-center items-center w-full sm:mb-24 mb-12 gap-8"
    >
      {stats.map((stat, index) => (
        <div
          key={stat.id}
          className="flex flex-col items-center justify-center"
        >
          <h4 className="font-inter font-semibold text-4xl sm:text-5xl text-white mb-2">
            {formatValue(stat.value, animatedValues[stat.id])}
          </h4>
          <p className="font-inter font-normal text-sm sm:text-base text-white/60 uppercase tracking-wider">
            {stat.title}
          </p>
        </div>
      ))}
    </section>
  );
};
export default Stats;
