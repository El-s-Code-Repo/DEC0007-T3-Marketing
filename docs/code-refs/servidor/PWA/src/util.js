function verificaModoPWA() {

  // Chrome, Edge, Firefox e navegadores compatíveis
  const standalone =
    window.matchMedia("(display-mode: standalone)").matches;

  // Safari no iPhone/iPad
  const iosStandalone =
    navigator.standalone === true;

  if (standalone || iosStandalone) {
    return "INSTALADO";
  }

  return "BROWSER";
}

function mostra(mensagem) {

  const textarea = document.getElementById("log");

  textarea.value += mensagem + "\n";

  // Mantém o scroll na última mensagem
  textarea.scrollTop = textarea.scrollHeight;

}