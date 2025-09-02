# 🚀 Base sistema NodeJS

## 📋 **Visão Geral**

Sistema moderno e profissional desenvolvido com **React.js** no frontend e **Node.js** no backend, implementando autenticação JWT, níveis de acesso, gerenciamento inteligente de sessão e funcionalidade "Lembrar de Mim".

## ✨ **Funcionalidades Principais**

### 🔐 **Sistema de Autenticação**
- **Login/Registro** com validação de dados
- **JWT (JSON Web Tokens)** para autenticação segura
- **Níveis de acesso** (Usuário e Administrador)
- **Validação de formulários** em tempo real
- **Upload de avatar** durante o registro

### 🕒 **Gerenciamento Inteligente de Sessão**
- **Expiração automática** de sessão (configurável)
- **Avisos inteligentes** antes da expiração
- **Modal de sessão expirada** com redirecionamento automático
- **Verificação periódica** do status da sessão
- **Interceptação de requisições** para detectar falhas de autenticação

### 💾 **Funcionalidade "Lembrar de Mim"**
- **Checkbox "Lembrar de mim"** na tela de login
- **Armazenamento local** das credenciais no navegador
- **Carregamento automático** das credenciais salvas
- **Limpeza automática** em logout e expiração de sessão

### 🎨 **Interface Profissional**
- **Design corporativo** com tema azul escuro
- **Layout responsivo** para desktop, tablet e mobile
- **Componentes Material-UI** para consistência visual
- **Animações suaves** e transições profissionais
- **Sidebar navegacional** com menu categorizado

## 🛠️ **Tecnologias Utilizadas**

### **Frontend**
- **React.js 18** - Framework principal
- **Material-UI (MUI) 5** - Componentes e tema
- **React Router 6** - Navegação entre páginas
- **Axios** - Requisições HTTP
- **CSS Customizado** - Estilos e animações

### **Backend**
- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **MariaDB** - Banco de dados relacional
- **JWT** - Autenticação e autorização
- **Bcrypt** - Criptografia de senhas
- **Multer** - Upload de arquivos
- **Express Validator** - Validação de dados

### **Banco de Dados**
- **MariaDB** - Sistema de gerenciamento de banco de dados
- **Pool de conexões** para melhor performance
- **Estrutura relacional** para usuários e permissões

## 🏗️ **Arquitetura do Sistema**

### **Estrutura de Pastas**
```
├── frontend/                 # Aplicação React
│   ├── src/
│   │   ├── components/       # Componentes React
│   │   ├── hooks/           # Hooks personalizados
│   │   ├── services/        # Serviços de API
│   │   ├── styles/          # Estilos CSS
│   │   ├── theme.js         # Tema Material-UI
│   │   └── App.js           # Componente principal
│   ├── public/              # Arquivos estáticos
│   └── package.json         # Dependências do frontend
├── backend/                  # Servidor Node.js
│   ├── routes/              # Rotas da API
│   ├── middleware/          # Middlewares (auth, validação)
│   ├── uploads/             # Arquivos enviados
│   ├── server.js            # Servidor principal
│   └── package.json         # Dependências do backend
└── README.md                # Este arquivo
```

### **Fluxo de Autenticação**
1. **Usuário faz login** com email e senha
2. **Backend valida** credenciais e retorna JWT
3. **Frontend armazena** token no localStorage
4. **Sistema verifica** periodicamente a validade do token
5. **Avisos aparecem** antes da expiração
6. **Modal de expiração** redireciona para login

## 🚀 **Como Executar o Projeto**

### **Pré-requisitos**
- **Node.js** 16+ instalado
- **MariaDB** ou MySQL configurado
- **Git** para clonar o repositório

### **1. Clonar o Repositório**
```bash
git clone https://github.com/seu-usuario/helpdesk-system.git
cd helpdesk-system
```

### **2. Configurar o Backend**
```bash
cd backend
npm install

# Criar arquivo .env
cp .env.example .env

# Configurar variáveis de ambiente
DB_HOST=localhost
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_NAME=helpdesk_db
JWT_SECRET=sua_chave_secreta_muito_segura

# Iniciar o servidor
npm start
```

### **3. Configurar o Frontend**
```bash
cd frontend
npm install

# Criar arquivo .env
cp env.example .env

# Configurar URL da API
REACT_APP_API_URL=http://localhost:5000/api

# Iniciar a aplicação
npm start
```

### **4. Configurar o Banco de Dados**
```sql
-- Executar o arquivo database.sql no MariaDB
CREATE DATABASE IF NOT EXISTS db;
USE db;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    avatar VARCHAR(255),
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(20) NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('user', 'admin') DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## 🔧 **Configurações do Sistema**

### **Variáveis de Ambiente (Backend)**
```env
DB_HOST=localhost          # Host do banco de dados
DB_USER=root              # Usuário do banco
DB_PASSWORD=123456        # Senha do banco
DB_NAME=db      # Nome do banco
JWT_SECRET=chave_secreta  # Chave para assinar JWT
PORT=5000                 # Porta do servidor
```

### **Variáveis de Ambiente (Frontend)**
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SESSION_CHECK_INTERVAL=300000    # 5 minutos
REACT_APP_SESSION_WARNING_TIME=1800000     # 30 minutos
```

