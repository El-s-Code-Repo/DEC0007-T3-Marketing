# *Push notifications*

Um dos recursos mais interessantes em aplicativos móveis é a comunicação via notificações push. Uma notificação push é uma mensagem originada na empresa que desenvolveu o app e que chega até o *smartphone* do cliente, mesmo que naquele momento a aplicação não estivesse rodando. Sem as notificações push  o cliente apenas ficaria sabendo que uma mensagem nova está disponível para leitura se ele estivesse com o app rodando.

Notificações push é muito comum em aplicativos como Telegram, Whatsapp, mercado livre, amazon, etc. As mensagens são enviadas para notificar que alguem evento de interesse ocorreu (uma mensagem nova que não foi lida, a compra de um produto foi aceita, o produto saiu para entrega, etc).


## Estrutura de envio de mensagens

Vamos imaginar um cenário: Você desenvolveu um app móvel de uma loja. O app permite que os clientes vejam os produtos da loja com os precos e informações detalhadas. Periodicamente algum produto entra em promoção (exemplo: computador) e neste caso a loja deseja enviar uma mensagem informando aos cliente que já compraram computadores que existe uma promoção de interesse. 


Quando uma promoção nova é cadastrada no back-end, realiza-se uma pesquisa e encontra-se quais clientes adquiriram no passado o mesmo item. Agora o back-end deve enviar uma mensagem para cada um dos clientes. 

### Criação de uma chave privada e pública para uso do back-end

No back-end deve-se criar uma chave pública e privada fazendo uma solicitação de um serviço as lojas de aplicativos. A parte privada deve ser mantida em segredo no back-end e a parte pública será disponibilizada para uso pelos aplicativos PWA.

### Criação de um ID único para a aplicação móvel

Quando o cliente roda o app, deve-se enviar uma  uma solicitação para os servidores do google/apple para  criar uma identificação única. Esse pedido leva em conta a chave pública que foi disponibilizada pelo back-end. O app também pode consultar se já existe uma identificação gerada para o app. Essa identificação é gerada também com base na instalação do app, assim, se o app for removido e re-instalado, uma nova identificação será gerada. Teoricamente se o app rodar e em cada vez fizer a solicitação usando a mesma chave pública deve receber como resposta a mesma identificação.

### Como o back-end sabe para qual cliente enviar a mensagem ?

Para que o back-end da loja consiga enviar mensagens para esse cliente, o back-end precisa conhecer essa identificação do cliente. O app então envia essa identificação acessado uma rota para cadastro de identificações. Assim, no back-end será armazenado os dados do cliente (credenciais e outras informações) e também a sua identificação para envio de notificações.

### Para o back-end enviar uma mensagem


 O envio da mensagem não é direto. Ele é realizado utilizando-se os servidores do google/apple. O back-end faz uma chamada a esses serviços enviando os dados da mensagem e o destinatário (ID) e sua chave privada e esses prestadores de serviços realizam o envio da mensagem.

 ### Como a mensagem é recebida

 A mensagem é recebida pelo sistema operacional do smartphone e repassada para o service-worker. Existe um evento no service-worker que é disparado quando a recepção de uma mensagem ocorre. Se o app estiver fechado, o service-worker ira mostrar na tela que uma mensagem chegou do site da empresa. Caso a notificação seja clicada, o aplitivo móvel será executado.

 Se a aplicação estiver rodando no momento em que a notificação chegar, a mensagem será recebida via service-worker diretamente na aplicação e assim a aplicação móvel será capaz de mostrar a mensagem com mais recursos.