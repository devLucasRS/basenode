import React from 'react';
import { Box, CircularProgress, Typography, Fade } from '@mui/material';
import { useTheme } from '@mui/material/styles';

const LoadingSpinner = ({ 
  message = 'Carregando...', 
  size = 40, 
  fullScreen = false,
  showMessage = true 
}) => {
  const theme = useTheme();

  const spinner = (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
      }}
    >
      <CircularProgress
        size={size}
        thickness={4}
        sx={{
          color: theme.palette.primary.main,
          '& .MuiCircularProgress-circle': {
            strokeLinecap: 'round',
          },
        }}
      />
      {showMessage && (
        <Typography
          variant="body2"
          sx={{
            color: theme.palette.text.secondary,
            fontWeight: 500,
            textAlign: 'center',
          }}
        >
          {message}
        </Typography>
      )}
    </Box>
  );

  if (fullScreen) {
    return (
      <Fade in timeout={300}>
        <Box
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: theme.zIndex.modal + 1,
          }}
        >
          {spinner}
        </Box>
      </Fade>
    );
  }

  return (
    <Fade in timeout={300}>
      {spinner}
    </Fade>
  );
};

export default LoadingSpinner;
