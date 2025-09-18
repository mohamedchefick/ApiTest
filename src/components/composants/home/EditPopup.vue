<template>
  <!-- Affiche la popup d'édition si visible est vrai -->
  <div v-if="visible" class="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
  <!-- Contenu de la popup -->
  <div class="bg-white rounded-xl shadow-lg p-8 w-full max-w-xl relative">
  <!-- Titre de la popup -->
  <h2 class="text-xl font-bold mb-4 border-b pb-2 italic">Modifier les informations de l'utilisateur</h2>
  <!-- Formulaire d'édition -->
  <form @submit.prevent="$emit('submit', form)" class="flex flex-col gap-1">
  <!-- Champ pour le nom d'utilisateur -->
  <div class="italic">Modification du nom de l'utilisateur</div>
  <input v-model="form.username" type="text" placeholder="Nom d'utilisateur" class="border rounded-2xl px-3 py-4 shadow-2xl border-gray-300 focus:outline-none focus:ring-1 focus:ring-[#0abde3] focus:border-[#0abde3] transition-all" />
        <!-- Boutons d'annulation et d'enregistrement -->
        <div class="flex justify-end gap-3 mt-5">
          <button type="button" @click="$emit('close')" class="border-black border px-4 py-2 rounded-2xl cursor-pointer">Annuler</button>
          <button type="submit" class="bg-[#0abde3] hover:text-white duration-200 px-4 py-2 rounded-2xl shadow-2xl  cursor-pointer">Enregistrer</button>
        </div>
  </form>
  <!-- Bouton de fermeture -->
  <button @click="$emit('close')" class="absolute top-7 right-7 text-gray-500 hover:text-gray-800 text-2xl cursor-pointer">&CircleTimes;</button>
    </div>
  </div>
</template>

<script setup lang="ts">
// Importation des fonctions Vue nécessaires
import { defineProps, reactive, watch } from 'vue'

// Définition de l'interface utilisateur
interface User {
  id: string // Identifiant unique
  username: string // Nom d'utilisateur
  email: string // Email
  userUrl?: string // URL de l'utilisateur (optionnel)
}

// Définition des props attendues
const props = defineProps<{ visible: boolean; user: User | null }>()

// Formulaire réactif pour l'édition
const form = reactive({
  username: '', // Champ nom d'utilisateur
  email: '',    // Champ email
  password: '', // Champ mot de passe
  userUrl: ''   // Champ URL utilisateur
})

// Met à jour le formulaire quand l'utilisateur change
watch(() => props.user, (newUser) => {
  if (newUser) {
    form.username = newUser.username
    form.email = newUser.email
    form.password = ''
    form.userUrl = newUser.userUrl || ''
  }
})
</script>