import apiRoute from '../../router/api_routes.js'
import http from '../../plugins/https.js'

// get_all_user

export const create_user = async (userData) => {
  const url = apiRoute.baseURL + apiRoute.person.create_user
  console.log('URL utilisée pour l’API :', url)
  return await http.post(url, userData)
} 