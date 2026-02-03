import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Container } from '@mui/material';

export default function Navbar() {
  return (
    <AppBar position="fixed" sx={{ 
      background: 'rgba(2, 6, 23, 0.7)', 
      backdropFilter: 'blur(10px)', 
      boxShadow: 'none', 
      borderBottom: '1px solid rgba(255,255,255,0.05)' 
    }}>
      <Container maxWidth="lg">
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: 1 }}>
            CREATIVE<span style={{ color: '#38bdf8' }}>LAB</span>
          </Typography>
          <Box sx={{ display: 'flex', gap: 3 }}>
            <Button color="inherit" sx={{ textTransform: 'none', opacity: 0.7 }}>Work</Button>
            <Button color="inherit" sx={{ textTransform: 'none', opacity: 0.7 }}>About</Button>
            <Button variant="outlined" sx={{ borderRadius: '50px', borderColor: '#38bdf8', color: '#38bdf8', px: 3 }}>
              CONTACT US
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}