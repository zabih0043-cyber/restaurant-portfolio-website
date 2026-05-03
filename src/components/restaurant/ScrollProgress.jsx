import { useEffect, useState } from 'react';

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = (window.scrollY / totalHeight) * 100;
      setProgress(scrolled);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const glowIntensity = Math.min(progress / 70, 1);

  return (
    <div
      className="scroll-progress"
      style={{
        width: `${progress}%`,
        boxShadow: `0 0 ${10 + glowIntensity * 30}px rgba(212, 175, 55, ${0.3 + glowIntensity * 0.5})`,
      }}
    />
  );
}
