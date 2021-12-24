import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    isLogin: false,
    isAdminLogin: false,
    avatar_url: "",
    // search: {
    //   keyword: "",
    //   option: "",
    //   isAdvance: false,
    // }
  },
  mutations: {
    edit_avatar(state, url) {
      state.avatar_url = url;
    },
    login(state) {
      state.isLogin = true;
      var user = {
        user_name: window.sessionStorage.getItem("user_name"),
        user_id: window.sessionStorage.getItem('user_id'),
        user_avatar: window.sessionStorage.getItem("user_avatar"),
        session_id: window.sessionStorage.getItem('session_id'),
        portal_id: window.sessionStorage.getItem("portal_id")
      }
      localStorage.setItem("LoginState", JSON.stringify(user));
    },
    initLog(state) {//查看是否有登录状态,有则直接恢复
      var s = localStorage.getItem("LoginState");
      if (s !== null) {
        var user = JSON.parse(s)
        window.sessionStorage.setItem("user_name", user.user_name);
        window.sessionStorage.setItem('user_id', user.user_id);
        window.sessionStorage.setItem("user_avatar", user.user_avatar);
        window.sessionStorage.setItem("session_id", user.session_id);
        window.sessionStorage.setItem("portal_id", user.portal_id);
        if (user.user_id > 0)
          state.isLogin = true;
        else
          state.isAdminLogin = true;
      }
    },
    adminLogin(state) {
      state.isAdminLogin = true;
      var user = {
        user_name: window.sessionStorage.getItem("user_name"),
        user_id: window.sessionStorage.getItem('user_id'),
        user_avatar: window.sessionStorage.getItem("user_avatar"),
        session_id: window.sessionStorage.getItem('session_id'),
        portal_id: window.sessionStorage.getItem("portal_id")
      }
      localStorage.setItem("LoginState", JSON.stringify(user));
    },
    logout(state) {
      window.sessionStorage.removeItem("session_id");
      window.sessionStorage.removeItem("user_id");
      window.sessionStorage.removeItem("user_name");
      window.sessionStorage.removeItem("user_avatar");
      window.sessionStorage.removeItem("portal_id");
      localStorage.removeItem("LoginState")
      state.isLogin = false;
      state.isAdminLogin = false;
    },
    // search(state, data) {
    //   state.search.keyword = data.keyword;
    //   state.search.option = data.option;
    //   state.search.isAdvance = data.isAdvance;
    // }
  },
  actions: {
  },
  modules: {
  }
})
