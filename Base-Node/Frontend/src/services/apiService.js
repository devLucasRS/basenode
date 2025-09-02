// Configuração base da API
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Função para fazer requisições HTTP com interceptação de sessão
export const apiRequest = async (endpoint, options = {}, sessionManager = null) => {
  const token = localStorage.getItem('token');
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    
    // Verificar se a sessão expirou
    if (sessionManager && response.status === 401) {
      sessionManager.validateSession(response);
    }
    
    return response;
  } catch (error) {
    console.error('Erro na requisição:', error);
    throw error;
  }
};

// Configurar interceptadores para detectar sessão expirada
export const setupAPIInterseptors = (sessionManager) => {
  if (!sessionManager) return;
  
  // Interceptar todas as requisições fetch
  const originalFetch = window.fetch;
  window.fetch = async (url, options = {}) => {
    try {
      const response = await originalFetch(url, options);
      
      // Verificar se é uma requisição para nossa API e se retornou 401
      if (url.includes(API_BASE_URL) && response.status === 401) {
        sessionManager.validateSession(response);
      }
      
      return response;
    } catch (error) {
      console.error('Erro no fetch interceptado:', error);
      throw error;
    }
  };
};

// Funções específicas da API
export const loginUser = async (credentials) => {
  const response = await apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Erro no login');
  }
  
  return response.json();
};

export const registerUser = async (userData) => {
  const response = await apiRequest('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Erro no registro');
  }
  
  return response.json();
};

export const verifyToken = async () => {
  const response = await apiRequest('/auth/verify');
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Token inválido');
  }
  
  return response.json();
};

export const getUserProfile = async () => {
  const response = await apiRequest('/users/profile');
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Erro ao buscar perfil');
  }
  
  return response.json();
};

export const authAPI = {
  // Login
  login: async (credentials) => {
    const response = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    
    if (response && response.ok) {
      const data = await response.json();
      return data;
    }
    
    throw new Error('Falha no login');
  },

  // Registro
  register: async (userData) => {
    const formData = new FormData();
    
    // Adicionar campos do usuário
    Object.keys(userData).forEach(key => {
      if (key === 'avatar' && userData[key]) {
        formData.append(key, userData[key]);
      } else if (key !== 'avatar') {
        formData.append(key, userData[key]);
      }
    });

    const response = await apiRequest('/auth/register', {
      method: 'POST',
      headers: {}, // Remover Content-Type para FormData
      body: formData,
    });
    
    if (response && response.ok) {
      const data = await response.json();
      return data;
    }
    
    throw new Error('Falha no registro');
  },

  // Verificar token
  verifyToken: async (sessionManager) => {
    const response = await apiRequest('/auth/verify', {
      method: 'GET',
    }, sessionManager);
    
    if (response && response.ok) {
      return true;
    }
    
    return false;
  },
};

export const usersAPI = {
  // Buscar usuários
  getUsers: async (sessionManager) => {
    const response = await apiRequest('/users', {
      method: 'GET',
    }, sessionManager);
    
    if (response && response.ok) {
      const data = await response.json();
      return data;
    }
    
    throw new Error('Falha ao buscar usuários');
  },

  // Buscar usuário por ID
  getUserById: async (id, sessionManager) => {
    const response = await apiRequest(`/users/${id}`, {
      method: 'GET',
    }, sessionManager);
    
    if (response && response.ok) {
      const data = await response.json();
      return data;
    }
    
    throw new Error('Falha ao buscar usuário');
  },

  // Atualizar usuário
  updateUser: async (id, userData, sessionManager) => {
    const response = await apiRequest(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    }, sessionManager);
    
    if (response && response.ok) {
      const data = await response.json();
      return data;
    }
    
    throw new Error('Falha ao atualizar usuário');
  },

  // Deletar usuário
  deleteUser: async (id, sessionManager) => {
    const response = await apiRequest(`/users/${id}`, {
      method: 'DELETE',
    }, sessionManager);
    
    if (response && response.ok) {
      return true;
    }
    
    throw new Error('Falha ao deletar usuário');
  },
};

