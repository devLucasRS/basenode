import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

const useSessionManager = () => {
  const [isSessionExpired, setIsSessionExpired] = useState(false);
  const [showExpiredModal, setShowExpiredModal] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const [warningTimeLeft, setWarningTimeLeft] = useState(0);
  const [isExpiringSoon, setIsExpiringSoon] = useState(false);
  const navigate = useNavigate();

  // Verificar se o token está expirado
  const isTokenExpired = useCallback((token) => {
    if (!token) return true;
    
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const currentTime = Date.now() / 1000;
      
      // Verificar se o token expirou (com margem de 5 minutos para sessão de 12h)
      return payload.exp < (currentTime + 300);
    } catch (error) {
      console.error('Erro ao verificar token:', error);
      return true;
    }
  }, []);

  // Verificar se o token está prestes a expirar
  const isTokenExpiringSoon = useCallback((token) => {
    if (!token) return false;
    
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const currentTime = Date.now() / 1000;
      const timeUntilExpiry = payload.exp - currentTime;
      
      // Avisar quando faltar 30 minutos ou menos (para sessão de 12h)
      return timeUntilExpiry <= 1800 && timeUntilExpiry > 600;
    } catch (error) {
      return false;
    }
  }, []);

  // Verificar se o token está muito próximo de expirar
  const isTokenExpiringVerySoon = useCallback((token) => {
    if (!token) return false;
    
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const currentTime = Date.now() / 1000;
      const timeUntilExpiry = payload.exp - currentTime;
      
      // Avisar quando faltar 10 minutos ou menos (para sessão de 12h)
      return timeUntilExpiry <= 600 && timeUntilExpiry > 0;
    } catch (error) {
      return false;
    }
  }, []);

  // Calcular tempo restante da sessão
  const getTimeUntilExpiry = useCallback((token) => {
    if (!token) return 0;
    
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const currentTime = Date.now() / 1000;
      return Math.max(0, Math.floor(payload.exp - currentTime));
    } catch (error) {
      return 0;
    }
  }, []);

  // Verificar sessão periodicamente
  const checkSession = useCallback(() => {
    const token = localStorage.getItem('token');
    
    if (isTokenExpired(token)) {
      setIsSessionExpired(true);
      setShowExpiredModal(true);
      setShowWarning(false);
      setIsExpiringSoon(false);
      return false;
    }
    
    // Verificar se está prestes a expirar
    if (isTokenExpiringVerySoon(token)) {
      setShowWarning(true);
      setIsExpiringSoon(true);
      setWarningTimeLeft(getTimeUntilExpiry(token));
    } else if (isTokenExpiringSoon(token)) {
      setShowWarning(true);
      setIsExpiringSoon(false);
      setWarningTimeLeft(getTimeUntilExpiry(token));
    } else {
      setShowWarning(false);
      setIsExpiringSoon(false);
    }
    
    return true;
  }, [isTokenExpired, isTokenExpiringSoon, isTokenExpiringVerySoon, getTimeUntilExpiry]);

  // Verificar sessão ao fazer requisições
  const validateSession = useCallback(async (response) => {
    if (response.status === 401) {
      // Token inválido ou expirado
      setIsSessionExpired(true);
      setShowExpiredModal(true);
      setShowWarning(false);
      return false;
    }
    return true;
  }, []);

  // Estender sessão (renovar token)
  const extendSession = useCallback(async () => {
    try {
      // Aqui você pode implementar a lógica para renovar o token
      // Por enquanto, vamos apenas limpar o aviso
      setShowWarning(false);
      setIsExpiringSoon(false);
      
      // Opcional: fazer uma requisição para renovar o token
      // const response = await fetch('/api/auth/refresh', {
      //   method: 'POST',
      //   headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      // });
      
    } catch (error) {
      console.error('Erro ao estender sessão:', error);
    }
  }, []);

  // Limpar sessão
  const clearSession = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    // Limpar credenciais salvas se existirem
    localStorage.removeItem('rememberedCredentials');
    setIsSessionExpired(false);
    setShowExpiredModal(false);
    setShowWarning(false);
    setIsExpiringSoon(false);
    navigate('/login');
  }, [navigate]);

  // Fechar modal de sessão expirada
  const closeExpiredModal = useCallback(() => {
    setShowExpiredModal(false);
    clearSession();
  }, [clearSession]);

  // Fechar aviso de sessão
  const closeWarning = useCallback(() => {
    setShowWarning(false);
    setIsExpiringSoon(false);
  }, []);

  // Verificar sessão a cada 5 minutos (para sessão de 12h)
  useEffect(() => {
    const interval = setInterval(() => {
      checkSession();
    }, 5 * 60 * 1000); // 5 minutos

    // Verificação inicial
    checkSession();

    return () => clearInterval(interval);
  }, [checkSession]);

  // Verificar sessão quando a janela ganha foco
  useEffect(() => {
    const handleFocus = () => {
      checkSession();
    };

    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, [checkSession]);

  // Verificar sessão quando a página se torna visível
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        checkSession();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [checkSession]);

  return {
    isSessionExpired,
    showExpiredModal,
    showWarning,
    warningTimeLeft,
    isExpiringSoon,
    checkSession,
    validateSession,
    clearSession,
    closeExpiredModal,
    closeWarning,
    extendSession,
  };
};

export default useSessionManager;
