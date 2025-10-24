import Vue from 'vue';
import Router from 'vue-router';
import Login from '@/views/loginView.vue';
import Register from '@/views/registrerView.vue';

Vue.use(Router);

export default new Router({
  mode: 'history', // Opcional, para tener URLs sin '#' en la ruta
  routes: [
    {
      path: '/',
      name: 'Login',
      component: Login
    },
    {
      path: '/register',
      name: 'Register',
      component: Register
    }
  ]
});
