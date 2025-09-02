import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Chip,
  Button,
  Avatar,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Assignment as TicketIcon,
  Settings as SettingsIcon,
  TrendingUp as TrendingIcon,
  People as PeopleIcon,
  Visibility as ViewIcon,
  Edit as EditIcon,
  Add as AddIcon,
  Logout as LogoutIcon,
} from '@mui/icons-material';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import SessionExpiredModal from './SessionExpiredModal';
import useSessionManager from '../hooks/useSessionManager';
import { setupAPIInterseptors } from '../services/apiService';

const Dashboard = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [sidebarOpen, setSidebarOpen] = useState(!isMobile);
  
  // Gerenciamento de sessão
  const sessionManager = useSessionManager();

  // Configurar interceptors da API
  useEffect(() => {
    setupAPIInterseptors(sessionManager);
  }, [sessionManager]);

  const handleSidebarToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleSidebarClose = () => {
    if (isMobile) {
      setSidebarOpen(false);
    }
  };

  // Dados mockados
  const statsCards = [
    {
      title: 'Total de Tickets',
      value: '24',
      change: '+12%',
      icon: <TicketIcon />,
      color: theme.palette.primary.main,
    },
    {
      title: 'Tickets Abertos',
      value: '8',
      change: '+3%',
      icon: <SettingsIcon />,
      color: theme.palette.warning.main,
    },
    {
      title: 'Tickets Resolvidos',
      value: '16',
      change: '+8%',
      icon: <TrendingIcon />,
      color: theme.palette.success.main,
    },
    {
      title: 'Clientes Ativos',
      value: '156',
      change: '+5%',
      icon: <PeopleIcon />,
      color: theme.palette.info.main,
    },
  ];

  const recentTickets = [
    {
      id: '#1234',
      title: 'Problema com login',
      assignedTo: 'João Silva',
      status: 'Aberto',
      priority: 'Alta',
      time: '2 horas atrás',
    },
    {
      id: '#1233',
      title: 'Erro no sistema',
      assignedTo: 'Maria Santos',
      status: 'Em Andamento',
      priority: 'Média',
      time: '4 horas atrás',
    },
    {
      id: '#1232',
      title: 'Dúvida sobre fatura',
      assignedTo: 'Pedro Costa',
      status: 'Resolvido',
      priority: 'Baixa',
      time: '1 dia atrás',
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Aberto':
        return 'warning';
      case 'Em Andamento':
        return 'info';
      case 'Resolvido':
        return 'success';
      default:
        return 'default';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Alta':
        return 'error';
      case 'Média':
        return 'warning';
      case 'Baixa':
        return 'success';
      default:
        return 'default';
    }
  };

  return (
    <Box sx={{ display: 'flex', height: '100vh' }}>
      {/* Sidebar */}
      {isMobile ? (
        <Sidebar
          open={sidebarOpen}
          onClose={handleSidebarClose}
          variant="temporary"
        />
      ) : (
        <Sidebar
          open={sidebarOpen}
          onClose={handleSidebarClose}
          variant="permanent"
        />
      )}

      {/* Conteúdo Principal */}
      <Box
        component="main"
        className="dashboard-main"
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          backgroundColor: theme.palette.background.default,
          // Removido o margin-left que estava causando o espaçamento excessivo
        }}
      >
        {/* Navbar */}
        <Navbar onMenuClick={handleSidebarToggle} />

        {/* Área de Conteúdo */}
        <Box
          className="main-content full-width-container"
          sx={{
            flexGrow: 1,
            mt: '64px', // Altura do navbar
            p: { xs: 2, sm: 3 },
            width: '100%',
            maxWidth: '100%', // Garante que ocupe toda a largura disponível
            boxSizing: 'border-box', // Inclui padding no cálculo da largura
          }}
        >
          {/* Header */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom fontWeight={600}>
              Bem-vindo, Lucas Santos!
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Aqui está um resumo do seu sistema de HelpDesk
            </Typography>
          </Box>

          {/* Cards de Estatísticas */}
          <Grid container spacing={3} className="full-width-container" sx={{ mb: 4, width: '100%' }}>
            {statsCards.map((card, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card 
                  sx={{ 
                    height: '100%',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: theme.shadows[4],
                    }
                  }}
                >
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Box
                        sx={{
                          p: 1,
                          borderRadius: 2,
                          backgroundColor: `${card.color}15`,
                          color: card.color,
                          mr: 2,
                        }}
                      >
                        {card.icon}
                      </Box>
                      <Typography variant="h4" component="div" fontWeight={600}>
                        {card.value}
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      {card.title}
                    </Typography>
                    <Chip
                      label={card.change}
                      size="small"
                      color="success"
                      sx={{ fontSize: '0.75rem' }}
                    />
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* Conteúdo em Duas Colunas */}
          <Grid container spacing={3} className="full-width-container" sx={{ width: '100%' }}>
            {/* Coluna Esquerda - Tickets Recentes */}
            <Grid item xs={12} lg={8}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <Typography variant="h6" component="h2" fontWeight={600}>
                      Tickets Recentes
                    </Typography>
                    <Button
                      variant="contained"
                      startIcon={<AddIcon />}
                      size="small"
                    >
                      + Novo Ticket
                    </Button>
                  </Box>
                  
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {recentTickets.map((ticket, index) => (
                      <Box
                        key={index}
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          p: 2,
                          borderRadius: 2,
                          backgroundColor: theme.palette.background.default,
                          border: `1px solid ${theme.palette.divider}`,
                        }}
                      >
                        <Box sx={{ flexGrow: 1 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                            <Typography variant="subtitle2" fontWeight={600} sx={{ mr: 1 }}>
                              {ticket.id}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {ticket.title}
                            </Typography>
                          </Box>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                            <Typography variant="caption" color="text.secondary">
                              Atribuído a: {ticket.assignedTo}
                            </Typography>
                          </Box>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Chip
                              label={ticket.status}
                              size="small"
                              color={getStatusColor(ticket.status)}
                            />
                            <Chip
                              label={ticket.priority}
                              size="small"
                              color={getPriorityColor(ticket.priority)}
                            />
                            <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
                              {ticket.time}
                            </Typography>
                          </Box>
                        </Box>
                        <Box sx={{ display: 'flex', gap: 1 }}>
                          <Button size="small" startIcon={<ViewIcon />}>
                            Ver
                          </Button>
                          <Button size="small" startIcon={<EditIcon />}>
                            Editar
                          </Button>
                        </Box>
                      </Box>
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            {/* Coluna Direita - Perfil e Ações */}
            <Grid item xs={12} lg={4}>
              <Grid container spacing={3}>
                {/* Card de Perfil do Usuário */}
                <Grid item xs={12}>
                  <Card>
                    <CardContent sx={{ textAlign: 'center' }}>
                      <Avatar
                        sx={{
                          width: 80,
                          height: 80,
                          mx: 'auto',
                          mb: 2,
                          backgroundColor: theme.palette.primary.main,
                          fontSize: '2rem',
                        }}
                      >
                        L
                      </Avatar>
                      <Typography variant="h6" component="h3" gutterBottom fontWeight={600}>
                        Lucas Santos
                      </Typography>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        lucasmvlog3@gmail.com
                      </Typography>
                      <Chip
                        label="Usuário"
                        color="primary"
                        size="small"
                        sx={{ mb: 2 }}
                      />
                      <Button
                        variant="outlined"
                        startIcon={<LogoutIcon />}
                        fullWidth
                        size="small"
                        onClick={() => {
                          // Limpar dados da sessão
                          localStorage.removeItem('token');
                          localStorage.removeItem('user');
                          // Limpar credenciais salvas se existirem
                          localStorage.removeItem('rememberedCredentials');
                          // Redirecionar para login
                          window.location.href = '/login';
                        }}
                        sx={{
                          '&:hover': {
                            backgroundColor: theme.palette.error.main,
                            color: 'white',
                            borderColor: theme.palette.error.main,
                          },
                          transition: 'all 0.2s ease',
                        }}
                      >
                        → Sair
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>

                {/* Card de Ações Rápidas */}
                <Grid item xs={12}>
                  <Card>
                    <CardContent>
                      <Typography variant="h6" component="h3" gutterBottom fontWeight={600}>
                        Ações Rápidas
                      </Typography>
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <Button
                          variant="contained"
                          startIcon={<AddIcon />}
                          fullWidth
                          size="medium"
                        >
                          + Criar Ticket
                        </Button>
                        <Button
                          variant="outlined"
                          startIcon={<PeopleIcon />}
                          fullWidth
                          size="medium"
                        >
                          Gerenciar Clientes
                        </Button>
                        <Button
                          variant="outlined"
                          startIcon={<SettingsIcon />}
                          fullWidth
                          size="medium"
                        >
                          Configurações
                        </Button>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Box>
      </Box>
      
      {/* Modal de Sessão Expirada */}
      <SessionExpiredModal
        open={sessionManager.showExpiredModal}
        onClose={sessionManager.closeExpiredModal}
      />
    </Box>
  );
};

export default Dashboard; 