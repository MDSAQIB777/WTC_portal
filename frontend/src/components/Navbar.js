                                  /*Navbar made By Abhinav Chaurasia */

import React from 'react';
import { AppBar, Toolbar, Box, Avatar, Typography, Button, IconButton, Tooltip } from '@mui/material';
import { Home, FilterList, DarkMode, LightMode, WorkspacePremium, Info, EventAvailable } from '@mui/icons-material';
import railwayLogo from '../assets/railway_logo.svg';
import '../styles/Navbar.css';

export default function Navbar({ 
  onHome, 
  onFilter, 
  onRegister, 
  onCertificate, 
  onAbout,
  onAttendance,
  showRegister = true, 
  darkMode, 
  onToggleDarkMode 
}) {
  return (
    <AppBar position="static" color="primary" className="navbar-root">
      <Toolbar>
        <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
          <Avatar src={railwayLogo} sx={{ bgcolor: 'white', mr: 2, width: 56, height: 56 }} />
          <Box>
            <Typography variant="h6" component="div">
              Indian Railways Portal
            </Typography>
            <Typography variant="caption" color="inherit">
              Workshop Training Center
            </Typography>
          </Box>
        </Box>
        
        {/* Navigation Buttons */}
        <Button color="inherit" startIcon={<Home />} onClick={onHome}>
          HOME
        </Button>
        
        <Button
          color="inherit"
          startIcon={<FilterList />}
          sx={{ ml: 2 }}
          aria-label="Filter"
          onClick={onFilter}
        >
          FILTER
        </Button>
        
        <Button
          color="inherit"
          startIcon={<EventAvailable />}
          sx={{ ml: 2 }}
          aria-label="Attendance"
          onClick={onAttendance}
        >
          ATTENDANCE
        </Button>
        
        <Button
          color="inherit"
          startIcon={<WorkspacePremium />}
          sx={{ ml: 2 }}
          aria-label="Certificate"
          onClick={onCertificate}
        >
          CERTIFICATE
        </Button>

        <Button
          color="inherit"
          startIcon={<Info />}
          sx={{ ml: 2 }}
          aria-label="About"
          onClick={onAbout}
        >
          ABOUT
        </Button>
        
        {showRegister && (
          <Button 
            variant="contained" 
            color="secondary" 
            sx={{ ml: 2 }}
            onClick={onRegister}
          >
            REGISTER
          </Button>
        )}
        
        {/* Dark mode toggle */}
        {/* <Tooltip title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}>
          <IconButton color="inherit" sx={{ ml: 2 }} onClick={onToggleDarkMode} aria-label="toggle dark mode">
            {darkMode ? <DarkMode /> : <LightMode />}
          </IconButton>
        </Tooltip> */}
      </Toolbar>
    </AppBar>
  );
}