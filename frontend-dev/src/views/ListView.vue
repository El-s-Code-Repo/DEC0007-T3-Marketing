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

async function registerWebNotif(){
  try{
    const token = localStorage.getItem('token')
    const response = await fetch('/api/get/tickets', {
      headers: {
        'x-access-token': token || '',
      },
    })

  }catch (e) {
    console.log(e)
  }
}

async function loadItems() {
  isLoading.value = true
  errorMessage.value = ''

  try {
    const token = localStorage.getItem('token')
    const response = await fetch('/api/get/tickets', {
      headers: {
        'x-access-token': token || '',
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }

    const raw = await response.json()
    const tickets = typeof raw === 'string' ? JSON.parse(raw) : raw

    items.value = tickets.map((t: any) => ({


      _id: String(t._id),
      number: String(t.number ?? t._id),
      date_claimed: t.date_claimed
        ? new Date(t.date_claimed).toLocaleString('pt-BR')
        : 'Sem data',
    }))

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
      <button type="button" class="register-btn"  @click="registerWebNotif">
        receber notificações
      </button>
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
<!--        <span class="test">{{ item }}</span>-->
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
  color: #dcdcdc;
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

.register-btn{
  padding: 0.4rem 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background-color: #ffffff;
  color: #111827;
  cursor: pointer;
  font-size: 0.85rem;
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