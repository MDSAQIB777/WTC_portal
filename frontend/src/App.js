
import React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { lightTheme, darkTheme } from './themes';
import CssBaseline from '@mui/material/CssBaseline';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './Pages/LandingPage';
import RegistrationPage from './Pages/Registration/EmployeeRegistrationPage';
import FilterPage from './Pages/FilterPage';
import CoursePage from './Pages/Registration/CoursePage';




function App() {
  // Theme state and toggle logic
  const [darkMode, setDarkMode] = React.useState(false);

  // Set CSS variables for custom CSS compatibility
  React.useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.style.setProperty('--filter-paper-bg', '#1e1e1e');
      root.style.setProperty('--filter-accordion-bg', '#23272b');
      root.style.setProperty('--filter-accordion-summary-bg', '#23272b');
      root.style.setProperty('--filter-accordion-border', '#333');
      root.style.setProperty('--filter-table-bg', '#23272b');
      root.style.setProperty('--filter-table-head-bg', '#181a1b');
      // Landing page dark mode
      root.style.setProperty('--landing-bg-gradient', 'linear-gradient(135deg, #23272b 0%, #181a1b 50%, #23272b 100%)');
      root.style.setProperty('--landing-emblem-border', 'rgba(255,255,255,0.07)');
      root.style.setProperty('--landing-emblem-color', 'rgba(255,255,255,0.07)');
    } else {
      root.style.setProperty('--filter-paper-bg', '#fff');
      root.style.setProperty('--filter-accordion-bg', '#fafbfc');
      root.style.setProperty('--filter-accordion-summary-bg', '#f3f4f8');
      root.style.setProperty('--filter-accordion-border', '#e0e3e7');
      root.style.setProperty('--filter-table-bg', '#fff');
      root.style.setProperty('--filter-table-head-bg', '#f5f5f5');
      // Landing page light mode
      root.style.setProperty('--landing-bg-gradient', 'linear-gradient(135deg, #e3f2fd 0%, #ffffff 50%, #fff3e0 100%)');
      root.style.setProperty('--landing-emblem-border', 'rgba(0,0,0,0.05)');
      root.style.setProperty('--landing-emblem-color', 'rgba(0,0,0,0.05)');
    }
  }, [darkMode]);

  return (
    <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
      <CssBaseline />
      <Router>
        <AppRoutesWrapper darkMode={darkMode} setDarkMode={setDarkMode} />
      </Router>
    </ThemeProvider>
  );
}

// Wrapper to pass darkMode and setDarkMode to AppRoutes
function AppRoutesWrapper({ darkMode, setDarkMode }) {
  const navigate = useNavigate();
  const handleToggleDarkMode = () => setDarkMode((prev) => !prev);
  return (
    <>
      <Navbar
        onHome={() => navigate('/')}
        onRegister={() => navigate('/register')}
        onFilter={() => navigate('/filter')}
        darkMode={darkMode}
        onToggleDarkMode={handleToggleDarkMode}
      />
      <Routes>
        <Route path="/" element={<LandingPage onRegister={() => navigate('/register')} />} />
        <Route path="/register" element={<RegistrationPage />} />
        <Route path="/filter" element={<FilterPage />} />
        <Route path="/course-info" element={<CoursePage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;