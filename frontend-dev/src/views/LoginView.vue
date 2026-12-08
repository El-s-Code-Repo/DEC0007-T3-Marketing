<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits<{
  (e: 'go-to-register'): void
}>()

const email = ref('')
const password = ref('')
const isLoading = ref(false)
const statusMessage = ref('')
const errorMessage = ref('')

async function handleLogin() {
  errorMessage.value = ''
  statusMessage.value = ''

  if (!email.value.trim() || !password.value) {
    errorMessage.value = 'Preencha e-mail e senha.'
    return
  }

  isLoading.value = true

  try {
    // TODO: substituir pela chamada real ao backend:
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.value, password: password.value }),
    })
    if(response.ok){
      statusMessage.value = `Login realizado para ${email.value}`
      localStorage.setItem('x-access-token',(await response.json()).token)
    }else{
      if(response.status == 401) errorMessage.value = (await response.json()).reason
      else errorMessage.value = "Internal server error"
    }


  } catch (err:any) {
    console.error('Login failed:', err)
    errorMessage.value = (err.message)
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <section class="auth-container">
    <h2>Entrar</h2>
    <p class="subtitle">Acesse sua conta para cadastrar e consultar seus QR Codes.</p>

    <form class="auth-form" @submit.prevent="handleLogin">
      <div class="form-group">
        <label for="login-email">E-mail</label>
        <input
          id="login-email"
          v-model="email"
          type="email"
          placeholder="seu@email.com"
          autocomplete="email"
          required
        />
      </div>

      <div class="form-group">
        <label for="login-password">Senha</label>
        <input
          id="login-password"
          v-model="password"
          type="password"
          placeholder="••••••••"
          autocomplete="current-password"
          required
        />
      </div>

      <p v-if="errorMessage" class="error-msg">{{ errorMessage }}</p>
      <p v-if="statusMessage" class="status-msg">{{ statusMessage }}</p>

      <button type="submit" class="primary-btn" :disabled="isLoading">
        {{ isLoading ? 'Entrando...' : 'Entrar' }}
      </button>
    </form>

    <p class="switch-auth">
      Ainda não tem conta?
      <button type="button" class="link-btn" @click="emit('go-to-register')">
        Cadastre-se
      </button>
    </p>
  </section>
</template>

<style scoped>
.auth-container {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.auth-container h2 {
  margin: 0;
}

.subtitle {
  margin: 0;
  color: #9ca3af;
  font-size: 0.9rem;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.form-group label {
  font-size: 0.9rem;
  font-weight: 500;
}

.form-group input {
  padding: 0.65rem 0.75rem;
  border: 1px solid #374151;
  border-radius: 6px;
  background-color: #1f2937;
  color: #f9fafb;
  font-size: 0.95rem;
}

.form-group input:focus {
  outline: none;
  border-color: #2563eb;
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

.primary-btn:hover:not(:disabled) {
  background-color: #1d4ed8;
}

.primary-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.switch-auth {
  text-align: center;
  font-size: 0.9rem;
  color: #9ca3af;
  margin: 0;
}

.link-btn {
  background: none;
  border: none;
  color: #60a5fa;
  font-weight: 600;
  cursor: pointer;
  padding: 0;
  font-size: 0.9rem;
}

.link-btn:hover {
  text-decoration: underline;
}

.error-msg {
  color: #ef4444;
  font-size: 0.9rem;
  margin: 0;
}

.status-msg {
  color: #22c55e;
  font-size: 0.9rem;
  margin: 0;
}
</style>