import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    isLogin: false,
  },
  mutations: {
    login(state) {
      state.isLogin = true;
      // var user = {
      //     username: window.sessionStorage.getItem("username"),
      //     uid: window.sessionStorage.getItem('uid')
      // }
      // localStorage.setItem("LoginState", JSON.stringify(user));
    },
  },
  actions: {
  },
  modules: {
  }
})
