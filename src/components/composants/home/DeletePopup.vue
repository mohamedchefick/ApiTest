<template>
  <!-- Affiche la popup de suppression si visible est vrai -->
  <div v-if="visible" class="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
  <!-- Contenu de la popup -->
  <div class="bg-white rounded-xl shadow-lg p-8 w-full max-w-md relative">
  <!-- Titre de la popup -->
  <h2 class="text-xl font-bold mb-4 border-b pb-2 italic text-red-600">Confirmer la suppression</h2>
  <!-- Message de confirmation -->
  <p class="mb-6">Voulez-vous vraiment supprimer l'utilisateur <span class="font-bold">{{ user?.username }}</span> ?</p>
      <!-- Boutons d'annulation et de confirmation -->
      <div class="flex justify-end gap-3">
        <button type="button" @click="$emit('close')" class="border-black border px-4 py-2 rounded-2xl cursor-pointer">Annuler</button>
        <button type="button" @click="$emit('confirm', user?.id)" class="bg-red-600 text-white px-4 py-2 rounded-2xl shadow-2xl cursor-pointer">Confirmer</button>
      </div>
  <!-- Bouton de fermeture -->
  <button @click="$emit('close')" class="absolute top-7 right-7 text-gray-500 hover:text-gray-800 text-2xl cursor-pointer">&CircleTimes;</button>
    </div>
  </div>
</template>

<script setup lang="ts">
// Importation de la fonction defineProps de Vue
import { defineProps } from 'vue'

// Définition de l'interface utilisateur
interface User {
  id: string // Identifiant unique
  username: string // Nom d'utilisateur
}

// Définition des props attendues
defineProps<{ visible: boolean; user: User | null }>()
</script>
<script lang="ts">
// Export par défaut pour l'import dans les autres composants
export default {
  name: 'DeletePopup'
}
</script>

<style scoped>
/* Ajoutez vos styles ici si besoin */
</style>
