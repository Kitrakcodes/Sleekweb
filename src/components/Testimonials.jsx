import React, { useEffect, useRef } from 'react';
import { Box, Typography, Card, Avatar } from '@mui/material';
import gsap from 'gsap';

export default function Testimonials() {
  const tickerRef = useRef();

  const reviews = [
    { name: "Alexander Wright", role: "CEO, Nexa", text: "The architectural integrity of this platform is unmatched. Pure luxury in code." },
    { name: "Elena Rossi", role: "Design Lead", text: "Finally, a digital experience that understands the importance of motion and silence." },
    { name: "Julian Thorne", role: "Founder, Thorne Co", text: "Sleek, fast, and incredibly intuitive. It’s the new standard for our industry." },
    { name: "Sophia Chen", role: "Product Manager", text: "The attention to detail in the animations is simply breathtaking. A joy to use." },
    // We repeat the items to ensure a seamless infinite loop
    { name: "Alexander Wright", role: "CEO, Nexa", text: "The architectural integrity of this platform is unmatched. Pure luxury in code." },
    { name: "Elena Rossi", role: "Design Lead", text: "Finally, a digital experience that understands the importance of motion and silence." },
  ];

  useEffect(() => {
    const ticker = tickerRef.current;
    
    // Calculate the total width to move
    const scrollWidth = ticker.scrollWidth / 2;

    const animation = gsap.to(ticker, {
      x: -scrollWidth,
      duration: 30, // Higher number = slower, more soothing movement
      ease: "none",
      repeat: -1,
    });

    // Slow down on hover for readability
    ticker.addEventListener("mouseenter", () => gsap.to(animation, { timeScale: 0.2, duration: 1 }));
    ticker.addEventListener("mouseleave", () => gsap.to(animation, { timeScale: 1, duration: 1 }));

    return () => animation.kill();
  }, []);

  return (
    <Box sx={{ py: 15, bgcolor: '#020617', overflow: 'hidden', position: 'relative' }}>
      <Container maxWidth="lg" sx={{ mb: 8 }}>
        <Typography variant="h3" sx={{ fontWeight: 800, textAlign: 'center', mb: 2 }}>
          Customer <span className="text-gradient">Experience</span>
        </Typography>
        <Typography sx={{ textAlign: 'center', opacity: 0.4, letterSpacing: 2 }}>
          VOICES FROM THE VANGUARD
        </Typography>
      </Container>

      {/* THE TICKER RIBBON */}
      <Box 
        ref={tickerRef} 
        sx={{ 
          display: 'flex', 
          width: 'max-content', 
          gap: 4, 
          cursor: 'pointer' 
        }}
      >
        {reviews.map((rev, i) => (
          <Card 
            key={i} 
            className="premium-card" 
            sx={{ 
              width: 400, 
              p: 4, 
              flexShrink: 0,
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.05)'
            }}
          >
            <Typography variant="body1" sx={{ fontStyle: 'italic', mb: 3, opacity: 0.8 }}>
              "{rev.text}"
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Avatar sx={{ bgcolor: '#38bdf8', fontSize: '0.8rem' }}>{rev.name[0]}</Avatar>
              <Box>
                <Typography variant="subtitle2" fontWeight={700}>{rev.name}</Typography>
                <Typography variant="caption" sx={{ opacity: 0.4 }}>{rev.role}</Typography>
              </Box>
            </Box>
          </Card>
        ))}
      </Box>
    </Box>
  );
}

// Add this Container import if not available
import { Container } from '@mui/material';