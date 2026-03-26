import Vue from 'vue'
import App from './App.vue'
import router from './router'
import iView from 'iview'
import 'iview/dist/styles/iview.css'
import request from './utils/request' // 引入封装的axios
import { BASE_URL } from "@/global";

Vue.config.productionTip = false

// 安装iView
Vue.use(iView)
// 全局挂载axios，项目中可通过this.$axios调用
Vue.prototype.$axios = request
Vue.prototype.$baseUrl=BASE_URL; 
new Vue({
  router,
  render: h => h(App)
}).$mount('#app')