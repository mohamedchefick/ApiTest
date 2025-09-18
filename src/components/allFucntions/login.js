import apiRoute from '../../router/api_routes.js'
import http from '../../plugins/https.js'

// Login user
export const login = async (email, password) => {
    return await http.post(apiRoute.auth.login, { email, password })
  }

