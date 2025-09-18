<template>
  <div class="min-h-screen flex items-center justify-center bg-linear-to-tl from-gray-100 to-[#0abde3] italic">
    <div class="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-lg">
      <h1 class="text-3xl font-bold text-center mb-6 text-[#0abde3]">Login</h1>
      <form @submit.prevent="handleLogin" class="space-y-6">
        
        <!-- Email -->
        <div>
          <label for="email" class="block text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            id="email"
            v-model="email"
            required
            class="mt-1 w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#0abde3] focus:border-[#0abde3] transition"
          />
        </div>

        <!-- Password -->
        <div>
          <label for="password" class="block text-sm font-medium text-gray-700">Password</label>
          <input
            type="password"
            id="password"
            v-model="password"
            required
            class="mt-1 w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#0abde3] focus:border-[#0abde3] transition"
          />
        </div>

        <!-- Button -->
        <RouterLink @click="loginUser()" to="/" class="w-full">
            <button
            type="button"
            class="w-full py-3 bg-[#0abde3] text-white font-semibold rounded-xl shadow-lg hover:bg-[#0996bf] transition transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
            Login
            </button>
        </RouterLink>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { login } from '../../components/allFucntions/login.js'
import router from '../../router/index.js'
import { ROUTES } from '../../router/routes.js'

const email = ref('')
const password = ref('')

const handleLogin = () => {
  // logique de connexion
  console.log('Email:', email.value, 'Password:', password.value)
}



const loginUser = async () => {
    try {
      const response: any = await login(email.value, password.value)
      if (response.token) {
        localStorage.setItem('token', response.token)
        console.log('Utilisateur authentifié')
        router.push(ROUTES.HOME)   
   }
    } catch(error: any) {
      console.log(error)
    }
  }


</script>
