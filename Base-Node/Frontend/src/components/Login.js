import React, { useState, useEffect } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Link,
  Box,
  Alert,
  InputAdornment,
  IconButton,
  Fade,
  useTheme,
  alpha,
} from '@mui/material';
import {
  Email as EmailIcon,
  Lock as LockIcon,
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
  Support as SupportIcon,
  Login as LoginIcon,
} from '@mui/icons-material';
import axios from 'axios';
import LoadingSpinner from './LoadingSpinner';
import '../styles/Login.css';

const Login = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  useEffect(() => {
    // Verifica se o usuário já está logado
    const token = localStorage.getItem('token');
    if (token) {
      navigate('/dashboard');
      return;
    }

    // Carregar credenciais salvas se "lembrar de mim" estiver ativo
    const savedCredentials = localStorage.getItem('rememberedCredentials');
    if (savedCredentials) {
      try {
        const { email, password } = JSON.parse(savedCredentials);
        setFormData({ email, password });
        setRememberMe(true);
      } catch (error) {
        console.error('Erro ao carregar credenciais salvas:', error);
        localStorage.removeItem('rememberedCredentials');
      }
    }
  }, [navigate]);

  const validateField = (name, value) => {
    let fieldError = '';
    
    switch (name) {
      case 'email':
        if (!value) {
          fieldError = 'Email é obrigatório';
        } else if (!/\S+@\S+\.\S+/.test(value)) {
          fieldError = 'Email inválido';
        }
        break;
      case 'password':
        if (!value) {
          fieldError = 'Senha é obrigatória';
        } else if (value.length < 6) {
          fieldError = 'Senha deve ter pelo menos 6 caracteres';
        }
        break;
      default:
        break;
    }
    
    return fieldError;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    setFormData({
      ...formData,
      [name]: value,
    });
    
    // Validação em tempo real
    const fieldError = validateField(name, value);
    setErrors({
      ...errors,
      [name]: fieldError,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // Validação completa antes do envio
    const newErrors = {};
    Object.keys(formData).forEach(key => {
      const fieldError = validateField(key, formData[key]);
      if (fieldError) {
        newErrors[key] = fieldError;
      }
    });
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setLoading(true);

    try {
      const response = await axios.post(`${process.env.REACT_APP_API_URL}/auth/login`, formData);
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      
      // Salvar credenciais se "lembrar de mim" estiver ativo
      if (rememberMe) {
        localStorage.setItem('rememberedCredentials', JSON.stringify({
          email: formData.email,
          password: formData.password
        }));
      } else {
        // Remover credenciais salvas se não quiser lembrar
        localStorage.removeItem('rememberedCredentials');
      }
      
      navigate('/dashboard');
    } catch (error) {
      setError(error.response?.data?.message || 'Erro ao fazer login. Verifique suas credenciais.');
    } finally {
      setLoading(false);
    }
  };

  const hasErrors = Object.keys(errors).some(key => errors[key]);
  const isFormValid = formData.email && formData.password && !hasErrors;

  return (
          <Box
        className="main-container animated-background"
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          py: 4,
        }}
      >
      <Container component="main" maxWidth="sm">
        <Fade in timeout={800}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            {/* Header com ícone e título */}
            <Box
              className="login-header"
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                mb: 4,
              }}
            >
              <Box
                className="login-icon-container"
                sx={{
                  width: 80,
                  height: 80,
                  borderRadius: '50%',
                  background: theme.palette.primary.main,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mb: 2,
                  boxShadow: theme.shadows[4],
                }}
              >
                <SupportIcon sx={{ fontSize: 40, color: 'white' }} />
              </Box>
              <Typography
                component="h1"
                variant="h4"
                sx={{
                  fontWeight: 700,
                  color: theme.palette.primary.main,
                  textAlign: 'center',
                  mb: 1,
                }}
              >
                HelpDesk System
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: theme.palette.text.secondary,
                  textAlign: 'center',
                }}
              >
                Faça login para acessar o sistema
              </Typography>
            </Box>

            {/* Formulário */}
            <Paper
              className="glass-effect login-form"
              elevation={8}
              sx={{
                p: 4,
                width: '100%',
                borderRadius: 3,
              }}
            >
              {error && (
                <Alert 
                  severity="error" 
                  sx={{ 
                    mb: 3,
                    borderRadius: 2,
                  }}
                >
                  {error}
                </Alert>
              )}
              
              <form onSubmit={handleSubmit}>
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  id="email"
                  label="Email"
                  name="email"
                  autoComplete="email"
                  autoFocus
                  value={formData.email}
                  onChange={handleChange}
                  disabled={loading}
                  error={!!errors.email}
                  helperText={errors.email}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailIcon color="primary" />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      '&:hover fieldset': {
                        borderColor: theme.palette.primary.main,
                      },
                    },
                  }}
                />
                
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  name="password"
                  label="Senha"
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  autoComplete="current-password"
                  value={formData.password}
                  onChange={handleChange}
                  disabled={loading}
                  error={!!errors.password}
                  helperText={errors.password}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockIcon color="primary" />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle password visibility"
                          onClick={() => setShowPassword(!showPassword)}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      '&:hover fieldset': {
                        borderColor: theme.palette.primary.main,
                      },
                    },
                  }}
                />
                
                {/* Checkbox "Lembrar de mim" */}
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                    mt: 2,
                    mb: 1,
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <input
                      type="checkbox"
                      id="rememberMe"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      style={{
                        width: '18px',
                        height: '18px',
                        marginRight: '8px',
                        accentColor: theme.palette.primary.main,
                      }}
                    />
                    <Typography
                      component="label"
                      htmlFor="rememberMe"
                      variant="body2"
                      sx={{
                        color: theme.palette.text.secondary,
                        cursor: 'pointer',
                        userSelect: 'none',
                        '&:hover': {
                          color: theme.palette.primary.main,
                        },
                      }}
                    >
                      Lembrar de mim
                    </Typography>
                  </Box>
                </Box>
                
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  size="large"
                  disabled={loading || !isFormValid}
                  startIcon={loading ? <LoadingSpinner size={20} showMessage={false} /> : <LoginIcon />}
                  className={`login-button ${loading ? 'loading-button' : ''}`}
                  sx={{
                    mt: 4,
                    mb: 3,
                    py: 1.5,
                    borderRadius: 2,
                    fontSize: '1rem',
                    fontWeight: 500,
                    textTransform: 'none',
                    background: theme.palette.primary.main,
                    '&:hover': {
                      background: theme.palette.primary.dark,
                      transform: 'translateY(-1px)',
                      boxShadow: theme.shadows[4],
                    },
                    '&:disabled': {
                      background: theme.palette.action.disabledBackground,
                      transform: 'none',
                    },
                    transition: 'all 0.2s ease',
                  }}
                >
                  {loading ? 'Entrando...' : 'Entrar no Sistema'}
                </Button>
                
                <Box sx={{ textAlign: 'center' }}>
                  <Link
                    component={RouterLink}
                    to="/register"
                    variant="body2"
                    sx={{
                      color: theme.palette.primary.main,
                      textDecoration: 'none',
                      fontWeight: 500,
                      '&:hover': {
                        textDecoration: 'underline',
                      },
                    }}
                  >
                    Não tem uma conta? Cadastre-se aqui
                  </Link>
                </Box>
              </form>
            </Paper>
            
            {/* Footer */}
            <Typography
              className="login-footer"
              variant="body2"
              sx={{
                mt: 4,
                color: theme.palette.text.secondary,
                textAlign: 'center',
                opacity: 0.7,
              }}
            >
              © 2024 HelpDesk System. Todos os direitos reservados.
            </Typography>
          </Box>
        </Fade>
      </Container>
    </Box>
  );
};

export default Login; 