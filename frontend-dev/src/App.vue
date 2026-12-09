<script setup lang="ts">
import { ref, onMounted } from 'vue'
import HomeView from './views/HomeView.vue'
import ListView from './views/ListView.vue'
import LoginView from './views/LoginView.vue'
import RegisterView from './views/RegisterView.vue'

type Page = 'home' | 'list' | 'login' | 'register'

const isAuthenticated = ref(false)
const currentPage = ref<Page>('login')

function handleLoginSuccess(token: string) {
  localStorage.setItem('token', token)
  isAuthenticated.value = true
  currentPage.value = 'home'
}

function handleLogout() {
  localStorage.removeItem('token')
  isAuthenticated.value = false
  currentPage.value = 'login'
}

async function checkSession() {
  const token = localStorage.getItem('token')
  if (!token) {
    handleLogout()
    return
  }

  try {
    const response = await fetch('/api/logincheck', {
      headers: { 'x-access-token': token },
    })

    if (response.ok) {
      isAuthenticated.value = true
      currentPage.value = 'home'
    } else {
      handleLogout()
    }
  } catch (err) {
    console.error('Session check failed:', err)
    handleLogout()
  }
}

onMounted(() => {
  checkSession()
})
</script>

<template>
  <div class="app-layout">
    <header class="app-header">
      <h1>Promoção Nexus Inc.</h1>

      <!-- Menu deslogado: 2 botões -->
      <nav v-if="!isAuthenticated" class="app-nav">
        <button
          type="button"
          :class="{ active: currentPage === 'login' }"
          @click="currentPage = 'login'"
        >
          Login
        </button>
        <button
          type="button"
          :class="{ active: currentPage === 'register' }"
          @click="currentPage = 'register'"
        >
          Cadastre-se
        </button>
      </nav>

      <!-- Menu logado: 3 botões -->
      <nav v-else class="app-nav">
        <button
          type="button"
          :class="{ active: currentPage === 'home' }"
          @click="currentPage = 'home'"
        >
          Escanear
        </button>
        <button
          type="button"
          :class="{ active: currentPage === 'list' }"
          @click="currentPage = 'list'"
        >
          Meus Códigos
        </button>
        <button
          type="button"
          class="logout-btn"
          @click="handleLogout"
        >
          Sair
        </button>
      </nav>
    </header>

    <main class="app-main">
      <!-- Telas públicas -->
      <template v-if="!isAuthenticated">
        <LoginView
          v-if="currentPage === 'login'"
          @go-to-register="currentPage = 'register'"
          @login-success="handleLoginSuccess"
        />
        <RegisterView
          v-else
          @go-to-login="currentPage = 'login'"
        />
      </template>

      <!-- Telas autenticadas -->
      <template v-else>
        <HomeView v-if="currentPage === 'home'" />
        <ListView v-else-if="currentPage === 'list'" />
      </template>
    </main>
  </div>
</template>

<style scoped>
.app-layout {
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  padding: 1rem;
  font-family: system-ui, -apple-system, sans-serif;
}

.app-header {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #e5e7eb;
}

.app-header h1 {
  font-size: 1.4rem;
  margin: 0;
  text-align: center;
  color: #dcdcdc;
}

.app-nav {
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
}

.app-nav button {
  flex: 1;
  padding: 0.5rem;
  border: 1px solid #002155;
  border-radius: 6px;
  background-color: #003cbd;
  color: #cacaca;
  cursor: pointer;
  font-size: 0.85rem;
  white-space: nowrap;
  font-weight: 700;
}

.app-nav button.active {
  background-color: #003cbd;
  color: #ffffff;
  border-color: #ffffff;
  border-width: 3px;
  font-weight: 700;
}

.app-nav button.logout-btn {
  background-color: #ef4444;
  color: #ffffff;
  border-color: #ef4444;
  font-weight: 600;
}

.app-nav button.logout-btn:hover {
  background-color: #dc2626;
}
</style>