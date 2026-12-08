<script setup lang="ts">
import { ref, onMounted } from 'vue'

interface QrCodeItem {
  _id: string
  number:number
  client_id:string
  date_claimed: number
}

const items = ref<QrCodeItem[]>([])
const isLoading = ref(false)
const errorMessage = ref('')

async function loadItems() {
  isLoading.value = true
  errorMessage.value = ''

  try {
    //
    // const response = await fetch('/api/qrcodes')
    // items.value = await response.json()
    let token = localStorage.getItem('x-access-token')
    if (token == null ) token = "" // todo: redirect to login page
    const response = await fetch('/api/get/tickets', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json' ,
        'x-access-token': token
      },
    })
    let resJson = await response.json()
    console.log(resJson)
    items.value = JSON.parse(resJson)



    // items.value = [
    //   { id: '1', code: 'teste1', createdAt: '06/12/2026 21:37' },
    //   { id: '2', code: 'teste2', createdAt: 'vamo gremio' },
    //   { id: '3', code: '2x1 pro palmeiras :(', createdAt: 'como vamos padronizar data e hora ian?' },
    //   { id: '4', code: 'AHHHHHHHHHHHH', createdAt: 'AHHHHHHHHHHH' },
    // ]
  } catch (err) {
    console.error('Failed to load QR codes:', err)
    errorMessage.value = 'Não foi possível carregar os códigos.'
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  loadItems()
})
</script>

<template>
  <section class="list-container">
    <div class="list-header">
      <h2>Meus Códigos</h2>
      <button type="button" class="refresh-btn" :disabled="isLoading" @click="loadItems">
        {{ isLoading ? 'Atualizando...' : 'Atualizar' }}
      </button>
    </div>

    <p v-if="errorMessage" class="error-msg">{{ errorMessage }}</p>

    <p v-else-if="isLoading" class="info-msg">Carregando códigos...</p>

    <p v-else-if="items.length === 0" class="info-msg">
      Nenhum QR Code cadastrado ainda.
    </p>

    <ul v-else class="code-list">
      <li v-for="item in items" :key="item._id" class="code-item">
        <span class="code-value">{{ item.number }}</span>
        <span class="code-date">{{ new Date(item.date_claimed).toLocaleString() }}</span>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.list-container {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.list-header h2 {
  margin: 0;
}

.refresh-btn {
  padding: 0.4rem 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background-color: #ffffff;
  color: #111827;
  cursor: pointer;
  font-size: 0.85rem;
}

.refresh-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.code-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.code-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.85rem 1rem;
  border: 1px solid #374151;
  border-radius: 8px;
  background-color: #1f2937;
  color: #f9fafb;
}

.code-value {
  font-weight: 600;
  font-family: monospace;
  font-size: 0.95rem;
}

.code-date {
  font-size: 0.8rem;
  color: #9ca3af;
}

.info-msg {
  text-align: center;
  color: #9ca3af;
}

.error-msg {
  color: #ef4444;
  font-weight: 500;
}
</style>