// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { PatientProvider } from './context/PatientContext';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { ThemeProvider as ContextThemeProvider, useTheme } from './context/ThemeContext';
import Dashboard from './pages/Dashboard';
import PatientDetails from './pages/PatientDetails';

// Default Theme Settings
const themeConfig = {
  colors: {
    primary: '#007bff',
    success: '#28a745',
    highlight: '#e0f2fe',
  },
  borderRadius: '12px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
};

function AppContent() {
  // Line 52:11 warning-ah fix panna ippo 'theme' variable-ah use pannuvom
  const { theme } = useTheme(); 

  // Dynamic Theme Logic: Based on Context (Light/Dark)
  const activeTheme = {
    ...themeConfig,
    colors: {
      ...themeConfig.colors,
      // Switching colors based on state
      card: theme === 'light' ? '#ffffff' : '#2d2d2d',
      text: theme === 'light' ? '#333333' : '#f8f9fa',
      highlight: theme === 'light' ? '#e0f2fe' : '#3d3d3d'
    }
  };

  return (
    <StyledThemeProvider theme={activeTheme}> 
      <PatientProvider>
        <Router>
          <Routes>
            {/* Module 1: Auth and Tenant logic integrated into routes */}
            <Route path="/" element={<Dashboard />} />
            {/* useParams hook is used here to capture ID */}
            <Route path="/patient/:id" element={<PatientDetails />} />
          </Routes>
        </Router>
      </PatientProvider>
    </StyledThemeProvider>
  );
}

function App() {
  return (
    <ContextThemeProvider>
      <AppContent />
    </ContextThemeProvider>
  );
}

export default App;