import Vue from 'vue';
import App from './App.vue';
import vuetify from './plugins/vuetify';
import router from './router';
import '@/assets/css/tailwind.css';

import '@fortawesome/fontawesome-free/css/all.css';
import axios from 'axios';

axios.defaults.baseURL = 'http://localhost:3000/api'
Vue.prototype.$http = axios

Vue.config.productionTip = false;

new Vue({
  vuetify,
  router,
  render: h => h(App),
}).$mount('#app');
