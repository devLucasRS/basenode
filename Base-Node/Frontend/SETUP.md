# 🔧 Configuração do Ambiente - HelpDesk System

## 🚨 Resolvendo o Erro 400 (Bad Request)

### Problema Identificado
O erro 400 está acontecendo porque:
1. **URL da API não configurada** - O frontend está tentando acessar `:5000/api/auth/register` (sem protocolo e host)
2. **Variáveis de ambiente não definidas** - Falta o arquivo `.env` com a URL da API

### ✅ Solução Passo a Passo

#### 1. Criar Arquivo de Variáveis de Ambiente
Crie um arquivo `.env` na pasta `frontend/` com o seguinte conteúdo:

```bash
# Frontend/.env
REACT_APP_API_URL=http://localhost:5000/api
```

**⚠️ IMPORTANTE:** 
- O arquivo deve estar na pasta `frontend/`
- O nome deve ser exatamente `.env` (não `.env.local` ou outro)
- Após criar o arquivo, **REINICIE o servidor React** (npm start)

#### 2. Verificar se o Backend está Rodando
Certifique-se de que o backend está rodando na porta 5000:

```bash
# Na pasta backend/
npm start
# ou
node server.js
```

Você deve ver: `Server is running on port 5000`

#### 3. Verificar Configuração do Backend
No arquivo `backend/server.js`, confirme que as rotas estão configuradas:

```javascript
app.use('/api/auth', require('./routes/auth'));
```

#### 4. Testar a Conexão
Abra o navegador e acesse: `http://localhost:5000/api/auth`
- Deve retornar uma resposta (mesmo que seja um erro 404 para GET)

### 🔍 Debug e Verificação

#### Verificar Console do Navegador
1. Abra o DevTools (F12)
2. Vá para a aba Console
3. Tente fazer o registro
4. Verifique se a URL está correta: `http://localhost:5000/api/auth/register`

#### Verificar Network Tab
1. No DevTools, vá para a aba Network
2. Tente fazer o registro
3. Verifique se a requisição está sendo feita para a URL correta

#### Verificar Variáveis de Ambiente
No console do React, adicione temporariamente:

```javascript
console.log('API URL:', process.env.REACT_APP_API_URL);
```

### 🐛 Problemas Comuns e Soluções

#### Problema: "REACT_APP_API_URL is undefined"
**Solução:** 
- Verifique se o arquivo `.env` está na pasta correta
- Reinicie o servidor React após criar/modificar o `.env`

#### Problema: "Cannot connect to backend"
**Solução:**
- Verifique se o backend está rodando
- Confirme a porta (5000)
- Verifique se não há firewall bloqueando

#### Problema: "CORS error"
**Solução:**
- O backend já tem CORS configurado
- Se persistir, verifique se o backend está rodando

### 📁 Estrutura de Arquivos Esperada

```
frontend/
├── .env                    ← CRIAR ESTE ARQUIVO
├── src/
├── package.json
└── ...

backend/
├── server.js
├── routes/
│   └── auth.js
└── ...
```

### 🚀 Comandos para Executar

```bash
# Terminal 1 - Backend
cd backend
npm install
npm start

# Terminal 2 - Frontend  
cd frontend
# Criar arquivo .env aqui
npm install
npm start
```

### 🔒 Validação dos Dados

O backend espera os seguintes campos:
- `full_name`: Nome completo (mínimo 3 caracteres, apenas letras)
- `email`: Email válido
- `phone`: Telefone (10-11 dígitos, apenas números)
- `password`: Senha (mínimo 6 caracteres)
- `avatar`: Arquivo de imagem (opcional, máximo 5MB)

### 📞 Suporte

Se o problema persistir:
1. Verifique os logs do backend no terminal
2. Verifique o console do navegador
3. Confirme se todas as dependências estão instaladas
4. Verifique se as portas não estão sendo usadas por outros serviços

---

**💡 Dica:** Após criar o arquivo `.env`, sempre reinicie o servidor React para que as variáveis sejam carregadas!
