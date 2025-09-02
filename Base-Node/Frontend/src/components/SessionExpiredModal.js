import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Alert,
  useTheme,
} from '@mui/material';
import {
  Warning as WarningIcon,
  Login as LoginIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const SessionExpiredModal = ({ open, onClose }) => {
  const theme = useTheme();
  const navigate = useNavigate();

  const handleLogin = () => {
    // Limpar dados da sessão
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    // Limpar credenciais salvas se existirem
    localStorage.removeItem('rememberedCredentials');
    
    // Fechar modal e redirecionar para login
    onClose();
    navigate('/login');
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 0,
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
        }
      }}
    >
      <DialogTitle sx={{ 
        backgroundColor: theme.palette.warning.main,
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        py: 2,
      }}>
        <WarningIcon />
        Sessão Expirada
      </DialogTitle>
      
      <DialogContent sx={{ pt: 3, pb: 2 }}>
        <Box sx={{ textAlign: 'center', mb: 2 }}>
          <Alert 
            severity="warning" 
            icon={<WarningIcon />}
            sx={{ 
              mb: 2,
              borderRadius: 0,
              '& .MuiAlert-icon': {
                fontSize: '1.5rem',
              }
            }}
          >
            Sua sessão expirou por inatividade ou tempo limite
          </Alert>
          
          <Typography variant="body1" color="text.secondary" sx={{ mb: 1 }}>
            Por segurança, você foi desconectado automaticamente.
          </Typography>
          
          <Typography variant="body2" color="text.secondary">
            Faça login novamente para continuar usando o sistema.
          </Typography>
        </Box>
      </DialogContent>
      
      <DialogActions sx={{ px: 3, pb: 3, justifyContent: 'center' }}>
        <Button
          variant="contained"
          startIcon={<LoginIcon />}
          onClick={handleLogin}
          sx={{
            backgroundColor: theme.palette.primary.main,
            color: 'white',
            px: 4,
            py: 1.5,
            borderRadius: 0,
            '&:hover': {
              backgroundColor: theme.palette.primary.dark,
              transform: 'translateY(-1px)',
            },
            transition: 'all 0.2s ease',
          }}
        >
          Fazer Login
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default SessionExpiredModal;
