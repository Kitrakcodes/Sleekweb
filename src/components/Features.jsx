import React, { useEffect } from 'react';
import { Container, Box, Typography } from '@mui/material';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Features() {
  useEffect(() => {
    // We animate each card individually for a high-end staggered look
    const cards = document.querySelectorAll(".reveal-card");
    
    cards.forEach((card, index) => {
      gsap.fromTo(card, 
        { 
          opacity: 0, 
          y: 60, 
          rotationX: -10 
        },
        { 
          opacity: 1, 
          y: 0, 
          rotationX: 0,
          duration: 1.2,
          ease: "expo.out", // This is the "luxury" easing curve
          scrollTrigger: {
            trigger: card,
            start: "top 85%", // Starts earlier so user sees it sooner
            toggleActions: "play none none none", // Plays once and stays
          }
        }
      );
    });
  }, []);

  return (
    <Container sx={{ py: 20 }}>
      <Typography variant="h2" sx={{ fontWeight: 800, textAlign: 'center', mb: 10, letterSpacing: -2 }}>
        Refined <span className="text-gradient">Power</span>
      </Typography>

      <div className="row g-5">
        <div className="col-md-7">
          <Box className="reveal-card premium-card" sx={{ p: 6, height: '450px', display: 'flex', flexDirection: 'column', justifyContent: 'end' }}>
             <Typography variant="h3" fontWeight={800}>Architectural Integrity</Typography>
             <Typography sx={{ opacity: 0.5, mt: 2, maxWidth: '400px' }}>Our systems are built on the foundations of speed and absolute security.</Typography>
          </Box>
        </div>
        <div className="col-md-5">
          <Box className="reveal-card premium-card" sx={{ p: 6, height: '450px', display: 'flex', flexDirection: 'column', justifyContent: 'center', bgcolor: 'rgba(255,255,255,0.01)' }}>
             <Typography variant="overline" color="primary" sx={{ fontWeight: 800, letterSpacing: 3 }}>EST. 2026</Typography>
             <Typography variant="h4" fontWeight={800} sx={{ mt: 1 }}>Global Edge Computing</Typography>
             <Typography sx={{ opacity: 0.5, mt: 2 }}>Low latency. High luxury. Everywhere at once.</Typography>
          </Box>
        </div>
      </div>
    </Container>
  );
}