import React from 'react';
import { ThemeProvider, createTheme, CssBaseline, Box, Typography } from '@mui/material';

// --- COMPONENT IMPORTS ---
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import StackingCards from './components/StackingCards';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import CTA from './components/CTA';
import CustomCursor from './components/CustomCursor';

// --- THEME CONFIGURATION ---
const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#38bdf8' },
    background: { default: '#020617' }
  },
  typography: {
    fontFamily: 'Plus Jakarta Sans, sans-serif'
  }
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      {/* 1. Global Custom Cursor */}
      <CustomCursor />

      {/* 2. Main Site Structure */}
      <Box sx={{
        bgcolor: '#020617',
        minHeight: '100vh',
        overflowX: 'hidden',
        position: 'relative'
      }}>

        {/* HEADER & HERO */}
        {/* We give this a lower zIndex than the bottom sections to ensure they slide over smoothly */}
        <Box sx={{ bgcolor: '#020617', zIndex: 1, position: 'relative' }}>
          <Navbar />
          <Hero />
          <Box sx={{ pb: 10 }}>
            <Marquee />
          </Box>
        </Box>

        {/* 3. THE ASYMMETRICAL DECK (StackingCards) */}
        {/* This stays in its natural flow, the scrollTrigger handles the pinning */}
        <Box sx={{ position: 'relative', zIndex: 2 }}>
          <StackingCards />
        </Box>

        {/* 4. BOTTOM CONTENT AREA */}
        {/* FIX: We use zIndex: 100 and a SOLID background to ensure this 
            "covers up" the stacked cards once the user is done with them. */}
        <Box
          sx={{
            position: 'relative',
            zIndex: 100,
            bgcolor: '#020617',
            pt: { xs: 5, md: 10 }
          }}
        >
          {/* Features Bento Grid */}
          <Features />

          {/* Infinite Testimonial Ribbon */}
          <Box sx={{ py: 10 }}>
            <Testimonials />
          </Box>

          {/* Contact Inquiry Section */}
          <Contact />

          {/* Final Call to Action - The "Vanguard" Button */}
          {/* Increased padding-bottom ensures the footer doesn't hide the button */}
          <Box sx={{ pb: 15 }}>
            <CTA />
          </Box>

          {/* Luxury Footer */}
          <footer
            className="text-center"
            style={{
              padding: '80px 0',
              borderTop: '1px solid rgba(255,255,255,0.05)',
              background: '#020617'
            }}
          >
            <Typography
              variant="caption"
              sx={{ letterSpacing: 8, opacity: 0.3, textTransform: 'uppercase' }}
            >
              Authentic Digital Craft • 2026
              <br />
              <br />
              {/* YOUR PERSONAL CREDIT LINE */}
              {/* THE KARTIK DOGRA CREDIT LINE */}
              <Typography
                variant="caption"
                sx={{
                  opacity: 0.6,
                  fontStyle: 'italic',
                  fontSize: '0.78rem',
                  letterSpacing: 1.2,
                  fontWeight: 300,
                  display: 'block',
                  maxWidth: '600px',
                  mx: 'auto',
                  lineHeight: 1.6
                }}
              >
                Stylistic Direction, Animation Logic & Design Architecture
                conceived and envisioned by <span style={{ fontWeight: 600, fontStyle: 'normal', color: '#38bdf8' }}>Kartik Dogra</span>
              </Typography>
            </Typography>
          </footer>
        </Box>

        {/* 5. BACKGROUND ATMOSPHERE (Deep glow in background) */}
        <Box sx={{
          position: 'fixed',
          top: '30%',
          right: '-10%',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(56, 189, 248, 0.05) 0%, transparent 70%)',
          filter: 'blur(120px)',
          zIndex: 0,
          pointerEvents: 'none'
        }} />

      </Box>
    </ThemeProvider>
  );
}

export default App;