export const generateDynamicComponent = (path) => {
  return () => import(`../views/${path}/IndexView.vue`)
}
