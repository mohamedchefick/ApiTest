import apiRoute from '../../router/api_routes.js'
import http from '../../plugins/https.js'

// update_user

export const update_user = async (data) => {
  const url = apiRoute.baseURL + apiRoute.person.update_user
  console.log('URL utilisée pour l’API :', url)
  // On envoie les données à modifier dans le body
  return await http.patch(url, data)
}
