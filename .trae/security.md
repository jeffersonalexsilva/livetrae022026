Este arquivo define as regras de segurança e acesso ao sistema, utilizando autorização baseada em roles (RBAC).
* Autenticação: o sistema utilizará o Directus para autenticação de usuários, com suporte a login com e-mail e senha.
* Autorização: as roles de acesso serão definidas no Directus, com permissões granularas para cada recurso do sistema.
* Regras de segurança: serão implementadas regras de segurança, como validação de entrada, prevenção de ataques CSRF e XSS, e criptografia de senhas.
* httponly: as cookies de sessão serão configuradas com o flag httponly, para evitar acesso via JavaScript.
* cors: o sistema utilizará o pacote cors para permitir o acesso à API de diferentes origens.