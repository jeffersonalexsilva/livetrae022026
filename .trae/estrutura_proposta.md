# Estrutura Proposta do Portal do Cliente

Este documento consolida o modelo de dados (Mermaid) e o plano passo a passo para construir o portal do cliente, alinhado aos arquivos `architecture.md`, `pbi.md`, `quality.md` e `security.md`.

## 1. Modelo de Dados (Mermaid)

```mermaid
erDiagram
    ACCOUNT {
      uuid id PK
      string description
      datetime created_at
      datetime updated_at
    }

    DIRECTUS_USER {
      uuid id PK
      string email UNIQUE
      string password_hash
      string status
      uuid role_id
      datetime created_at
      datetime updated_at
    }

    CUSTOMER_PROFILE {
      uuid id PK
      uuid user_id FK
      uuid account_id FK
      string name
      string cep
      string address
      datetime created_at
      datetime updated_at
    }

    CONSUMPTION_READING {
      uuid id PK
      uuid account_id FK
      date reading_date
      float kwh
      datetime created_at
      datetime updated_at
    }

    ACCOUNT ||--o{ CUSTOMER_PROFILE : "contém"
    DIRECTUS_USER ||--|| CUSTOMER_PROFILE : "1:1"
    ACCOUNT ||--o{ CONSUMPTION_READING : "agrega"
```

Observações:
- `description` da `ACCOUNT` armazena o CEP informado no cadastro (fase PBI).
- `CUSTOMER_PROFILE` vincula o usuário Directus (`user_id`) à `ACCOUNT` e concentra dados do cliente.
- `CONSUMPTION_READING` representa séries temporais (datas em `dd/mm/yyyy`, eixo Y em kWh) para gráficos e KPIs (total, máximo, mínimo) no período.

## 2. Fases de Implementação
- Fase 1: Implementação com dados mockados (interfaces idênticas às chamadas reais; comutação via flag).
- Fase 2: Integração com dados reais do Directus (SDK + RBAC + cookies HttpOnly).

## 3. Preparação e Padrões
- TypeScript obrigatório; componentes funcionais + Hooks.
- ESLint + Prettier; husky para `pre-commit` (lint e build).
- Variáveis de ambiente (sem commit):
  - `VITE_API_BASE_URL`, `DIRECTUS_URL`, `CORS_ORIGIN`, `NODE_ENV`, `COOKIE_NAME`, `SESSION_TTL`.
- Convenções: PascalCase para componentes; camelCase para funções/variáveis; evitar `any`.

## 4. Provisionamento Directus (Esquema e RBAC)
- Coleções:
  - `account(id uuid PK, description string)`;
  - `customer_profile(id uuid PK, user_id -> directus_users.id (1:1), account_id -> account.id (N:1), name, cep, address)`;
  - `consumption_reading(id uuid PK, account_id -> account.id (N:1), reading_date date INDEX, kwh float)`.
- Índices: `consumption_reading (account_id, reading_date)`.
- RBAC:
  - Role `customer`: acesso limitado pela `account_id` do usuário; políticas para impedir leitura/escrita fora da conta.
  - Role `admin`: manutenção.
- URLs (conforme architecture): API Directus: `https://testetrar.interagencia.com.br`; MCP: `https://testetrae.interagencia.com.br/mcp`.

## 5. Fluxos de Cadastro e Autenticação
- Cadastro:
  - Entrada: `name`, `email` (único), `password` (>=8, letras maiúsculas/minúsculas, números e especiais), `cep` (formato `00000-000`).
  - Ações: criar `directus_users` com role `customer`; criar `account(description=cep)`; criar `customer_profile` vinculando `user_id` e `account_id`.
- Login:
  - Autenticação via Directus; sessão em cookie HttpOnly (`SameSite=Lax`/`Strict`, `Secure` em produção).
  - Frontend envia credenciais com `credentials: include`.
- Tratamento de erros: 401 (não autenticado), 403 (sem permissão), 422 (validação), 500 (erro interno) com mensagens amigáveis.

## 6. Backend BFF (fino, com SDK do Directus)
- Stack: Node (Express/Fastify) + Directus SDK + `cors`.
- Endpoints:
  - `POST /auth/register`: cadastro com validações e criação encadeada (`directus_users` → `account` → `customer_profile`).
  - `POST /auth/login`: delega ao Directus; define cookie HttpOnly.
  - `POST /auth/logout`: invalida sessão.
  - `GET /consumption?period=30d|custom`: séries de consumo filtradas por `account` e período.
  - `GET /dashboard/summary?period=30d`: total, máximo, mínimo no período.
- Middlewares: CORS com `origin` explícito e `credentials: true`; resolução de `account_id` do usuário autenticado; tratamento unificado de erros.

## 7. Frontend (React + Redux Toolkit + Router + Radix UI + Tailwind + Chart.js)
- Páginas/Rotas:
  - `/login`: formulário com validação; desabilitar botão durante requisição; erro com toast.
  - `/dashboard` (protegida):
    - Cards: total, máximo, mínimo (padrão 30 dias).
    - Filtro de período (30/60/90 dias, custom).
    - Gráfico de linha: X `dd/mm/yyyy`, Y `kWh`, legenda com período.
- Estado: slices `auth` e `consumption`; cliente HTTP comum (`baseURL`, `withCredentials`).
- Acessibilidade/UX: estados vazios; skeletons; mensagens de erro claras.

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
