import React, { useRef, useEffect, useState } from 'react';

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  threshold?: number;
  direction?: 'up' | 'left' | 'right' | 'none';
}

export const FadeIn: React.FC<FadeInProps> = ({ 
  children, 
  delay = 0, 
  className = '',
  threshold = 0.15,
  direction = 'up'
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      });
    }, { 
      threshold: threshold, 
      rootMargin: "0px 0px -50px 0px" 
    });

    const currentRef = domRef.current;
    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [threshold]);

  const getTransform = () => {
    if (isVisible) return 'translate(0, 0)';
    switch (direction) {
      case 'up': return 'translateY(40px)';
      case 'left': return 'translateX(-50px)';
      case 'right': return 'translateX(50px)';
      case 'none': return 'translate(0, 0)';
      default: return 'translateY(40px)';
    }
  };

  return (
    <div
      ref={domRef}
      className={`transition-all duration-[800ms] cubic-bezier(0.16, 1, 0.3, 1) ${className}`}
      style={{ 
        transitionDelay: `${isVisible ? delay : 0}ms`,
        opacity: isVisible ? 1 : 0,
        transform: getTransform(),
        filter: isVisible ? 'blur(0px)' : 'blur(8px)',
      }}
    >
      {children}
    </div>
  );
};
