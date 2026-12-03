var settings = {
  public:
    "BB-rNO3GBPNODFGJrfWbt6rPzVoLU-PmNoucLD0ouneqSAJuWidieOLISEymN0mBiGDf3Ka9v8R_A82Q3YzcTRQ",

  pushSubscription: null
};


function urlBase64ToUint8Array(base64String) {

  const padding =
    "=".repeat((4 - (base64String.length % 4)) % 4);

  const base64 = (base64String + padding)
    .replace(/\-/g, "+")
    .replace(/_/g, "/");

  const rawData = window.atob(base64);

  const outputArray = new Uint8Array(rawData.length);

  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }

  return outputArray;
}


function determineAppServerKey() {

  return urlBase64ToUint8Array(
    settings.public
  );

}


async function cadastraPWAservidor(nome) {

  console.log("================================");
  console.log("Cadastrando PWA no servidor");
  console.log("Nome:", nome);
  console.log("Subscription:", settings.pushSubscription);
  console.log("================================");

  try {

    const resposta = await fetch("/cadastra", {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        nome: nome,
        key: settings.pushSubscription
      })

    });

    mostra(
      "Resposta /cadastra:"+
      resposta.status+
      resposta.statusText
    );

    if (!resposta.ok) {

      const texto = await resposta.text();

      throw new Error(
        "Erro HTTP " +
        resposta.status +
        ": " +
        texto
      );

    }

    // Não tenta interpretar como JSON.
    const texto = await resposta.text();

    mostra(
      "Servidor respondeu:"+
      texto
    );

    mostra(
      "PWA cadastrado com sucesso."
    );

  } catch (erro) {

    mostra(
      "Erro ao cadastrar PWA:"+
      erro
    );

  }
}


async function usaPush(nome, registration, settings) {

  try {

    mostra(
      "Verificando PushSubscription..."
    );


    // ==================================================
    // Verifica se já existe uma inscrição
    // ==================================================

    let subscription =
      await registration.pushManager.getSubscription();


    // ==================================================
    // Já possui inscrição
    // ==================================================

    if (subscription) {

      mostra(
        "Já possui PushSubscription"
      );

      mostra(
        subscription.toJSON()
      );

    }


    // ==================================================
    // Não possui inscrição
    // ==================================================

    else {

      mostra(
        "Criando nova PushSubscription..."
      );

      subscription =
        await registration.pushManager.subscribe({

          userVisibleOnly: true,

          applicationServerKey:
            determineAppServerKey()

        });

      mostra(
        "Nova PushSubscription criada:"
      );

      mostra(
        subscription.toJSON()
      );

    }


    // ==================================================
    // Salva subscription
    // ==================================================

    settings.pushSubscription = subscription;


    // ==================================================
    // Verifica permissão
    // ==================================================

    if (Notification.permission !== "granted") {

      mostra(
        "Permissão de notificação:"+
        Notification.permission
      );

      return;

    }


    // ==================================================
    // Cadastra no servidor
    // ==================================================

    await cadastraPWAservidor(nome);


  } catch (erro) {

    mostra(
      "Erro ao configurar Push:"+
      erro
    );

  }

}