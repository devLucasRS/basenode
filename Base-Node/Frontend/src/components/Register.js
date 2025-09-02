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
  Avatar,
  InputAdornment,
  IconButton,
  Fade,
  useTheme,
  alpha,
  CircularProgress,
} from '@mui/material';
import {
  Person as PersonIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Lock as LockIcon,
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
  PhotoCamera as PhotoCameraIcon,
  PersonAdd as PersonAddIcon,
} from '@mui/icons-material';
import axios from 'axios';
import LoadingSpinner from './LoadingSpinner';
import '../styles/Login.css';

const Register = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [avatar, setAvatar] = useState(null);
  const [error, setError] = useState('');
  const [previewUrl, setPreviewUrl] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Verifica se o usuário já está logado
    const token = localStorage.getItem('token');
    if (token) {
      navigate('/dashboard');
    }
  }, [navigate]);

  const validateField = (name, value) => {
    let fieldError = '';
    
    switch (name) {
      case 'full_name':
        if (!value) {
          fieldError = 'Nome completo é obrigatório';
        } else if (value.length < 3) {
          fieldError = 'Nome deve ter pelo menos 3 caracteres';
        } else if (!/^[a-zA-ZÀ-ÿ\s]*$/.test(value)) {
          fieldError = 'Nome deve conter apenas letras e espaços';
        }
        break;
      case 'email':
        if (!value) {
          fieldError = 'Email é obrigatório';
        } else if (!/\S+@\S+\.\S+/.test(value)) {
          fieldError = 'Email inválido';
        }
        break;
      case 'phone':
        if (!value) {
          fieldError = 'Telefone é obrigatório';
        } else if (!/^\d{10,11}$/.test(value)) {
          fieldError = 'Telefone deve ter 10 ou 11 dígitos';
        }
        break;
      case 'password':
        if (!value) {
          fieldError = 'Senha é obrigatória';
        } else if (value.length < 6) {
          fieldError = 'Senha deve ter pelo menos 6 caracteres';
        }
        break;
      case 'confirmPassword':
        if (!value) {
          fieldError = 'Confirmação de senha é obrigatória';
        } else if (value !== formData.password) {
          fieldError = 'Senhas não coincidem';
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

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        setError('Arquivo deve ter menos de 5MB');
        return;
      }
      if (!file.type.startsWith('image/')) {
        setError('Por favor, envie um arquivo de imagem');
        return;
      }
      setAvatar(file);
      setPreviewUrl(URL.createObjectURL(file));
      setError(''); // Limpa erro anterior
    }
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
      const formDataToSend = new FormData();
      Object.keys(formData).forEach(key => {
        // Inclui todos os campos, incluindo confirmPassword para validação
        formDataToSend.append(key, formData[key]);
      });
      if (avatar) {
        formDataToSend.append('avatar', avatar);
      }



      const response = await axios.post(`${process.env.REACT_APP_API_URL}/auth/register`, formDataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });


      navigate('/login');
    } catch (error) {

      
      if (error.response?.status === 400) {
        if (error.response.data.errors) {
          // Erros de validação do backend
          const backendErrors = {};
          error.response.data.errors.forEach(err => {
            // Mapeia os nomes dos campos do backend para o frontend
            const fieldName = err.param;
            backendErrors[fieldName] = err.msg;
          });
          setErrors(backendErrors);
          

        } else {
          setError(error.response.data.message || 'Erro na validação dos dados');
        }
      } else {
        setError(error.response?.data?.message || 'Erro ao fazer registro. Tente novamente.');
      }
    } finally {
      setLoading(false);
    }
  };

  const hasErrors = Object.keys(errors).some(key => errors[key]);
  const isFormValid = formData.full_name && formData.email && formData.phone && 
                     formData.password && formData.confirmPassword && !hasErrors;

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
            {/* Header */}
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                mb: 4,
              }}
            >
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
                Criar Conta
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: theme.palette.text.secondary,
                  textAlign: 'center',
                }}
              >
                Preencha os dados para se registrar
              </Typography>
            </Box>

            {/* Formulário */}
            <Paper
              elevation={8}
              sx={{
                p: 4,
                width: '100%',
                borderRadius: 3,
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(10px)',
                border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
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
                {/* Avatar */}
                <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
                  <Box sx={{ position: 'relative' }}>
                    <Avatar
                      src={previewUrl}
                      sx={{ 
                        width: 100, 
                        height: 100, 
                        cursor: 'pointer',
                        border: `3px solid ${theme.palette.primary.main}`,
                      }}
                      onClick={() => document.getElementById('avatar-input').click()}
                    />
                    <IconButton
                      sx={{
                        position: 'absolute',
                        bottom: 0,
                        right: 0,
                        backgroundColor: theme.palette.primary.main,
                        color: 'white',
                        '&:hover': {
                          backgroundColor: theme.palette.primary.dark,
                        },
                      }}
                      onClick={() => document.getElementById('avatar-input').click()}
                    >
                      <PhotoCameraIcon />
                    </IconButton>
                    <input
                      id="avatar-input"
                      type="file"
                      accept="image/*"
                      style={{ display: 'none' }}
                      onChange={handleAvatarChange}
                    />
                  </Box>
                </Box>

                {/* Nome Completo */}
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  id="full_name"
                  label="Nome Completo"
                  name="full_name"
                  autoComplete="name"
                  autoFocus
                  value={formData.full_name}
                  onChange={handleChange}
                  error={!!errors.full_name}
                  helperText={errors.full_name}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonIcon color="primary" />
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

                {/* Email */}
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  id="email"
                  label="Email"
                  name="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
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

                {/* Telefone */}
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  id="phone"
                  label="Telefone"
                  name="phone"
                  autoComplete="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  error={!!errors.phone}
                  helperText={errors.phone}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PhoneIcon color="primary" />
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

                {/* Senha */}
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  name="password"
                  label="Senha"
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  autoComplete="new-password"
                  value={formData.password}
                  onChange={handleChange}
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

                {/* Confirmar Senha */}
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  name="confirmPassword"
                  label="Confirmar Senha"
                  type={showConfirmPassword ? 'text' : 'password'}
                  id="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  error={!!errors.confirmPassword}
                  helperText={errors.confirmPassword}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockIcon color="primary" />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle confirm password visibility"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          edge="end"
                        >
                          {showConfirmPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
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

                {/* Botão de Registro */}
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  size="large"
                  disabled={loading || !isFormValid}
                  startIcon={loading ? <LoadingSpinner size={20} showMessage={false} /> : <PersonAddIcon />}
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
                  {loading ? 'Criando Conta...' : 'Criar Conta'}
                </Button>

                {/* Link para Login */}
                <Box sx={{ textAlign: 'center' }}>
                  <Link
                    component={RouterLink}
                    to="/login"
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
                    Já tem uma conta? Faça login aqui
                  </Link>
                </Box>
              </form>
            </Paper>
          </Box>
        </Fade>
      </Container>
    </Box>
  );
};

export default Register; 