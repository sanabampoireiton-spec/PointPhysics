import React from 'react';
import { useInView } from 'react-intersection-observer';

const ScrollAnimationWrapper = ({ children, delay = 0 }) => {
  // useInView is a hook that gives us two things:
  // 1. ref: A "sensor" we attach to our element.
  // 2. inView: A boolean (true/false) that tells us if the element is on screen.
  const { ref, inView } = useInView({
    triggerOnce: true, // The animation will only happen once
    threshold: 0.1,    // Trigger animation when 10% of the element is visible
  });

  return (
    <div
      ref={ref}
      // This is where the magic happens with Tailwind CSS classes:
      // - We set a transition duration and an optional delay.
      // - If `inView` is true, we make it fully visible (opacity-100) and move it to its original position (translate-y-0).
      // - If `inView` is false, it's invisible (opacity-0) and slightly moved down (translate-y-10).
      className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default ScrollAnimationWrapper;