import apiRoute from '../../router/api_routes.js'
import http from '../../plugins/https.js'

// delete_user

export const delete_user = async (userId) => {
  const url = apiRoute.baseURL + apiRoute.person.delete_user(userId)
  console.log('URL utilisée pour l’API :', url)
  return await http.delete(url)}