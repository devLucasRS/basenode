# Sistema de Gerenciamento de Sessão

## Visão Geral

Este sistema implementa um gerenciamento inteligente de sessão que detecta automaticamente quando a sessão do usuário está prestes a expirar ou já expirou, proporcionando uma experiência de usuário fluida e segura.

**⚠️ CONFIGURAÇÃO DE TESTE:** A sessão está configurada para expirar em **1 minuto** para facilitar os testes.

## Funcionalidades

### 🔒 **Detecção Automática de Sessão Expirada**
- Verifica o token JWT a cada 10 segundos (para testes)
- Detecta quando o token está prestes a expirar (45 segundos antes)
- Detecta quando o token está muito próximo de expirar (15 segundos antes)
- Intercepta requisições HTTP com status 401 (não autorizado)

### ⚠️ **Sistema de Avisos Inteligente**
- **Aviso Amarelo**: Aparece 45 segundos antes da expiração
- **Aviso Vermelho**: Aparece 15 segundos antes da expiração
- Contador regressivo em tempo real
- Botão para estender a sessão

### 🚨 **Modal de Sessão Expirada**
- Aparece automaticamente quando a sessão expira
- Design limpo e profissional
- Botão direto para fazer login novamente
- Limpa automaticamente os dados da sessão

### 🔄 **Verificações Automáticas**
- A cada 10 segundos (para testes)
- Quando a janela ganha foco
- Quando a página se torna visível
- Ao fazer requisições para a API

## Configuração de Teste

### Backend
```javascript
// Em backend/routes/auth.js
const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '1m' } // Sessão expira em 1 minuto
);
```

### Frontend
```env
# Em frontend/.env
REACT_APP_SESSION_CHECK_INTERVAL=10000    # 10 segundos
REACT_APP_SESSION_WARNING_TIME=45000      # 45 segundos
```

## Como Testar

1. **Fazer login** na aplicação
2. **Aguardar 45 segundos** - deve aparecer o aviso amarelo
3. **Aguardar mais 30 segundos** - deve aparecer o aviso vermelho
4. **Aguardar mais 15 segundos** - deve aparecer a modal de sessão expirada

## Componentes

### `SessionExpiredModal`
Modal que aparece quando a sessão expira completamente.

**Props:**
- `open`: Boolean para controlar visibilidade
- `onClose`: Função para fechar a modal

### `SessionWarning`
Notificação que avisa sobre sessão prestes a expirar.

**Props:**
- `open`: Boolean para controlar visibilidade
- `onClose`: Função para fechar o aviso
- `onExtend`: Função para estender a sessão
- `timeLeft`: Tempo restante em segundos
- `isExpiringSoon`: Boolean para indicar se está muito próximo de expirar

### `useSessionManager`
Hook personalizado que gerencia todo o sistema de sessão.

**Retorna:**
- Estados da sessão
- Funções para gerenciar a sessão
- Funções para validar requisições

## Configuração

### Variáveis de Ambiente
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SESSION_CHECK_INTERVAL=10000  # 10 segundos (para testes)
REACT_APP_SESSION_WARNING_TIME=45000     # 45 segundos (para testes)
```

### Backend
O sistema espera que o backend tenha:
- Rota `/api/auth/verify` para verificar tokens
- Middleware de autenticação que retorna 401 para tokens inválidos
- Tokens JWT com campo `exp` (expiration)

## Uso

### 1. Importar o Hook
```javascript
import useSessionManager from './hooks/useSessionManager';

function MyComponent() {
  const sessionManager = useSessionManager();
  // ... resto do código
}
```

### 2. Usar o Serviço de API
```javascript
import { apiRequest } from './services/apiService';

const response = await apiRequest('/users', {
  method: 'GET'
}, sessionManager);
```

### 3. Integrar no App Principal
```javascript
import SessionExpiredModal from './components/SessionExpiredModal';
import SessionWarning from './components/SessionWarning';

// No componente AppContent
<SessionExpiredModal
  open={sessionManager.showExpiredModal}
  onClose={sessionManager.closeExpiredModal}
/>

<SessionWarning
  open={sessionManager.showWarning}
  onClose={sessionManager.closeWarning}
  onExtend={sessionManager.extendSession}
  timeLeft={sessionManager.warningTimeLeft}
  isExpiringSoon={sessionManager.isExpiringSoon}
/>
```

## Fluxo de Funcionamento

### 1. **Login do Usuário**
- Token JWT é criado com expiração em 1 minuto
- Sistema inicia verificação a cada 10 segundos

### 2. **Aviso Amarelo (45s)**
- Aparece quando faltam 45 segundos
- Usuário pode estender a sessão ou ignorar

### 3. **Aviso Vermelho (15s)**
- Aparece quando faltam 15 segundos
- Contador regressivo em tempo real
- Usuário deve estender a sessão rapidamente

### 4. **Sessão Expirada (0s)**
- Modal aparece automaticamente
- Usuário é redirecionado para login
- Dados da sessão são limpos

## Personalização

### Para Produção
Para usar em produção, altere:

**Backend:**
```javascript
{ expiresIn: '24h' } // ou '7d' para 7 dias
```

**Frontend:**
```env
REACT_APP_SESSION_CHECK_INTERVAL=300000  # 5 minutos
REACT_APP_SESSION_WARNING_TIME=900000    # 15 minutos
```

### Ajustar Tempos de Aviso
No hook `useSessionManager.js`:
```javascript
// Para sessão de 24h
const isTokenExpiringSoon = (token) => {
  // Avisar quando faltar 15 minutos
  return timeUntilExpiry <= 900 && timeUntilExpiry > 300;
};

const isTokenExpiringVerySoon = (token) => {
  // Avisar quando faltar 5 minutos
  return timeUntilExpiry <= 300 && timeUntilExpiry > 0;
};
```

## Troubleshooting

### Problema: Modal não aparece
**Solução:** Verifique se o `useSessionManager` está sendo usado dentro do contexto do `Router`

### Problema: Avisos não aparecem
**Solução:** Verifique se o intervalo de verificação está correto e se o token tem campo `exp`

### Problema: Erro de contexto do Router
**Solução:** Certifique-se de que o hook está sendo usado dentro de um componente que está dentro do `Router`

## Arquivos Principais

- `frontend/src/hooks/useSessionManager.js` - Lógica principal de sessão
- `frontend/src/components/SessionExpiredModal.js` - Modal de sessão expirada
- `frontend/src/components/SessionWarning.js` - Avisos de sessão
- `frontend/src/services/apiService.js` - Interceptação de requisições
- `frontend/src/App.js` - Integração principal
- `backend/routes/auth.js` - Configuração de expiração do JWT
