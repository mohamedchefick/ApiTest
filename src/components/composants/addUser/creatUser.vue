<script setup lang="ts">
import { ref } from 'vue'
import { create_user } from '../../allFucntions/addUsers.js'
import { useAuthStore } from '../../../store/auth.js'

const authStore = useAuthStore()

// Champs du formulaire, réactifs
const email = ref('') // Email de l'utilisateur
const username = ref('') // Username de l'utilisateur
const password = ref('') // Mot de passe
const error = ref<string | null>(null) // Pour afficher une erreur éventuelle

// Fonction asynchrone pour créer un utilisateur
async function createUser() {
  // Création de l'objet utilisateur au format attendu par l'API
  const newUser = {
    email: email.value,      // Récupère l'email saisi
    username: username.value, // Récupère le username saisi
    password: password.value,  // Récupère le mot de passe saisi
    userUrl: "https://example.com/my-first-post"
  }
  try {
    // Appel à la fonction d'API pour créer l'utilisateur
    const response = await create_user(newUser)
    // Affiche la réponse dans la console
    console.log('Utilisateur créé:', response)
    // Réinitialise les champs du formulaire après succès
    email.value = ''
    username.value = ''
    password.value = ''
    error.value = null
    return response // Retourne la réponse pour un usage ultérieur
    // window.location.reload()

  } catch (err) {
    // En cas d'erreur, affiche l'erreur dans la console
    console.error('Erreur lors de la création de l\'utilisateur:', err)
    // Stocke le message d'erreur pour l'afficher dans l'UI
    error.value = 'Erreur lors de la création de l\'utilisateur'
    return null // Retourne null en cas d'échec
  }
}

// Fonction pour gérer la déconnexion
function logout() {
  authStore.logout()
  window.location.reload()
}

</script>

<template>
  <div class="p-2 flex justify-end">
    <div class="bg-red-500 text-white font-bold w-40 py-3 text-center rounded-2xl hover:scale-105 transition-transform cursor-pointer" @click="logout">
      Deconnexion
    </div>
  </div>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-gray-100">
    <div class="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-3xl">
      <!-- Titre -->
      <h1 class="text-4xl font-bold text-center text-gray-800 mb-10">
        Créer un <span class="text-[#0abde3] italic">Utilisateur</span>
      </h1>

      <!-- Formulaire -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <!-- Email -->
        <div class="relative">
          <input
            v-model="email"
            type="email"
            id="email"
            placeholder=" "
            class="peer w-full px-4 pt-6 pb-2 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
          />
          <label
            for="email"
            class="absolute left-4 top-2 text-gray-500 text-sm transition-all peer-placeholder-shown:top-6 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-sm peer-focus:text-[#0abde3]"
          >
            Email
          </label>
        </div>

        <!-- Nom d'utilisateur -->
        <div class="relative">
          <input
            v-model="username"
            type="text"
            id="username"
            placeholder=" "
            class="peer w-full px-4 pt-6 pb-2 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
          />
          <label
            for="username"
            class="absolute  text- left-4 top-2 text-gray-500 text-sm transition-all peer-placeholder-shown:top-6 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-sm peer-focus:text-[#0abde3]"
          >
            Nom d'utilisateur
          </label>
        </div>

        <!-- Mot de passe -->
        <div class="relative md:col-span-2">
          <input
            v-model="password"
            type="password"
            id="password"
            placeholder=" "
            class="peer w-full px-4 pt-6 pb-2 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
          />
          <label
            for="password"
            class="absolute left-4 top-2 text-gray-500 text-sm transition-all peer-placeholder-shown:top-6 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-sm peer-focus:text-[#0abde3]"
          >
            Mot de passe
          </label>
        </div>
      </div>

      <!-- Bouton -->
      <div class="mt-10 flex justify-center">
        <button
          @click="createUser"
          class="w-full md:w-auto  hover:bg-[#0abde3] hover:text-white font-semibold px-8 py-3 rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer"
        >
          Créer l'utilisateur
        </button>
      </div>

      <!-- Erreur -->
      <div v-if="error" class="text-red-600 text-center mt-4 font-medium">
        {{ error }}
      </div>
    </div>
  </div>
</template>

<style>
.text{
  font-size: 30opx;
}
</style>