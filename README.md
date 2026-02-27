# Portal do Cliente - Energia Renovável

Este projeto implementa um portal do cliente para visualização de consumo de energia.

## Estrutura do Projeto

- `frontend/`: Aplicação React + TypeScript + Vite.
- `backend/`: API BFF em Node.js (Express) + Directus SDK.

## Pré-requisitos

- Node.js (v18+)
- npm

## Como executar (Fase 1 - Dados Mockados)

### Frontend

1. Entre no diretório `frontend`:
   ```bash
   cd frontend
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Execute o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

4. Acesse o portal em `http://localhost:5173`.

### Credenciais de Teste

- **Email**: `cliente@exemplo.com`
- **Senha**: `password123`

Você também pode criar uma nova conta na tela de registro.

## Backend (Fase 2)

O backend está configurado em `backend/` mas não é necessário para a execução da Fase 1, pois o frontend está utilizando serviços mockados (`VITE_USE_MOCK=true`).

Para executar o backend:

1. Entre no diretório `backend`:
   ```bash
   cd backend
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Execute o servidor:
   ```bash
   npm run dev
   ```
