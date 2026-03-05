import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { ThemeProvider as ContextThemeProvider, useTheme } from './context/ThemeContext';

// Theme Configuration
const getTheme = (themeName) => {
  if (themeName === 'dark') {
    return {
      colors: {
        primary: '#3b82f6',
        secondary: '#9ca3af',
        success: '#22c55e',
        danger: '#ef4444',
        background: '#1a1a2e',
        text: '#eaeaea',
        card: '#16213e',
        highlight: '#0f3460',
        primaryColor: '#3b82f6',
        secondaryColor: '#9ca3af'
      },
      spacing: {
        sm: '0.5rem',
        md: '1rem',
        lg: '1.5rem',
        xl: '2rem'
      },
      borderRadius: '8px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.5)'
    };
  }
  
  // Light Theme (Default)
  return {
    colors: {
      primary: '#0d6efd',
      secondary: '#6c757d',
      success: '#198754',
      danger: '#dc3545',
      background: '#f8f9fa',
      text: '#212529',
      card: '#ffffff',
      highlight: '#e0f2fe',
      primaryColor: '#0d6efd',
      secondaryColor: '#6c757d'
    },
    spacing: {
      sm: '0.5rem',
      md: '1rem',
      lg: '1.5rem',
      xl: '2rem'
    },
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
  };
};

const AppWrapper = () => {
  const { theme } = useTheme();
  const themeObj = getTheme(theme);
  
  return (
    <StyledThemeProvider theme={themeObj}>
      <App />
    </StyledThemeProvider>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  // <React.StrictMode>
    <ContextThemeProvider>
      <AppWrapper />
    </ContextThemeProvider>
  // </React.StrictMode>
);