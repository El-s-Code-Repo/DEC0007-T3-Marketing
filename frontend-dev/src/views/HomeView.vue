<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { Html5QrcodeScanner } from 'html5-qrcode'

const scannedCode = ref<string | null>(null)
const statusMessage = ref<string>('')
let scanner: Html5QrcodeScanner | null = null

function onScanSuccess(decodedText: string) {
  scannedCode.value = decodedText
  statusMessage.value = 'QR Code lido com sucesso! Pronto para enviar ao servidor.'
}

function onScanFailure(_errorMessage: string) {
  // ignorando pra disparar a cada frame sem qr code na tela
}

async function registerCode() {
  if (!scannedCode.value) return

  // TODO: substituir pela chamada real ao backend:
  // await fetch('/api/qrcodes', { method: 'POST', ... })

  let token = localStorage.getItem('x-access-token')
  if (token == null ) token = "" // todo: redirect to login page
  const response = await fetch('/api/claim', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json' ,
      'x-access-token': token
    },
    body: JSON.stringify({ code:scannedCode.value })

  })
  statusMessage.value = `Código "${scannedCode.value}" cadastrado.`
}

onMounted(() => {
  scanner = new Html5QrcodeScanner(
    'qr-reader',
    {
      fps: 10,
      qrbox: { width: 250, height: 250 },
    },
    false
  )
  scanner.render(onScanSuccess, onScanFailure)
})

onBeforeUnmount(() => {
  if (scanner) {
    scanner.clear().catch((err) => console.error('Failed to clear QR scanner:', err))
  }
})
</script>

<template>
  <section class="home-container">
    <h2>Escanear QR Code</h2>
    <p class="subtitle">
      Aponte a câmera para o QR Code da embalagem para cadastrar.
    </p>

    <div id="qr-reader" class="scanner-box"></div>

    <div v-if="scannedCode" class="result-card">
      <p><strong>Código lido:</strong> {{ scannedCode }}</p>
      <button type="button" class="primary-btn" @click="registerCode">
        Cadastrar Código
      </button>
    </div>

    <p v-if="statusMessage" class="status-msg">{{ statusMessage }}</p>
  </section>
</template>

<style scoped>
.home-container {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.subtitle {
  color: #555;
  font-size: 0.95rem;
}

.scanner-box {
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
}

.result-card {
  padding: 1rem;
  border: 1px solid #d0d7de;
  border-radius: 8px;
  background-color: #f6f8fa;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.primary-btn {
  padding: 0.75rem 1rem;
  border: none;
  border-radius: 6px;
  background-color: #2563eb;
  color: #ffffff;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
}

.primary-btn:hover {
  background-color: #1d4ed8;
}

.status-msg {
  color: #15803d;
  font-weight: 500;
}
</style>