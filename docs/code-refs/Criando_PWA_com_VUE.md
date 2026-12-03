#Criando um PWA com vue

1. vue create meu-pwa
   escolha as opções, selecione PWA. Isso criará o service worker
2. cd meu-pwa
3. npm run service
   Rode localmente para testar

4. npm run build
   gere os arquivos definitivos na pasta de destino /dist

5. cd dist
6. http-serve .
   Crie um servidor web para servir o aplicativo, tipicamente na porta 8080

7. Abra outra janela (shell) e dispare o ngrok

8. acesse o site gerado pelo ngrok usando o seu navegador (no PC ou no smartphone)

9. instale no seu PC ou smartphone o app

10. desligue a Internet do seu PC ou do smartphone e teste o app funcionando offline
