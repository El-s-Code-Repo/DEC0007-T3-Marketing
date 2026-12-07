<script setup lang="ts">
import { ref } from 'vue'
import HomeView from './views/HomeView.vue'
import ListView from './views/ListView.vue'
import LoginView from './views/LoginView.vue'
import RegisterView from './views/RegisterView.vue'

type Page = 'home' | 'list' | 'login' | 'register'

const currentPage = ref<Page>('home')
</script>

<template>
  <div class="app-layout">
    <header class="app-header">
      <h1>Promoção Nexus Inc.</h1>
      <nav class="app-nav">
        <button
          type="button"
          :class="{ active: currentPage === 'home' }"
          @click="currentPage = 'home'"
        >
          Início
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
          Cadastro
        </button>
      </nav>
    </header>

    <main class="app-main">
      <HomeView v-if="currentPage === 'home'" />

      <ListView v-else-if="currentPage === 'list'" />

      <LoginView
        v-else-if="currentPage === 'login'"
        @go-to-register="currentPage = 'register'"
      />

      <RegisterView
        v-else-if="currentPage === 'register'"
        @go-to-login="currentPage = 'login'"
      />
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
}

.app-nav {
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
}

.app-nav button {
  flex: 1;
  padding: 0.5rem;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background-color: #ffffff;
  color: #111827;
  cursor: pointer;
  font-size: 0.85rem;
  white-space: nowrap;
}

.app-nav button.active {
  background-color: #2563eb;
  color: #ffffff;
  border-color: #2563eb;
  font-weight: 600;
}

.placeholder {
  text-align: center;
  padding: 2rem 1rem;
  color: #6b7280;
}
</style>