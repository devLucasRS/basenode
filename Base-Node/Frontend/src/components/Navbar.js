import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Menu,
  MenuItem,
  Avatar,
  Box,
  Divider,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Notifications as NotificationsIcon,
  Settings as SettingsIcon,
  AccountCircle as AccountCircleIcon,
  Menu as MenuIcon,
  Logout as LogoutIcon,
  Person as PersonIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ onMenuClick }) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  const [anchorEl, setAnchorEl] = useState(null);
  const [notificationAnchor, setNotificationAnchor] = useState(null);
  
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleNotificationMenuOpen = (event) => {
    setNotificationAnchor(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setNotificationAnchor(null);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleProfileClick = () => {
    handleMenuClose();
    // Aqui você pode navegar para a página de perfil
  };

  const handleSettingsClick = () => {
    handleMenuClose();
    // Aqui você pode navegar para as configurações
  };

  return (
    <AppBar 
      position="fixed" 
      sx={{ 
        zIndex: theme.zIndex.drawer + 1,
        backgroundColor: theme.palette.primary.main,
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      <Toolbar sx={{ minHeight: '64px', px: { xs: 1, sm: 2 } }}>
        {/* Menu Button para Mobile */}
        {isMobile && (
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={onMenuClick}
            sx={{ 
              mr: 2,
              transition: 'all 0.2s ease',
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                transform: 'scale(1.05)',
              }
            }}
          >
            <MenuIcon />
          </IconButton>
        )}

        {/* Logo/Título */}
          <Typography
            variant="h6"
            component="div"
            sx={{
            flexGrow: 1,
            fontWeight: 600,
            fontSize: { xs: '1.1rem', sm: '1.25rem' },
              color: 'white',
              letterSpacing: '0.5px',
            transition: 'all 0.2s ease',
            }}
          >
            HelpDesk System
          </Typography>

          {/* Notificações */}
            <IconButton
              color="inherit"
              onClick={handleNotificationMenuOpen}
              sx={{ 
            mr: 1,
            transition: 'all 0.2s ease',
                '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              transform: 'scale(1.05)',
            }
          }}
        >
          <Badge badgeContent={3} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>

          {/* Menu de Notificações */}
          <Menu
            anchorEl={notificationAnchor}
            open={Boolean(notificationAnchor)}
            onClose={handleMenuClose}
            PaperProps={{
              sx: {
                mt: 1,
              minWidth: 320,
              maxHeight: 400,
                overflow: 'auto',
              borderRadius: 0,
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
              border: '1px solid rgba(0, 0, 0, 0.08)',
            }
          }}
        >
          <MenuItem sx={{ py: 2, transition: 'all 0.2s ease' }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                Novo ticket criado
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                Ticket #1234 foi criado por João Silva
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Há 5 minutos
              </Typography>
            </Box>
          </MenuItem>
          <Divider />
          <MenuItem sx={{ py: 2, transition: 'all 0.2s ease' }}>
                <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                Ticket atualizado
                    </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                Ticket #1230 foi atualizado
                  </Typography>
                    <Typography variant="caption" color="text.secondary">
                Há 15 minutos
                    </Typography>
                </Box>
              </MenuItem>
            <Divider />
          <MenuItem sx={{ py: 2, transition: 'all 0.2s ease' }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                Sistema de manutenção
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                Manutenção programada para hoje às 22h
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Há 1 hora
              </Typography>
            </Box>
            </MenuItem>
          </Menu>

          {/* Configurações */}
            <IconButton
              color="inherit"
              onClick={handleSettingsClick}
              sx={{ 
            mr: 1,
            transition: 'all 0.2s ease',
                '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              transform: 'scale(1.05)',
                }
              }}
            >
              <SettingsIcon />
            </IconButton>

          {/* Perfil do Usuário */}
        <IconButton
              onClick={handleProfileMenuOpen}
              sx={{ 
            p: 0,
            border: '2px solid rgba(255, 255, 255, 0.2)',
            borderRadius: 0,
            transition: 'all 0.2s ease',
                '&:hover': {
              border: '2px solid rgba(255, 255, 255, 0.4)',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              transform: 'scale(1.05)',
                }
              }}
            >
              <Avatar
                src={user.avatar}
                sx={{ 
              width: 36, 
              height: 36,
                  backgroundColor: theme.palette.secondary.main,
              borderRadius: 0,
              transition: 'all 0.2s ease',
                }}
              >
                {user.full_name ? user.full_name.charAt(0).toUpperCase() : <PersonIcon />}
              </Avatar>
        </IconButton>

          {/* Menu do Perfil */}
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            PaperProps={{
              sx: {
                mt: 1,
              minWidth: 200,
              borderRadius: 0,
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
              border: '1px solid rgba(0, 0, 0, 0.08)',
            }
          }}
        >
          <MenuItem onClick={handleProfileClick} sx={{ py: 1.5, transition: 'all 0.2s ease' }}>
            <PersonIcon sx={{ mr: 2, fontSize: 20 }} />
              <Typography variant="body2">Meu Perfil</Typography>
            </MenuItem>
          <MenuItem onClick={handleSettingsClick} sx={{ py: 1.5, transition: 'all 0.2s ease' }}>
            <SettingsIcon sx={{ mr: 2, fontSize: 20 }} />
              <Typography variant="body2">Configurações</Typography>
            </MenuItem>
            <Divider />
          <MenuItem onClick={handleLogout} sx={{ color: 'error.main', py: 1.5, transition: 'all 0.2s ease' }}>
              <LogoutIcon sx={{ mr: 2, fontSize: 20 }} />
              <Typography variant="body2">Sair</Typography>
            </MenuItem>
          </Menu>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar; 