import apiRoute from '../../router/api_routes.js'
import http from '../../plugins/https.js'

// get-user

export const get_user_id = async (userId) => {
  const url = apiRoute.baseURL + apiRoute.person.get_user_id(userId)
  console.log('URL utilisée pour l’API :', url)
  return await http.get(url)
}
