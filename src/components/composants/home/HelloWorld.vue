<script setup lang="ts">
// import { get_user_id } from '../../allFucntions/getUserId.js'
// Importation des fonctions Vue
import { ref, onMounted, reactive } from 'vue'
// Importation des icônes SVG (typées en string)
import edite from '../../../assets/icon/edit.svg?url'
import deleteIcon from '../../../assets/icon/delete.svg?url'
// Importation des fonctions JS, typées en any pour éviter les erreurs TS
import { get_all_user } from '../../allFucntions/getAllUser.js'
import { delete_user } from '../../allFucntions/deleteUser.js'
import { update_user } from '../../allFucntions/updateUsers.js'
// import { get_user_id } from '../../allFucntions/getUserId.js'
import DeletePopup from './DeletePopup.vue'
import EditPopup from './EditPopup.vue'

// Interface utilisateur
interface User {
  id: string // Identifiant unique
  email: string // Email
  username: string // Nom d'utilisateur
  created_at: string // Date de création
  updated_at: string // Date de mise à jour
  userUrl?: string // URL utilisateur (optionnel)
}

// Liste des utilisateurs
const users = ref<User[]>([])
// Indicateur de chargement
const loading = ref(true)
// Message d'erreur
const error = ref('')

// Pour l'édition
const showEditModal = ref(false) // Affiche la popup d'édition
const editingUser = ref<User | null>(null) // Utilisateur en cours d'édition
const editForm = reactive({
  username: '', // Nom d'utilisateur
  email: '',    // Email
  password: '', // Mot de passe
  userUrl: ''   // URL utilisateur
})
// Pour la suppression
const deletePopupVisible = ref(false) // Affiche la popup de suppression
const userToDelete = ref<User | null>(null) // Utilisateur à supprimer

// Récupère la liste des utilisateurs depuis l'API
async function fetchUsers() {
  try {
    const res = await get_all_user()
    // Stocke les utilisateurs dans la variable users
    users.value = res.data || res
  } catch (error) {
    // Affiche l'erreur en cas d'échec
    console.error('Erreur lors de la récupération des utilisateurs:', error)
  } finally {
    // Désactive le chargement
    loading.value = false
  }
}

// Supprime un utilisateur via l'API
async function deleteUser(userId: string) {
  try {
    // Appel à la fonction de suppression
    await delete_user(userId)
    // Met à jour la liste locale
    users.value = users.value.filter(user => user.id !== userId)
    // Ferme la popup
    closeDeletePopup()
  } catch (error) {
    // Affiche l'erreur en cas d'échec
    console.error('Erreur lors de la suppression de l\'utilisateur:', error)
  }
}

// Met à jour un utilisateur via l'API
async function updateUser() {
  try {
    if (!editingUser.value) return
    // Prépare les données à envoyer
    const data = {
      password: editForm.password,
      username: editForm.username,
      userUrl: editForm.userUrl
    }
    // Appel à la fonction update_user
    await update_user(data)
    // Met à jour la liste locale
    const index = users.value.findIndex(user => user.id === editingUser.value?.id)
    if (index !== -1) {
      users.value[index] = {
        ...users.value[index],
        username: editForm.username,
        email: editForm.email
      }
    }
    // Ferme la popup d'édition
    showEditModal.value = false
    editingUser.value = null
  } catch (error) {
    // Affiche l'erreur en cas d'échec
    console.error('Erreur lors de la mise à jour de l\'utilisateur:', error)
  }
}

// Ouvre la popup d'édition
function openEditModal(user: User) {
  editingUser.value = { ...user } // Clone l'utilisateur sélectionné
  showEditModal.value = true // Affiche la popup
}

// Ferme la popup d'édition
function closeEditModal() {
  showEditModal.value = false // Cache la popup
  editingUser.value = null // Réinitialise l'utilisateur en édition
}

// Soumet la modification depuis EditPopup
async function handleEditSubmit(form: typeof editForm) {
  if (editingUser.value) {
    // Met à jour le formulaire local
    editForm.username = form.username
    editForm.email = form.email
    editForm.password = form.password
    editForm.userUrl = form.userUrl
    // Lance la mise à jour
    await updateUser()
  }
}

// Ouvre la popup de suppression
function openDeletePopup(user: User) {
  userToDelete.value = user // Définit l'utilisateur à supprimer
  deletePopupVisible.value = true // Affiche la popup
}

// Ferme la popup de suppression
function closeDeletePopup() {
  deletePopupVisible.value = false // Cache la popup
  userToDelete.value = null // Réinitialise l'utilisateur à supprimer
}

// Récupère les utilisateurs au montage du composant
onMounted(fetchUsers)
</script>

<template>
  <div class="h-screen">
    <div class="border my-10 mx-5 rounded-md shadow-2xl">
      <div class="bg-black text-white font-medium text-xl flex justify-between px-10 border-2 border-black rounded-md py-3">
        <div class="w">Nom</div>
        <div class="flex gap-6 w-1/5">
          <div>Modification</div>
          <div>Suppression</div>
        </div>
      </div>
      <div v-if="loading" class="text-center py-5">Chargement...</div>
      <div v-else-if="error" class="text-center py-5 text-red-500">{{ error }}</div>
      <div v-else>
        <div v-for="user in users" :key="user.id" class="border-b mb-2 flex justify-between ps-10 py-3">
          <div class="w-4/5">
            <div class="font-bold">{{ user.username }}</div>
            <div class="text-xs text-gray-500">Créé le : {{ new Date(user.created_at).toLocaleDateString() }}</div>
          </div>
          <div class="flex gap-6 w-1/5">
            <div @click="openEditModal(user)" class="w-1/2">
              <img :src="edite" class="cursor-pointer" alt="Modifier">
            </div>
            <div @click="openDeletePopup(user)" class="w-1/2">
              <img :src="deleteIcon" class="cursor-pointer" alt="Supprimer">
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Popup modale édition -->
    <!-- Composant EditPopup, gère la modification d'utilisateur -->
    <EditPopup
      :visible="showEditModal"
      :user="editingUser"
      @close="closeEditModal"
      @submit="handleEditSubmit"
    />

    <!-- Popup de confirmation de suppression -->
    <!-- Composant DeletePopup, gère la suppression d'utilisateur -->
    <DeletePopup
      :visible="deletePopupVisible"
      :user="userToDelete"
      @close="closeDeletePopup"
      @confirm="deleteUser"
    />
  </div>
</template>

<style scoped>
.read-the-docs {
  color: #888;
}
</style>