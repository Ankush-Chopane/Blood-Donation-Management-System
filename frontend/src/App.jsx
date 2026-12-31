import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { AppStateProvider } from './context/AppStateContext';
import MainLayout from './layouts/MainLayout';
import AppRoutes from './routes/AppRoutes';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppStateProvider>
          <Router>
            <MainLayout>
              <AppRoutes />
            </MainLayout>

            <Toaster
              position="top-center"
              gutter={10}
              toastOptions={{
                duration: 3200,
                style: {
                  background: '#16222A',
                  color: '#FFFFFF',
                  border: '1px solid rgba(255,255,255,0.12)',
                  boxShadow: '0 10px 30px rgba(22, 34, 42, 0.22)',
                  fontFamily: 'Inter, system-ui, sans-serif',
                  fontSize: '0.94rem',
                  borderRadius: '12px',
                  maxWidth: '380px',
                },
                success: {
                  iconTheme: {
                    primary: '#0F8B8D',
                    secondary: '#FFFFFF',
                  },
                },
                error: {
                  iconTheme: {
                    primary: '#F4663B',
                    secondary: '#FFFFFF',
                  },
                },
              }}
            />
          </Router>
        </AppStateProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
