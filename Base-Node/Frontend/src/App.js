import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import PrivateRoute from './components/PrivateRoute';
import SessionExpiredModal from './components/SessionExpiredModal';
import SessionWarning from './components/SessionWarning';
import { setupAPIInterseptors } from './services/apiService';

import theme from './theme';

// Componente para redirecionar usuários logados
const PublicRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  return token ? <Navigate to="/dashboard" /> : children;
};

// Componente interno para gerenciar a sessão dentro do Router
const AppContent = () => {
  // Importar o hook aqui para evitar problemas de contexto
  const { default: useSessionManager } = require('./hooks/useSessionManager');
  const sessionManager = useSessionManager();
  
  // Configurar interceptadores da API
  React.useEffect(() => {
    setupAPIInterseptors(sessionManager);
  }, [sessionManager]);

  return (
    <>
      <Routes>
        <Route path="/login" element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        } />
        <Route path="/register" element={
          <PublicRoute>
            <Register />
          </PublicRoute>
        } />
        <Route path="/dashboard" element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        } />
        <Route path="/" element={<Navigate to="/dashboard" />} />
      </Routes>
      
      {/* Modal de Sessão Expirada */}
      <SessionExpiredModal
        open={sessionManager.showExpiredModal}
        onClose={sessionManager.closeExpiredModal}
      />
      
      {/* Aviso de Sessão */}
      <SessionWarning
        open={sessionManager.showWarning}
        onClose={sessionManager.closeWarning}
        onExtend={sessionManager.extendSession}
        timeLeft={sessionManager.warningTimeLeft}
        isExpiringSoon={sessionManager.isExpiringSoon}
      />
    </>
  );
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <AppContent />
      </Router>
    </ThemeProvider>
  );
}

export default App; 