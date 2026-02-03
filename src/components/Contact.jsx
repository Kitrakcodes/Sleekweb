import React from 'react';
import { Container, Box, Typography, TextField, Button } from '@mui/material';

export default function Contact() {
  return (
    <Container maxWidth="md" sx={{ py: 20 }}>
      <Box className="premium-card" sx={{ p: { xs: 4, md: 8 }, textAlign: 'center' }}>
        <Typography variant="h3" fontWeight={800} gutterBottom>Let's talk <span className="text-gradient">Vision</span></Typography>
        <Typography sx={{ mb: 6, opacity: 0.5 }}>Available for global partnerships 2026.</Typography>
        
        <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <TextField fullWidth label="Full Name" variant="standard" />
          <TextField fullWidth label="Email Address" variant="standard" />
          <TextField fullWidth label="Your Message" variant="standard" multiline rows={4} />
          
          <Button 
            variant="contained" 
            sx={{ 
              mt: 4, py: 2, borderRadius: 0, bgcolor: 'white', color: 'black', fontWeight: 'bold',
              '&:hover': { bgcolor: '#38bdf8', color: 'white' } 
            }}
          >
            SEND INQUIRY
          </Button>
        </Box>
      </Box>
    </Container>
  );
}