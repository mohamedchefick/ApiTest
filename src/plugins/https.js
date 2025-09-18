import axios from 'axios'
import apiRouter from '../router/api_routes.js'
import router from '../router/index.js'
import { ROUTES } from '../router/routes.js'

const http = axios.create({
  baseURL: apiRouter.baseURL
})

// http.defaults.headers.common['x-api-key'] = import.meta.env.VITE_X_API_KEY

http.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    // console.log('Token récupéré depuis le localStorage :', token)
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

http.interceptors.request.use(
  function (request) {
    if (!request.baseURL.indexOf(apiRouter.baseURL)) {
      console.log('owner site')
    } else {
      console.log('other site')
    }
    return request
  },
  function (error) {
    return error
  }
)

http.interceptors.response.use(
  function (response) {
    return response.data
  },
  function (error) {
    if (error.response && error.response.status === 401) {
      localStorage.clear()
      router
        .replace({
          path: ROUTES.LOGIN,
          query: {},
          params: {}
        })
        .then((r) => console.log(r))
    }
    return Promise.reject(
      error.response || {
        response: { status: error.statusCode, message: error.message }
      }
    )
  }
)

export default http
