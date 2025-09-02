import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Box,
  Typography,
  Avatar,
  Chip,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  People as PeopleIcon,
  AttachMoney as FinanceIcon,
  Receipt as InvoiceIcon,
  BarChart as ReportsIcon,
  Settings as SettingsIcon,
  Support as SupportIcon,
  Assignment as TicketsIcon,
  Business as CompanyIcon,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';

const drawerWidth = 260;

const menuItems = [
  {
    text: 'Dashboard',
    icon: <DashboardIcon />,
    path: '/dashboard',
    primary: true,
  },
  {
    text: 'Tickets',
    icon: <TicketsIcon />,
    path: '/tickets',
    primary: true,
  },
  {
    text: 'Clientes',
    icon: <PeopleIcon />,
    path: '/clients',
    primary: true,
  },
  {
    text: 'Suporte',
    icon: <SupportIcon />,
    path: '/support',
    primary: true,
  },
  {
    text: 'Financeiro',
    icon: <FinanceIcon />,
    path: '/finance',
    primary: false,
  },
  {
    text: 'Faturas',
    icon: <InvoiceIcon />,
    path: '/invoices',
    primary: false,
  },
  {
    text: 'Relatórios',
    icon: <ReportsIcon />,
    path: '/reports',
    primary: false,
  },
  {
    text: 'Empresa',
    icon: <CompanyIcon />,
    path: '/company',
    primary: false,
  },
  {
    text: 'Configurações',
    icon: <SettingsIcon />,
    path: '/settings',
    primary: false,
  },
];

const Sidebar = ({ open, onClose, variant = 'permanent' }) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleNavigation = (path) => {
    navigate(path);
    if (isMobile && variant === 'temporary') {
      onClose();
    }
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  const drawerContent = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      

             {/* Menu de Navegação */}
       <Box sx={{ flexGrow: 1, overflow: 'auto' }}>
         <List sx={{ pt: 2 }}>
          {menuItems.map((item, index) => (
            <React.Fragment key={item.text}>
              {index > 0 && item.primary && !menuItems[index - 1].primary && (
                <Divider sx={{ my: 1 }} />
              )}
              <ListItem disablePadding>
                <ListItemButton
                  onClick={() => handleNavigation(item.path)}
                  selected={isActive(item.path)}
                  sx={{
                    mx: 1,
                    borderRadius: 2,
                    mb: 0.5,
                    '&.Mui-selected': {
                      backgroundColor: theme.palette.primary.main,
                      color: 'white',
                      '&:hover': {
                        backgroundColor: theme.palette.primary.dark,
                      },
                      '& .MuiListItemIcon-root': {
                        color: 'white',
                      },
                    },
                    '&:hover': {
                      backgroundColor: theme.palette.action.hover,
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 40,
                      color: isActive(item.path) ? 'white' : theme.palette.text.secondary,
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.text}
                    primaryTypographyProps={{
                      fontSize: '0.875rem',
                      fontWeight: isActive(item.path) ? 600 : 500,
                    }}
                  />
                </ListItemButton>
              </ListItem>
            </React.Fragment>
          ))}
        </List>
      </Box>

      {/* Footer da Sidebar */}
      <Box sx={{ p: 2, textAlign: 'center' }}>
        <Typography variant="caption" color="text.secondary">
          v1.0.0
        </Typography>
      </Box>
    </Box>
  );

  return (
    <Drawer
      variant={variant}
      open={open}
      onClose={onClose}
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          borderRight: `1px solid ${theme.palette.divider}`,
          backgroundColor: theme.palette.background.paper,
        },
      }}
    >
      {drawerContent}
    </Drawer>
  );
};

export default Sidebar; 