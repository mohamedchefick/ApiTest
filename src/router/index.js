// src/router/index.js ou src/router.js
import { createRouter, createWebHistory } from 'vue-router'
// import Home from '../views/home/IndexView.vue'
// import Login from '../views/login/IndexView.vue'
import { ROUTES } from './routes'
import { generateDynamicComponent } from '../plugins/LoaderView.js'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes:[
    // Page d'accueil, nécessite l'authentification
    {
      path: ROUTES.HOME,
      name: 'Home',
      component: generateDynamicComponent('home', 'IndexView'),
      meta: { requiresAuth: true },
    },
    // Page de login
    {
      path: ROUTES.LOGIN,
      name: 'Login',
      component: generateDynamicComponent('login', 'IndexView'),
    },
    // Redirection par défaut : toute autre URL va vers login
    {
      path: '/:pathMatch(.*)*',
      redirect: ROUTES.LOGIN,
    },
  ]
})

router.beforeEach((to, from, next) => {
  // Vérifie si la route nécessite l'authentification
  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth)
  // Vérifie si l'utilisateur est authentifié
  const isAuthenticated = !!localStorage.getItem('token')

  // Si la route nécessite l'authentification et que l'utilisateur n'est pas connecté, redirige vers login
  if (requiresAuth && !isAuthenticated) {
    next({ path: ROUTES.LOGIN })
  } else if (to.path === ROUTES.LOGIN && isAuthenticated) {
    // Si l'utilisateur est déjà connecté et tente d'accéder au login, redirige vers l'accueil
    next({ path: ROUTES.HOME })
  } else {
    next()
  }
})

export default router