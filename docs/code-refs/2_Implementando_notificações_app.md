# Implementando notificações em PWA

## 1) Criação de chaves pública e privada

O primeiro passo é criar uma chave pública e privada para conseguir enviar as notificações. Utilizaremos a biblioteca https://www.npmjs.com/package/web-push que esconde a complexidade e detalhes da comunicação com as diferentes lojas de apps e mantém compatibilidade com os sistemas legados de implementação de notificações push.

Instale o pacote web-push globalmente e depois gere a chave pública e privada:

~~~ text
sudo npm install web-push -g
web-push generate-vapid-keys --json
~~~

O resultado será algo assim:
~~~text
> web-push generate-vapid-keys --json

> {"publicKey":"BGtkbcjrO12YMoDuq2sCQeHlu47uPx3SHTgFKZFYiBW8Qr0D9vgyZSZPdw6_4ZFEI9Snk1VEAj2qTYI1I1YxBXE","privateKey":"I0_d0vnesxbBSUmlDdOKibGo6vEXRO-Vu88QlSlm5j0"}
~~~

Salve essas chaves num arquivo por exemplo **chaves.json** 



A chave privada precisa ser mantida em segredo para uso apenas no servidor, já a chave pública será disponibilizada para os aplicativos móveis PWA.



## 2) No código da aplicação PWA

Você precisa copiar a chave pública para dentro da aplicação PWA.

## 2) No servidor da sua aplicação

Para que o servidor da sua aplicação consiga enviar mensagens, ele precisa informar as suas chaves obtidas no passo anterior e também precisa conhecer o