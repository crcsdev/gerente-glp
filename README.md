# Gerente GLP

Meu controle de estoque, vendas e caixa para operação de GLP. Funciona offline como PWA e guarda os dados no aparelho.

## Backup

- Exporto e importo o backup em JSON quando quero.
- Entrando com a minha chave STOIC, o backup sobe sozinho a cada alteração para a minha conta, na pasta `gerente-glp`, e tento de novo de hora em hora se ficar pendente. Em outro aparelho, entro com a mesma chave e carrego da conta.

## Chat

- Logado com a minha chave STOIC, converso com os meus amigos aceitos da mesma conta pelo botão "Chat com amigos", sem entrar de novo. O botão mostra quantas mensagens não li.

## Idioma

Interface só em português, sem seletor de idioma: o `<html lang="pt-BR">` fixo é o correto (registrado em 20/12/2026, com teste em `tests/lang.test.mjs`). Se ganhar inglês um dia, o lang passa a seguir o idioma salvo no boot e na troca, como nos outros aplicativos.
