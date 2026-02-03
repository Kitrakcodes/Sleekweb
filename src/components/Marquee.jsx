import React, { useEffect, useRef } from 'react';
import { Box, Typography } from '@mui/material';
import gsap from 'gsap';

export default function Marquee() {
  const marqueeRef = useRef();

  useEffect(() => {
    gsap.to(".marquee-content", {
      xPercent: -50,
      ease: "none",
      duration: 20,
      repeat: -1
    });
  }, []);

  const items = ["AESTHETIC", "ELEGANT", "MINIMAL", "POWERFUL", "MODERN", "ELITE"];

  return (
    <Box sx={{ py: 10, overflow: 'hidden', whiteSpace: 'nowrap', borderY: '1px solid rgba(255,255,255,0.05)' }}>
      <Box className="marquee-content" sx={{ display: 'inline-flex', gap: 10 }}>
        {[...items, ...items].map((item, i) => (
          <Typography key={i} variant="h1" sx={{ 
            fontWeight: 900, 
            fontSize: '5rem', 
            color: 'transparent', 
            WebkitTextStroke: '1px rgba(255,255,255,0.1)',
            letterSpacing: 10 
          }}>
            {item}
          </Typography>
        ))}
      </Box>
    </Box>
  );
}