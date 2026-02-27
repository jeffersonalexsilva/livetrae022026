Este arquivo descreve as regras de negócio do sistema, com foco na funcionalidade e na interação com os usuários.
* Cadastro de Clientes:
    * O cliente deve fornecer informações como nome, CEP, e-mail e senha.
    * O e-mail deve ser único e não pode ser usado por outro cliente.
    * A senha deve ter pelo menos 8 caracteres e conter letras maiúsculas, minúsculas, números e caracteres especiais.
    * O CEP deve ser válido e conter 8 dígitos, com formato "00000-000".
    * O sistema deve criar um usuário no Directus com as informações fornecida, criar uma entidade Account e associá-la ao cliente. O nome (description) da Account deve ser o CEP fornecido.
* Login de Clientes:
    * O cliente deve fornecer seu e-mail e senha cadastrados.
    * O sistema deve verificar as credenciais e permitir o login se forem válidas.
* Visualização de consumo:
    * O cliente deve estar logado no sistema.
    * O sistema deve exibir o consumo de energia do cliente no período selecionado.
* Dashboard:
    * O cliente deve estar logado no sistema.
    * O sistema deve fornecer uma visão geral do consumo de energia do cliente, incluindo gráficos e estatísticas.
    * O sistema deve exibir cards no topo da página com as seguintes informações:
        * Consumo total de energia no período selecionado - o padrão é o período de 30 dias.
        * Consumo máximo de energia no período selecionado - o padrão é o período de 30 dias.
        * Consumo mínimo de energia no período selecionado - o padrão é o período de 30 dias.
    * Na área central do sistema, o sistema deve exibir um gráfico de linha com o consumo de energia do cliente no período selecionado. O gráfico deve ter as seguintes configurações:
        * Eixo X: deve exibir as datas no formato "dd/mm/yyyy" para cada ponto no gráfico.
        * Eixo Y: deve exibir o consumo de energia em kW/h.
        * Legenda: deve exibir o período selecionado, por exemplo, "30 dias".

# Critérios de aceite
* Login de Clientes:
    * O cliente deve fornecer seu e-mail e senha cadastrados.
    * O sistema deve verificar as credenciais e permitir o login se forem válidas.
    * Se as credenciais forem inválidas, o sistema deve exibir uma mensagem de erro ao usuário.
    * O botão de login deve ficar desabilitado enquanto o usuário estiver digitando as credenciais e enquanto o sistema estiver processando o login.
    * O sistema deve redirecionar o cliente para a página de visualização de consumo após o login bem-sucedido.
* Visualização de Consumo:
    * O cliente deve estar logado no sistema.
    * O sistema deve exibir o consumo de energia do cliente no período selecionado.
    * O período selecionado deve ser exibido na legenda do gráfico.
    * O usuário deve poder alterar o período selecionado, por exemplo, para 7 dias, 15 dias ou 30 dias.
    * O sistema deve atualizar o gráfico e as informações dos cards automaticamente quando o período selecionado for alterado.
* Dashboard:
    * O cliente deve estar logado no sistema.
    * O sistema deve fornecer uma visão geral do consumo de energia do cliente, incluindo gráficos e estatísticas.
    * O sistema deve exibir cards no topo da página com as seguintes informações:
        * Consumo total de energia no período selecionado - o padrão é o período de 30 dias.
        * Consumo máximo de energia no período selecionado - o padrão é o período de 30 dias.
        * Consumo mínimo de energia no período selecionado - o padrão é o período de 30 dias.