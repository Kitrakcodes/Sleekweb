import React, { useLayoutEffect, useRef } from 'react';
import { Box, Typography, Container, Button } from '@mui/material';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function StackingCards() {
  const containerRef = useRef();

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".apple-card");

      cards.forEach((card, i) => {
        if (i < cards.length - 1) {
          // Logic: Even cards go Right, Odd cards go Left
          const isEven = i % 2 === 0;

          gsap.to(card, {
            scale: 0.5,           // Shrink significantly
            xPercent: isEven ? 60 : -60, // Move to Right (60%) or Left (-60%)
            opacity: 0,           // Fade out
            filter: "blur(15px)",
            borderRadius: "40px",
            
            scrollTrigger: {
              trigger: cards[i + 1], 
              start: "top bottom",   
              end: "top top",        
              scrub: 1, // Smoothly tied to scroll
            }
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const data = [
    { title: "NEURAL ENGINE", tag: "AI SYSTEM", color: "#050a14" },
    { title: "QUANTUM FLOW", tag: "SPEED", color: "#0a192f" },
    { title: "SILK GRAPHICS", tag: "VISUALS", color: "#0d1b2a" },
    { title: "ZENITH CORE", tag: "STABILITY", color: "#161b22" }
  ];

  return (
    <Box ref={containerRef} sx={{ position: 'relative', width: '100%', bgcolor: '#020617' }}>
      {data.map((item, i) => (
        <Box 
          key={i} 
          className="apple-card" 
          sx={{ 
            position: 'sticky', 
            top: 0, 
            height: '100vh', 
            width: '100%', 
            bgcolor: item.color,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: i,
            transformOrigin: 'center center', 
            overflow: 'hidden',
            border: '1px solid rgba(255,255,255,0.03)',
          }}
        >
          <Container maxWidth="lg">
            <Box sx={{ 
              textAlign: i % 2 === 0 ? 'left' : 'right', // Text aligns to match the side-stack
              maxWidth: '800px',
              mx: 'auto'
            }}>
              <Typography variant="overline" sx={{ letterSpacing: 10, color: '#38bdf8', fontWeight: 800 }}>
                {item.tag}
              </Typography>
              <Typography variant="h1" sx={{ fontWeight: 900, mt: 2, fontSize: {xs: '3rem', md: '7.5rem'}, letterSpacing: -3 }}>
                {item.title}
              </Typography>
              
              <Box sx={{ 
                mt: 4, 
                display: 'flex', 
                justifyContent: i % 2 === 0 ? 'flex-start' : 'flex-end' 
              }}>
                <Button variant="text" sx={{ color: 'white', letterSpacing: 2 }}>
                  LEARN MORE —
                </Button>
              </Box>
            </Box>
          </Container>
          
          {/* Visual ID Background Number */}
          <Typography sx={{ 
            position: 'absolute', bottom: '5%', left: i % 2 === 0 ? '5%' : 'auto', right: i % 2 !== 0 ? '5%' : 'auto',
            fontSize: '12rem', fontWeight: 900, opacity: 0.03, zIndex: -1 
          }}>
            0{i + 1}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}