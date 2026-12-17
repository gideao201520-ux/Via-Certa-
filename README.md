# Entrega Rápida – Sistema de Rastreamento Individual

Sistema simples e privado de rastreamento de entregas em tempo real.
Feito para prestador individual + clientes parceiros.

## O que o sistema faz

- Você cria o pedido pelo painel
- Gera um link único de rastreamento
- Envia o link para o cliente no WhatsApp
- Ativa o GPS no celular e atualiza os status
- O cliente acompanha tudo em tempo real no link

## Como usar

1. Acesse o painel: `/prestador/login.html`
2. Faça login com o e-mail e senha criados no Supabase
3. Crie uma nova entrega
4. Copie o link de rastreamento e envie para o cliente
5. Ative o GPS e atualize os status conforme a entrega avança

## Configuração

As chaves do Supabase estão no arquivo `js/supabase-config.js`.
