let num = 3;

async function enviaMensagem(mensagem) {
  const clientes = await self.clients.matchAll({
    type: "window",
    includeUncontrolled: true
  });

  clientes.forEach(cliente => {
    cliente.postMessage({
      tipo: "LOG",
      mensagem: mensagem
    });
  });

}

// Exemplo


self.addEventListener("install", (event) => {
  console.log("Service Worker: install");
  enviaMensagem("Service Worker: install");

  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  console.log("Service Worker: activate");
    enviaMensagem("Service Worker: activate");


  event.waitUntil(
    clients.claim()
  );
});


// ======================================================
// CLIQUE NA NOTIFICAÇÃO
// ======================================================

self.addEventListener("notificationclick", (event) => {

  console.log("Service Worker: notificationclick");
    enviaMensagem("Service Worker: notificationclick");

  event.notification.close();

  event.waitUntil(
    clients.openWindow("./")
  );

});


// ======================================================
// PUSH RECEBIDO
// ======================================================

self.addEventListener("push", (event) => {

  console.log("================================");
  console.log("PUSH RECEBIDO PELO SERVICE WORKER");
  console.log("================================");
      enviaMensagem("Recebeu PUSH no service worker");

  let data = {};

  try {

    if (event.data) {

      data = event.data.json();

    }

  } catch (erro) {

    console.error(
      "Erro ao interpretar dados do Push:",
      erro
    );

    data = {
      message: event.data
        ? event.data.text()
        : "Push recebido"
    };

  }


  const message =
    data.message ||
    data.body ||
    "Nova mensagem";


  event.waitUntil(

    self.registration.showNotification(
      "Mensagem da sua app maravilhosa",
      {
        body: message,

        icon: "/pwa-192x192.png",

        badge: "/pwa-192x192.png",

        tag: "swc",

        renotify: true,

        data: data
      }
    )

  );

});