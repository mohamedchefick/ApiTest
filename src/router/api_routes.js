export default {
  baseURL: import.meta.env.VITE_BASE_URL,
  auth: {
    login: 'auth/login/',
  }, 
  person : {
    get_all_user: 'user/all-user',
    create_user: 'auth/register',
    delete_user: (id) => `user/delete/${id}`,
    update_user: 'user/update',
    // get_user_id: 'user/getById',
  },
}
