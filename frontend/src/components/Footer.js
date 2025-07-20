                                  /*Footer made By Abhinav Chaurasia */

import React from 'react';
import { Box, Container, Typography, Button } from '@mui/material';
import '../styles/Footer.css';

export default function Footer() {
  return (
    <Box className="footer-root" sx={{ bgcolor: 'grey.900', color: 'white', py: 4, mt: 8 }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="h6" gutterBottom>
            © 2025 Indian Railways. All Rights Reserved.
          </Typography>
          <Typography color="grey.400" gutterBottom>
            Designed & Developed by WTC Department
          </Typography>
          <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center', gap: 3 }}>
            <Button color="inherit" size="small">Privacy Policy</Button>
            <Button color="inherit" size="small">Terms of Service</Button>
            <Button color="inherit" size="small">Visit Official Site</Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
