import React, { useEffect, useRef } from 'react';
import { Typography, Box, Button } from '@mui/material';
import gsap from 'gsap';

export default function Hero() {
  const headingRef = useRef(null);

  useEffect(() => {
    const heading = headingRef.current;
    const text = heading.innerText;
    
    heading.innerHTML = text
      .split("")
      .map((char) => {
        if (char === " ") return `<span class="ethereal-char">&nbsp;</span>`;
        return `<span class="ethereal-char" style="display: inline-block;">${char}</span>`;
      })
      .join("");

    // Keep the entry animation smooth but make it a bit faster too
    gsap.fromTo(".ethereal-char", 
      { opacity: 0, filter: "blur(10px)", y: 10 },
      { opacity: 1, filter: "blur(0px)", y: 0, duration: 1, stagger: 0.03, ease: "power2.out" }
    );
  }, []);

  // HIGH-SPEED HOVER: 0.2 seconds
  const handleHover = () => {
    gsap.to(headingRef.current, {
      letterSpacing: "12px", // Increased spread for impact
      duration: 0.2,        // Very fast
      ease: "power2.out"
    });
    gsap.to(".ethereal-char", {
      color: "#38bdf8",
      textShadow: "0 0 15px rgba(56, 189, 248, 0.8)",
      duration: 0.1,        // Almost instant color change
      stagger: 0.01         // Very tight ripple
    });
  };

  const handleHoverExit = () => {
    gsap.to(headingRef.current, {
      letterSpacing: "2px",
      duration: 0.3,        // Quick reset
      ease: "power2.in"
    });
    gsap.to(".ethereal-char", {
      color: "#ffffff",
      textShadow: "0 0 0px rgba(56, 189, 248, 0)",
      duration: 0.2,
      stagger: 0.01
    });
  };

  return (
    <Box className="container vh-100 d-flex align-items-center justify-content-center">
      <div className="row text-center">
        <div className="col-12">
          
          <h1 
            ref={headingRef} 
            onMouseEnter={handleHover} 
            onMouseLeave={handleHoverExit}
            style={{ 
              fontWeight: 900, 
              fontSize: 'clamp(3rem, 10vw, 6rem)', 
              color: 'white',
              cursor: 'pointer',
              display: 'inline-block',
              letterSpacing: '2px',
              transition: 'color 0.1s' 
            }}
          >
            SLEEK MOTIONS
          </h1>

          <Typography 
            variant="h6" 
            sx={{ 
              mt: 2, 
              mb: 5, 
              color: 'rgba(255,255,255,0.3)', 
              fontWeight: 400,
              letterSpacing: 8,
              fontSize: '0.75rem'
            }}
          >
            DIGITAL EXPERIENCE CRAFTED WITH PRECISION
          </Typography>

          <Button 
            variant="contained" 
            sx={{ 
              borderRadius: '4px',
              bgcolor: '#38bdf8',
              color: '#020617',
              fontWeight: 'bold',
              px: 5,
              py: 2,
              '&:hover': { bgcolor: '#7dd3fc' }
            }}
          >
            EXPLORE WORK
          </Button>
        </div>
      </div>
    </Box>
  );
}