### **Configurações de Sessão**
- **Duração padrão**: 12 horas
- **Verificação**: A cada 5 minutos
- **Aviso amarelo**: 30 minutos antes da expiração
- **Aviso vermelho**: 10 minutos antes da expiração
- **Margem de segurança**: 5 minutos

## 📱 **Funcionalidades por Nível de Acesso**

### **Usuário (user)**
- ✅ Acesso ao dashboard
- ✅ Visualização de estatísticas
- ✅ Navegação pela sidebar
- ✅ Logout da aplicação

### **Administrador (admin)**
- ✅ Todas as funcionalidades do usuário
- ✅ Gerenciamento de usuários
- ✅ Alteração de níveis de acesso
- ✅ Acesso a funcionalidades administrativas

## 🎨 **Tema e Design**

### **Paleta de Cores**
- **Primária**: #2c3e50 (Azul escuro corporativo)
- **Secundária**: #34495e (Azul acinzentado)
- **Sucesso**: #27ae60 (Verde)
- **Aviso**: #f39c12 (Laranja)
- **Erro**: #e74c3c (Vermelho)
- **Info**: #3498db (Azul claro)

### **Componentes Personalizados**
- **Navbar** - Barra de navegação superior
- **Sidebar** - Menu lateral responsivo
- **Dashboard** - Painel principal com estatísticas
- **SessionExpiredModal** - Modal de sessão expirada
- **SessionWarning** - Avisos de expiração de sessão

## 🔒 **Segurança**

### **Autenticação**
- **JWT** com expiração configurável
- **Bcrypt** para hash de senhas
- **Middleware de autenticação** para rotas protegidas
- **Validação de dados** em todas as entradas

### **Proteção de Rotas**
- **Rotas públicas**: Login e registro
- **Rotas privadas**: Dashboard e funcionalidades do sistema
- **Middleware de autorização** para verificar níveis de acesso

### **Validação de Dados**
- **Express Validator** para validação no backend
- **Validação em tempo real** no frontend
- **Sanitização** de entradas do usuário
- **Validação de tipos** e formatos

## 📊 **API Endpoints**

### **Autenticação**
- `POST /api/auth/register` - Registro de usuário
- `POST /api/auth/login` - Login de usuário
- `GET /api/auth/verify` - Verificar token

### **Usuários**
- `GET /api/users/profile` - Perfil do usuário logado
- `PUT /api/users/profile` - Atualizar perfil
- `GET /api/users` - Listar usuários (admin)
- `PUT /api/users/:id/role` - Alterar nível de acesso (admin)

## 🧪 **Testes e Validação**

### **Cenários de Teste**
1. **Registro de usuário** com dados válidos
2. **Login** com credenciais corretas
3. **Validação de formulários** com dados inválidos
4. **Expiração de sessão** e avisos
5. **Funcionalidade "Lembrar de Mim"**
6. **Logout** e limpeza de dados
7. **Upload de avatar** durante registro

### **Validações Implementadas**
- **Nome**: Apenas letras e espaços (mínimo 3 caracteres)
- **Email**: Formato válido de email
- **Telefone**: 10-11 dígitos numéricos
- **Senha**: Mínimo 6 caracteres
- **Confirmação de senha**: Deve coincidir com a senha

## 🚀 **Deploy e Produção**

### **Backend**
```bash
# Build para produção
npm run build

# Usar PM2 para gerenciar processos
npm install -g pm2
pm2 start server.js --name helpdesk-backend
```

### **Frontend**
```bash
# Build para produção
npm run build

# Servir arquivos estáticos com nginx ou similar
```

### **Banco de Dados**
- **Configurar pool de conexões** para produção
- **Implementar backup automático**
- **Configurar índices** para melhor performance

## 🔍 **Debug e Troubleshooting**

### **Problemas Comuns**
- **Erro de conexão com banco**: Verificar credenciais e host
- **JWT inválido**: Verificar JWT_SECRET e expiração
- **CORS**: Verificar configuração no backend
- **Upload de arquivos**: Verificar permissões da pasta uploads

### **Logs e Monitoramento**
- **Console logs** para desenvolvimento
- **Middleware de logging** para produção
- **Monitoramento de sessões** ativas
- **Métricas de performance** da API

## 📚 **Documentação Adicional**

- **[SESSION_MANAGEMENT.md](frontend/SESSION_MANAGEMENT.md)** - Sistema de gerenciamento de sessão
- **[REMEMBER_ME_FEATURE.md](frontend/REMEMBER_ME_FEATURE.md)** - Funcionalidade "Lembrar de Mim"
- **[SETUP.md](frontend/SETUP.md)** - Guia de configuração detalhado

## 🤝 **Contribuição**

### **Como Contribuir**
1. **Fork** o repositório
2. **Crie uma branch** para sua feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. **Push** para a branch (`git push origin feature/AmazingFeature`)
5. **Abra um Pull Request**

### **Padrões de Código**
- **ESLint** para consistência de código
- **Prettier** para formatação
- **Conventional Commits** para mensagens de commit
- **Componentes funcionais** com hooks

## 📄 **Licença**

Este projeto está sob a licença **MIT**. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

⭐ **Se este projeto te ajudou, considere dar uma estrela no repositório!**
