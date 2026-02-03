import React, { useEffect } from 'react';
import { Box, Typography, Button, Container } from '@mui/material';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
  useEffect(() => {
    // We use fromTo to ensure the button ends up at opacity: 1 no matter what
    gsap.fromTo(".cta-content", 
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: {
          trigger: ".cta-container",
          start: "top 90%", // Starts sooner so it becomes visible faster
          toggleActions: "play none none none",
        }
      }
    );
  }, []);

  return (
    <Container 
      className="cta-container" 
      sx={{ 
        py: { xs: 10, md: 20 }, 
        position: 'relative', 
        zIndex: 110 // Higher z-index to ensure it sits above background layers
      }}
    >
      <Box className="cta-content" sx={{ textAlign: 'center' }}>
        <Typography variant="h2" sx={{ fontWeight: 900, mb: 3, letterSpacing: -2 }}>
          Join the <span className="text-gradient">Vanguard</span>
        </Typography>
        
        <Typography sx={{ mb: 6, opacity: 0.5, fontSize: '1.1rem', maxWidth: '600px', mx: 'auto', fontWeight: 300 }}>
          Experience the confluence of design and technology. Your digital legacy starts here.
        </Typography>
        
        {/* RE-STYLED VISIBLE BUTTON */}
        <Button 
          variant="contained" 
          sx={{ 
            px: 10, 
            py: 2.5, 
            borderRadius: '0px', 
            fontSize: '1rem', 
            fontWeight: 800,
            backgroundColor: '#ffffff !important', // Force white background
            color: '#000000 !important',    // Force black text
            boxShadow: '0 0 30px rgba(56, 189, 248, 0.2)', // Soft glow
            transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
            '&:hover': { 
              backgroundColor: '#38bdf8 !important', 
              color: '#ffffff !important',
              transform: 'scale(1.05)',
              boxShadow: '0 0 50px rgba(56, 189, 248, 0.5)', 
            }
          }}
        >
          REQUEST AN INVITATION
        </Button>
      </Box>
    </Container>
  );
}