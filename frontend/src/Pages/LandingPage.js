                              /*Landing Page made by Abhinav Chaurasia */


import React from 'react';
import '../styles/LandingPage.css';
import {
  Box,
  Container,
  Typography,
  Paper,
  Button,
  Grid,
  Card,
  CardContent,
  Avatar
} from '@mui/material';
import { Security, Schedule, Group } from '@mui/icons-material';
import railwayWatermark from '../assets/railwaybg.jpg';

export default function LandingPage({ onRegister }) {
  return (
    <Box sx={{ position: 'relative', minHeight: '100vh' }}>
      {/* Watermark Layer */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: `url(${railwayWatermark})`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          backgroundSize: 'cover', 
          opacity: 0.1,
          zIndex: 0
        }}
      />

      {/* Main Content */}
      <Container maxWidth="lg" sx={{ py: 8, position: 'relative', zIndex: 1 }}>
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography variant="h2" component="h1" fontWeight="bold" color="text.primary" gutterBottom>
            Welcome to Workshop Training Center 
          </Typography>
          <Typography variant="h5" color="text.secondary" sx={{ maxWidth: 800, mx: 'auto' }}>
            A modern portal for securely collecting employee data. Get started by clicking below.
          </Typography>
        </Box>

        <Paper elevation={8} sx={{ p: 6, mb: 6, borderRadius: 4 }}>
          <Typography variant="h6" paragraph sx={{ lineHeight: 1.8 }}>
            Indian Railways, the lifeline of the nation, is committed to embracing digital transformation to serve our employees better. This portal is designed to make employee registration efficient, transparent, and accessible from anywhere. Whether you're a new recruit or updating your records, this is the place to begin.
          </Typography>
          <Box sx={{ textAlign: 'center', mt: 4 }}>
            <Button
              variant="contained"
              size="large"
              onClick={e => { e.preventDefault(); onRegister(); }}
              disableElevation
              disableFocusRipple
              sx={{ px: 6, py: 2, fontSize: '1.1rem', borderRadius: 3, boxShadow: 3, transition: 'none' }}
            >
              REGISTER NOW
            </Button>
          </Box>
        </Paper>

        <Grid container spacing={4} sx={{ mb: 6 }}>
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', textAlign: 'center', p: 3 }}>
              <Avatar sx={{ bgcolor: 'primary.light', mx: 'auto', mb: 2, width: 56, height: 56 }}>
                <Security />
              </Avatar>
              <CardContent>
                <Typography variant="h6" gutterBottom>Secure & Reliable</Typography>
                <Typography color="text.secondary">Your data is protected with enterprise-grade security measures.</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', textAlign: 'center', p: 3 }}>
              <Avatar sx={{ bgcolor: 'success.light', mx: 'auto', mb: 2, width: 56, height: 56 }}>
                <Schedule />
              </Avatar>
              <CardContent>
                <Typography variant="h6" gutterBottom>Quick Registration</Typography>
                <Typography color="text.secondary">Complete your registration in just a few simple steps.</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', textAlign: 'center', p: 3 }}>
              <Avatar sx={{ bgcolor: 'secondary.light', mx: 'auto', mb: 2, width: 56, height: 56 }}>
                <Group />
              </Avatar>
              <CardContent>
                <Typography variant="h6" gutterBottom>Training Management</Typography>
                <Typography color="text.secondary">Streamlined process for WTC training assignments.</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Paper sx={{ p: 6, bgcolor: 'background.paper', borderRadius: 4, mt: 6 }}>
          <Typography variant="h4" fontWeight="bold" textAlign="center" gutterBottom>
            Need Help?
          </Typography>

          <Grid container spacing={4} sx={{ mt: 2 }}>
            <Grid item xs={12} md={4}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Security sx={{ color: 'primary.main', mr: 2 }} />
                <Box>
                  <Typography variant="h6">Call Support</Typography>
                  <Typography color="text.secondary">+91-11-2345-6789</Typography>
                </Box>
              </Box>
            </Grid>

            <Grid item xs={12} md={4}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Schedule sx={{ color: 'primary.main', mr: 2 }} />
                <Box>
                  <Typography variant="h6">Email Support</Typography>
                  <Typography color="text.secondary">wtc.support@indianrailways.gov.in</Typography>
                </Box>
              </Box>
            </Grid>

            <Grid item xs={12} md={4}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Group sx={{ color: 'primary.main', mr: 2 }} />
                <Box>
                  <Typography variant="h6">Office Hours</Typography>
                  <Typography color="text.secondary">Mon-Fri: 9:00 AM - 6:00 PM</Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
}