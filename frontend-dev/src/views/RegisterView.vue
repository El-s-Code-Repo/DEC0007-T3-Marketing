<script setup lang="ts">
import { ref } from 'vue'


const emit = defineEmits<{
  (e: 'go-to-login'): void
}>()

const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const isLoading = ref(false)
const statusMessage = ref('')
const errorMessage = ref('')

async function handleRegister() {
  errorMessage.value = ''
  statusMessage.value = ''

  if (!name.value.trim() || !email.value.trim() || !password.value || !confirmPassword.value) {
    errorMessage.value = 'Preencha todos os campos.'
    return
  }

  if (password.value !== confirmPassword.value) {
    errorMessage.value = 'As senhas não coincidem.'
    return
  }

  isLoading.value = true

  try {
    const response = await fetch('/api/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: name.value,
        email: email.value,
        password: password.value,
      }),
    })

    if (!response.ok) {
      const data = await response.json().catch(() => ({}))
      errorMessage.value = data.reason || 'Não foi possível concluir o cadastro.'
      return
    }

    statusMessage.value = 'Conta criada com sucesso!'
  } catch (err) {
    console.error('Registration failed:', err)
    errorMessage.value = 'Erro de conexão com o servidor.'
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <section class="auth-container">
    <h2>Criar Conta</h2>
    <p class="subtitle">Cadastre-se para participar da promoção Nexus Inc.</p>

    <form class="auth-form" @submit.prevent="handleRegister">
      <div class="form-group">
        <label for="register-name">Nome</label>
        <input
          id="register-name"
          v-model="name"
          type="text"
          placeholder="Seu nome completo"
          autocomplete="name"
          required
        />
      </div>

      <div class="form-group">
        <label for="register-email">E-mail</label>
        <input
          id="register-email"
          v-model="email"
          type="email"
          placeholder="seu@email.com"
          autocomplete="email"
          required
        />
      </div>

      <div class="form-group">
        <label for="register-password">Senha</label>
        <input
          id="register-password"
          v-model="password"
          type="password"
          placeholder="••••••••"
          autocomplete="new-password"
          required
        />
      </div>

      <div class="form-group">
        <label for="register-confirm-password">Confirmar Senha</label>
        <input
          id="register-confirm-password"
          v-model="confirmPassword"
          type="password"
          placeholder="••••••••"
          autocomplete="new-password"
          required
        />
      </div>

      <p v-if="errorMessage" class="error-msg">{{ errorMessage }}</p>
      <p v-if="statusMessage" class="status-msg">{{ statusMessage }}</p>

      <button type="submit" class="primary-btn" :disabled="isLoading">
        {{ isLoading ? 'Cadastrando...' : 'Cadastrar' }}
      </button>
    </form>

    <p class="switch-auth">
      Já tem uma conta?
      <button type="button" class="link-btn" @click="emit('go-to-login')">
        Entrar
      </button>
    </p>
  </section>
</template>

<style scoped>
.auth-container {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  color: #dcdcdc;
}

.auth-container h2 {
  margin: 0;
}

.subtitle {
  margin: 0;
  color: #ff0000;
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