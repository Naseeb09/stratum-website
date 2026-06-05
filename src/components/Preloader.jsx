import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const words = ["STRATUM", "SS26", "SYNTHETIC", "STRATUM"];

export default function Preloader({ onComplete }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index === words.length - 1) {
      setTimeout(() => onComplete(), 800);
      return;
    }
    const timer = setTimeout(() => setIndex(prev => prev + 1), 400);
    return () => clearTimeout(timer);
  }, [index, onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ 
        clipPath: 'inset(50% 0 50% 0)',
        transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        backgroundColor: 'var(--accent)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#FFFFFF',
        overflow: 'hidden'
      }}
    >
      <motion.div
        key={index}
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -50, opacity: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        style={{
          fontSize: 'clamp(4rem, 12vw, 15rem)',
          fontWeight: 900,
          fontFamily: 'Inter',
          letterSpacing: '-0.07em',
          textAlign: 'center'
        }}
      >
        {words[index]}
      </motion.div>

      <div style={{
        position: 'absolute',
        bottom: '40px',
        width: '100%',
        textAlign: 'center'
      }} className="mono">
        EST. 2026 // STRATUM INDUSTRIES
      </div>
    </motion.div>
  );
}
