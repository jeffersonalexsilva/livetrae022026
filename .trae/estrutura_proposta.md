# Estrutura Proposta do Portal do Cliente

Este documento consolida o modelo de dados (Mermaid) e o plano passo a passo para construir o portal do cliente, alinhado aos arquivos `architecture.md`, `pbi.md`, `quality.md` e `security.md`.

## 1. Modelo de Dados (Mermaid)

erDiagram
    ACCOUNT {
      uuid id PK
      string description
      string status
      datetime date_created
      datetime date_updated
    }

    DIRECTUS_USERS {
      uuid id PK
      string email UK
      string status
      uuid role FK
      uuid account FK
      datetime date_created
      datetime date_updated
    }

    CONSUMPTION_READING {
      uuid id PK
      uuid account FK
      date reading_date
      float kwh
      string status
      datetime date_created
      datetime date_updated
    }

    ACCOUNT ||--o{ DIRECTUS_USERS : "contém"
    ACCOUNT ||--o{ CONSUMPTION_READING : "agrega"

Observações:
- Na instância atual do Directus, os campos padrão `status`, `user_created`, `date_created`, `user_updated`, `date_updated` são gerenciados pelo próprio Directus.
- `description` da `account` armazena o CEP (ex.: `88075060`), conforme PBI.
- `consumption_reading` representa séries temporais (X = `reading_date`, Y = `kwh`) para gráficos e KPIs no período.

## 2. Fases de Implementação
- Fase 1: Implementação com dados mockados (interfaces idênticas às chamadas reais; comutação via flag).
- Fase 2: Integração com dados reais do Directus (BFF + SDK + RBAC). A implementação atual usa JWT no header (não cookie HttpOnly).

## 3. Preparação e Padrões
- TypeScript obrigatório; componentes funcionais + Hooks.
- ESLint + Prettier; husky para `pre-commit` (lint e build).
- Variáveis de ambiente (sem commit):
  - Frontend: `VITE_API_BASE_URL`, `VITE_USE_MOCK`.
  - Backend: `DIRECTUS_URL`, `PORT`, `CORS_ORIGIN`, `DIRECTUS_TOKEN` (opcional para service account).
- Convenções: PascalCase para componentes; camelCase para funções/variáveis; evitar `any`.

## 4. Provisionamento Directus (Esquema e RBAC)
- Coleções:
  - `account(id uuid PK, description string, status, date_created, date_updated, ...)`;
  - `consumption_reading(id uuid PK, account -> account.id (N:1), reading_date date INDEX, kwh float, status, date_created, date_updated, ...)`.
- Usuários:
  - A tabela de usuários é `directus_users` (sistema). Na instância atual existe um campo customizado **`account`** (M2O) apontando para `account.id`.
- Índices recomendados: `consumption_reading (account, reading_date)`.
- RBAC:
  - Role `customer`: acesso limitado pela `account` do usuário; políticas para impedir leitura/escrita fora da conta.
  - Role `admin`: manutenção.
- URLs (conforme architecture): API Directus: `https://traetest.interagencia.com.br`; MCP: `https://traetest.interagencia.com.br/mcp`.

### 4.1 Validação do Esquema (MCP)
- `account` existe e contém `id` e `description` (CEP).
- `consumption_reading` existe e possui o campo **`account`** (N:1) para `account`, além de `reading_date` e `kwh`.
- A expansão relacional funciona via API (ex.: `fields: ["account.id", "account.description"]` em `consumption_reading`).

## 5. Fluxos de Cadastro e Autenticação
- Cadastro:
  - Entrada: `name`, `email` (único), `password` (>=8, letras maiúsculas/minúsculas, números e especiais), `cep` (formato `00000-000`).
  - Ações: criar `directus_users` com role `customer`; criar `account(description=cep)`.
- Login:
  - Autenticação delegada ao Directus (`/auth/login` do Directus) via BFF.
  - Implementação atual retorna `access_token` (JWT) em JSON e o Frontend armazena em `localStorage`, enviando `Authorization: Bearer <token>` nas chamadas protegidas.
  - Em evolução (recomendado para produção): trocar para cookie HttpOnly (modo `cookie`/`session`) e adicionar endpoint `/auth/me`.
- Tratamento de erros: 401 (não autenticado), 403 (sem permissão), 422 (validação), 500 (erro interno) com mensagens amigáveis.

## 6. Backend BFF (fino, com SDK do Directus)
- Stack: Node (Express/Fastify) + Directus SDK + `cors`.
- Endpoints:
  - `POST /auth/login`: delega ao Directus via SDK e retorna `{ user, token, expires }`.
  - `POST /auth/logout`: apenas resposta OK (logout é client-side no modelo JWT atual).
  - `POST /auth/register`: **não implementado** na versão atual (requer token administrativo/service account e permissões no Directus).
  - `GET /consumption/:accountId?days=30`: retorna leituras filtradas por `account` e `reading_date >= cutoff`.
- CORS: `origin` explícito (ex.: `http://localhost:5173`) e `credentials: true`.

## 7. Frontend (React + Redux Toolkit + Router + Radix UI + Tailwind + Chart.js)
- Páginas/Rotas:
  - `/login`: formulário com validação; desabilitar botão durante requisição; erro com toast.
  - `/dashboard` (protegida):
    - Cards: total, máximo, mínimo (padrão 30 dias).
    - Filtro de período (30/60/90 dias, custom).
    - Gráfico de linha: X `dd/mm/yyyy`, Y `kWh`, legenda com período.
- Estado: slices `auth` e `consumption`; cliente HTTP comum (`baseURL`, `withCredentials`).
- Acessibilidade/UX: estados vazios; skeletons; mensagens de erro claras.

## 7.1 Fase 2 (Implementação Atual - Guia de Recriação do Zero)
### 7.1.1 Directus (dados e relações)
1. Criar coleção `account` com campo `description` (CEP).
2. Criar coleção `consumption_reading` com campos:
   - `reading_date` (date)
   - `kwh` (float/integer)
   - `account` (M2O → `account.id`)
3. Em `directus_users` (sistema), criar campo customizado:
   - `account` (M2O → `account.id`)
4. RBAC recomendado (role `customer`):
   - `consumption_reading`: `read` apenas quando `account = $CURRENT_USER.account`
   - `account`: `read` apenas quando `id = $CURRENT_USER.account`
   - `directus_users`: permitir `read` apenas de si (ou usar `/users/me`)

### 7.1.2 Backend (BFF)
1. `.env` do backend:
   - `DIRECTUS_URL=https://traetest.interagencia.com.br`
   - `PORT=3000`
   - `CORS_ORIGIN=http://localhost:5173`
2. Rotas:
   - `POST /auth/login`: usa `directus.login({ email, password }, { mode: "json", otp? })`
   - `GET /consumption/:accountId`: usa token do header `Authorization` e filtra `consumption_reading.account`
3. Padrão de autenticação atual:
   - Frontend recebe `token` e envia `Authorization: Bearer <token>` para consumo.
4. Regra crítica para evitar Dashboard vazio:
   - O payload do login deve retornar `user.account` como **string** (id do `account`).
   - Se o Directus retornar `me.account` como objeto, extrair `me.account.id` antes de responder.

### 7.1.3 Frontend
1. `.env` do frontend:
   - `VITE_USE_MOCK=false`
   - `VITE_API_BASE_URL=http://localhost:3000`
2. Auth:
   - Login chama `/auth/login` e salva `token` no `localStorage`.
3. Consumo:
   - Dashboard busca leituras chamando `/consumption/:accountId?days=N`.

### 7.1.4 Checklist para evitar “Dashboard sem dados”
1. Verificar vínculo do usuário:
   - O usuário logado precisa ter `directus_users.account` preenchido (M2O → `account.id`).
   - Se `account` estiver `null`, o Dashboard não terá `accountId` para buscar consumo.
2. Verificar vínculo das leituras:
   - Cada item em `consumption_reading` precisa ter `account` apontando para o mesmo `account.id` do usuário.
3. Verificar janela de datas:
   - O Dashboard filtra por período (`days`). Garanta que existam leituras com `reading_date` dentro do período selecionado (ex.: últimos 30/60/90 dias).
4. Teste mínimo (smoke test):
   - Login no BFF deve retornar `user.account` preenchido.
   - Chamar `GET /consumption/<user.account>?days=60` deve retornar um array com leituras.

## 8. Fase 1 (Dados Mockados)
- Diretório `src/services/mock` com mesmas interfaces dos serviços reais.
- Arquivos `.json` para séries/summary; alternância via `VITE_USE_MOCK=true`.
- Playwright E2E com mocks: login sucesso/erro; dashboard renderiza dados e KPIs.

## 9. Qualidade e Testes
- ESLint/Prettier; proibir `any`.
- Testes:
  - Unit: agregações (total/mín./máx.) e utilitários.
  - Component: Login e Dashboard (renderização e interação básica).
  - E2E (Playwright): happy e error paths principais.
- CI: lint, build, unit, E2E headless; relatórios de cobertura.

## 10. Segurança
- Cookies de sessão HttpOnly + `SameSite` + `Secure` (prod). Se usar cookie-sessão, considerar token CSRF.
- XSS: evitar `dangerouslySetInnerHTML`; sanitização quando necessário.
- CORS: whitelist de origens; `credentials: true`.
- Logs: nunca retornar stack trace bruto ao cliente.

## 11. Observabilidade e Métricas
- Log estruturado no BFF (info/warn/error) com correlação por request-id.
- Opcional: Sentry no front/back.
- Métricas: latência, taxa de erro, throughput de requisições.

## 12. Deploy
- Backend: container com `DIRECTUS_URL`, `COOKIE_NAME`, `CORS_ORIGIN`; HTTPS atrás de proxy.
- Frontend: build Vite e deploy em CDN/edge; `VITE_API_BASE_URL` apontando para o BFF.
- CORS/Cookies: sincronizar domínios e políticas de segurança.

## 13. Transição Fase 1 → Fase 2
- Alternar flag de mock; configurar `.env` de produção.
- Executar E2E contra staging real; validar RBAC/filters por `account_id`.
- Revisar observabilidade e endurecer políticas de segurança.

## 14. Estrutura de Diretórios (Proposta Frontend)
```
src/
  pages/
  components/
  services/
    api/
    mock/
  store/
  hooks/
  types/
  utils/
```

---

Aplica-se em conjunto com as diretrizes de `architecture.md`, `pbi.md`, `quality.md` e `security.md`. Esta documentação serve como referência para os agentes da IDE na criação do sistema.
