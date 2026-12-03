var nome = "Fabio";

var settings = {
  public:
    "BB-rNO3GBPNODFGJrfWbt6rPzVoLU-PmNoucLD0ouneqSAJuWidieOLISEymN0mBiGDf3Ka9v8R_A82Q3YzcTRQ",
  pushSubscription: "",
};

let deferredPrompt = null;
let swRegistration ;

// ======================================================
// INSTALAÇÃO DO PWA
// ======================================================


window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();

  deferredPrompt = e;

  const btn = document.getElementById("btnInstall");

  if (btn) {
    btn.style.display = "block";

    btn.onclick = async () => {
      if (!deferredPrompt) {
        return;
      }

      deferredPrompt.prompt();

      const choice = await deferredPrompt.userChoice;

      if (choice.outcome === "accepted") {
        mostra("Usuário aceitou instalar o app");
      } else {
        mostra("Usuário recusou instalar");
      }

      deferredPrompt = null;
      btn.style.display = "none";
    };
  }
});


// ======================================================
// CHAVE VAPID
// ======================================================

function determineAppServerKey() {
  const vapidPublicKey = settings.public;

  return urlBase64ToUint8Array(vapidPublicKey);
}


// ======================================================
// PEDIR PERMISSÃO PARA NOTIFICAÇÃO
// ======================================================

async function inicia() {
  if (!("Notification" in window)) {
    mostra("Este navegador não suporta notificações.");
    return;
  }

  const permission = await Notification.requestPermission();
  let nome = document.getElementById('nome').value;
  mostra("Permissão:"+permission);


    if (permission !== "granted") {
      mostra("Permissão para notificações não concedida.");
      
      return;
    }


    // --------------------------------------------------
    // Configura Push
    // --------------------------------------------------

    await usaPush(nome,swRegistration, settings);


    // --------------------------------------------------
    // TESTE LOCAL
    // --------------------------------------------------


}


// ======================================================
// INICIALIZAÇÃO
// ======================================================

document.addEventListener("DOMContentLoaded", async function () {

  mostra(verificaModoPWA());

  if (!("serviceWorker" in navigator)) {
    mostra("Service Worker não é suportado.");
    return;
  }

  try {

    // --------------------------------------------------
    // Registra o Service Worker
    // --------------------------------------------------

    navigator.serviceWorker.addEventListener("message", function (event) {

    mostra("Mensagem recebida do Service Worker:", event.data);

    mostra(event.data.mensagem);

});
    const registration =   await navigator.serviceWorker.register("./service-worker.js");
      navigator.serviceWorker.addEventListener("message", function (event) {

        mostra("Mensagem recebida do Service Worker:", event.data);

        mostra(event.data.mensagem);

      });
    mostra(
      "Service Worker registrado:"+registration.scope
    );


    // --------------------------------------------------
    // Espera o Service Worker ficar pronto
    // --------------------------------------------------

     swRegistration =
      await navigator.serviceWorker.ready;

    mostra("Service Worker pronto e ativo.");


    // --------------------------------------------------
    // Permissão para notificações
    // --------------------------------------------------


    

  } catch (err) {


    mostra("Erro ao inicializar Service Worker/Push:"+err)

  }

});