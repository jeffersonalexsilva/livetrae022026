Este arquivo possui as regras de arquitetura do sistema, contendo as diretrizes de back-end, front-end e banco de dados, assim como as tecnologias a serem utilizadas e diagramas de arquitetura.
O sistema será implementado em fases:
* Fase 1 - Implementação com dados mockados
    * Utilizar dados mockados para simular o comportamento do sistema, permitindo o desenvolvimento e testes iniciais sem a necessidade de acesso a dados reais.
    * Utilizar biblioteca faker para gerar dados mockados.
    * Implementar as rotas da API RESTful para simular as interações com o Directus.

* Fase 2 - Implementação com dados reais

# Arquitetura de front-end:
* Utilizar React.js e TypeScript para a construção da interface do usuário.
* Utilizar Redux Toolkit para o gerenciamento de estado global.
* Utilizar React Router para a navegação entre as páginas.
* Utilizar biblioteca de componentes Radix UI (chadcdn) para a construção da interface do usuário.
* Utilizar Vite como bundler para a construção do front-end.
* Estilo de design: utilizar o design system fornecido pela biblioteca Radix UI.
* Utilizar padrão BEM para a nomenclatura de classes CSS.
* Utilizar a biblioteca tailwindcss para a estilização do sistema.
* Utilizar biblioteca de gráficos Chart.js para a construção de gráficos no dashboard.
* Utilizar biblioteca de ícones Tabler para a construção de ícones no sistema.
* Responsividade: garantir que o sistema seja responsivo e funcione bem em diferentes dispositivos e tamanhos de tela.

# Arquitetura de back-end:
* Utilizar Directus como CMS para back-end, com a arquitetura de dados e schemas definidos no Directus [Documentação](https://directus.io/docs/).
    * Implemente a API RESTful para interação com o Directus.
    * Deve utilizar o SDK do Directus para a interação com o Directus.
    * Toda arquitetura de dados e schemas serão definidos no Directus (Collections, Roles e Policies), devendo ser consultada via MCP (directus-teste).
    * Toda interação com o Directus será feita através de uma API RESTful.
* Utilizar biblioteca cors para permitir o acesso à API de diferentes origens.
* As regras de segurança e acesso serão implementadas no back-end, utilizando autorização baseada em roles (RBAC).
* URLs:
    * A API RESTful do Directus será acessada através da URL: https://testetrar.interagencia.com.br.
    * A interface do Directus (MCP) será acessada através da URL: https://testetrae.interagencia.com.br/mcp.
* Tratamento de erros:
    * O sistema deve tratar erros 401, 403 e 500, exibindo mensagens de erro amigáveis ao usuário.
    * Em caso de erro, o sistema deve logar as informações do erro no console para facilitar a depuração.

# Arquitetura de dados
* O sistema possui uma arquitetura de dados relacional, multi-tenant. A collection utilizada para separar os dados de cada cliente é a collection "account".
* As contas dos clientes (login) serão armazenadas na collection "directus_user".

# Variáveis de ambiente
* As variáveis de ambiente serão armazenadas no arquivo ".env" na raiz do projeto.
* As variáveis de ambiente serão utilizadas para configurar o sistema, como as credenciais de acesso ao banco de dados, chaves de API, e URLs de serviços externos.
* As variáveis de ambiente não devem ser commitadas no repositório Git.

# Docker
* O sistema será containerizado utilizando Docker.
* Deverá criar o container para o front-end, utilizando Nginx.
* As configurações do Docker Compose serão fornecidas no arquivo "docker-compose.yml".