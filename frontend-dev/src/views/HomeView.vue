<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { Html5QrcodeScanner } from 'html5-qrcode'

const scannedCode = ref<string | null>(null)
const statusMessage = ref<string>('')
const errorMessage = ref<string>('')
let scanner: Html5QrcodeScanner | null = null

function onScanSuccess(decodedText: string) {
  scannedCode.value = decodedText
  statusMessage.value = ''
  errorMessage.value = ''
}

function onScanFailure(_errorMessage: string) {
  // Ignorado intencionalmente: dispara a cada frame sem QR Code na tela
}

async function registerCode() {
  if (!scannedCode.value) return

  const token = localStorage.getItem('token')
  statusMessage.value = 'Enviando código...'
  errorMessage.value = ''

  try {
    const response = await fetch('/api/claim', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-access-token': token || '',
      },
      body: JSON.stringify({ code: scannedCode.value }),
    })

    const raw = await response.json()
    const result = typeof raw === 'string' ? JSON.parse(raw) : raw
    console.log(response.ok)
    console.log(result.status)

    if (!response.ok) {
      statusMessage.value = ''
      errorMessage.value = `Erro ao cadastrar: ${response.status}`
      return
    }

    statusMessage.value = `Código "${scannedCode.value}" cadastrado com sucesso!`
  } catch (err) {
    console.error('Failed to claim code:', err)
    statusMessage.value = ''
    errorMessage.value = 'Erro de conexão ao cadastrar o código.'
  }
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

    <p v-if="errorMessage" class="error-msg">{{ errorMessage }}</p>
    <p v-if="statusMessage" class="status-msg">{{ statusMessage }}</p>
  </section>
</template>

<style scoped>
.home-container {
  display: flex;
  flex-direction: column;
  color: #dcdcdc;
  gap: 1rem;
}

.subtitle {
  color: #ffffff;
  font-size: 0.95rem;
}

.scanner-box {
  width: 100%;
  background: #595959;
  box-sizing: border-box;
}

.scanner-box:has(video) {
  border: none !important;
}

.scanner-box:has(video) :deep(#qr-reader__scan_region) {
  border: 1px solid #d1d5db;
  overflow: hidden;
}

.scanner-box:has(video) :deep(#qr-reader__dashboard) {
  padding-top: 0.75rem;
}

.scanner-box :deep(video) {
  width: 100% !important;
  height: auto !important;
  display: block;
}

.result-card {
  padding: 1rem;
  border: 1px solid #374151;
  border-radius: 8px;
  background-color: #1f2937;
  color: #f9fafb;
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
  color: #22c55e;
  font-weight: 500;
}

.error-msg {
  color: #ef4444;
  font-weight: 500;
}
</style>