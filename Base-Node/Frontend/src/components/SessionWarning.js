import React, { useState, useEffect } from 'react';
import {
  Snackbar,
  Alert,
  Button,
  Box,
  Typography,
  useTheme,
} from '@mui/material';
import {
  Warning as WarningIcon,
  Refresh as RefreshIcon,
} from '@mui/icons-material';

const SessionWarning = ({ 
  open, 
  onClose, 
  onExtend, 
  timeLeft, 
  isExpiringSoon = false 
}) => {
  const theme = useTheme();
  const [countdown, setCountdown] = useState(timeLeft);

  useEffect(() => {
    if (open && countdown > 0) {
      const timer = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [open, countdown]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleExtend = () => {
    onExtend();
    onClose();
  };

  const handleClose = () => {
    onClose();
  };

  return (
    <Snackbar
      open={open}
      autoHideDuration={null}
      anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      sx={{
        '& .MuiSnackbar-root': {
          borderRadius: 0,
        }
      }}
    >
      <Alert
        severity={isExpiringSoon ? 'error' : 'warning'}
        icon={<WarningIcon />}
        action={
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            {isExpiringSoon && (
              <Typography variant="body2" sx={{ color: 'inherit', mr: 1 }}>
                {formatTime(countdown)}
              </Typography>
            )}
            <Button
              color="inherit"
              size="small"
              startIcon={<RefreshIcon />}
              onClick={handleExtend}
              sx={{
                borderRadius: 0,
                textTransform: 'none',
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                }
              }}
            >
              Estender Sessão
            </Button>
            <Button
              color="inherit"
              size="small"
              onClick={handleClose}
              sx={{
                borderRadius: 0,
                textTransform: 'none',
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                }
              }}
            >
              Fechar
            </Button>
          </Box>
        }
        sx={{
          borderRadius: 0,
          minWidth: 400,
          '& .MuiAlert-message': {
            width: '100%',
          }
        }}
      >
        <Box>
          <Typography variant="body1" sx={{ fontWeight: 600, mb: 0.5 }}>
            {isExpiringSoon ? 'Sessão Expirando!' : 'Sessão Expirando em Breve'}
          </Typography>
          <Typography variant="body2">
            {isExpiringSoon 
              ? 'Sua sessão expirará em breve. Clique em "Estender Sessão" para continuar.'
              : 'Sua sessão expirará em alguns minutos. Clique em "Estender Sessão" para continuar.'
            }
          </Typography>
        </Box>
      </Alert>
    </Snackbar>
  );
};

export default SessionWarning;
