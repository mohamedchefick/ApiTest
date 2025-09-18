import apiRoute from '../../router/api_routes.js'
import http from '../../plugins/https.js'

// get_all_user

export const get_all_user = async (params = { limit: 20, page: 1 }) => {
  const url = apiRoute.baseURL + apiRoute.person.get_all_user
  console.log('URL utilisée pour l’API :', url)
  return await http.get(url, { params })
}