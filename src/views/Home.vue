<template>
  <div class="main">
    <div class="header">
      <span class="icon"
        ><el-image :src="icon" style="width: 50px; margin-top: 8%"></el-image
      ></span>
      <span class="title" @click="mainpage">学术成果交流平台</span>
      <span v-if="this.$store.state.isLogin === false" class="button_group"
        ><el-button @click="login" class="btn">登录</el-button
        ><el-button @click="register" class="btn">注册</el-button></span
      ><span class="item">
        <span @click="mainpage" class="menu">主页</span
        ><span @click="search" class="menu">检索文献</span
        ><span
          @click="personal"
          class="menu"
          v-if="this.$store.state.isLogin === true"
          >个人门户</span
        >
        <!-- <span
          @click="collect"
          class="menu"
          v-if="this.$store.state.isLogin === true"
          >我的收藏</span
        > -->
      </span>
      <span v-if="this.$store.state.isLogin === true" class="usr"
        ><el-avatar :src="this.$store.state.avatar_url" class="ava"></el-avatar
        ><span class="name"
          ><el-dropdown @command="handleCommand">
            <span class="el-dropdown-link dropdown"
              >{{ user_name }}<i class="el-icon-arrow-down el-icon--right"></i
            ></span>
            <el-dropdown-menu slot="dropdown">
              <!-- <el-dropdown-item command="person">个人中心</el-dropdown-item> -->
              <el-dropdown-item command="collect">我的收藏</el-dropdown-item>
              <el-dropdown-item command="history">浏览记录</el-dropdown-item>
              <!-- <el-dropdown-item command="verify">验证邮箱</el-dropdown-item> -->
              <el-dropdown-item command="logout">退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown></span
        ></span
      >
    </div>
    <router-view></router-view>
  </div>
</template>

<script>
export default {
  data() {
    return {
      user_avatar: "",
      user_name: "",
      icon: require("../assets/imgs/icon.png"),
    };
  },
  methods: {
    login() {
      this.$router.push({
        name: "Login",
        params: {
          type: "Login",
        },
      });
    },
    register() {
      this.$router.push({
        name: "Login",
        params: {
          type: "register",
        },
      });
    },
    mainpage() {
      this.$router.push("/Mainpage");
    },
    logout() {
      var session_id = window.sessionStorage.getItem("session_id");
      var user_id = window.sessionStorage.getItem("user_id");
      user_id = new Number(user_id);
      this.$http
        .post("/user/logout", {
          session_id: session_id,
          user_id: user_id,
        })
        .then((res) => {
          if (res.data.success === "true") {
            this.$message.success("用户退出!");
            this.$store.commit("logout"); //store清除登录状态
            this.$router.push("/Mainpage");
          }
        })
        .catch((err) => {
          this.$message.success("用户退出!");
          this.$store.commit("logout"); //store清除登录状态
          this.$router.push("/Mainpage");
        });
    },
    collect() {
      this.$router.push("/Collect");
    },
    history() {
      this.$router.push("/History");
    },
    search() {
      this.$router.push("/Search");
    },
    personal() {
      //TODO:跳转自己的个人门户
      var n = sessionStorage.getItem("user_name");
      var p = sessionStorage.getItem("user_password");
      var a;
      this.$http
        .post("/user/login", {
          user_nick_name: n,
          user_password: p,
        })
        .then((res) => {
          if (res.data.success === "true") {
            a = res.data.research_portal_id;
            if (a == "-1") {
              window.sessionStorage.setItem("ifmyself", 1);
              window.sessionStorage.setItem("author_id", "111");
              window.sessionStorage.setItem("author_name", "xxx");
              this.$router.push("/BlankPortal");
            } else {
              window.sessionStorage.setItem("ifmyself", 1);
              this.$router.push("/Portal");
            }
          }
        })
        .catch((err) => {
          this.$message.error("网络错误,请稍后再试!");
        });
    },
    handleCommand(command) {
      if (command === "logout") this.logout();
      if (command === "collect") this.collect();
      if (command === "history") this.history();
      if (command === "person") this.personal();
    },
  },
  created() {
    this.$store.commit("initLog"); //可以刷新恢复登录状态
    // var id = window.sessionStorage.getItem("user_id");
    // if (id < 0) this.$router.push("/Manage"); //是管理员,push到管理员界面
    this.user_avatar =
      "http://139.9.128.192:8081/" +
      window.sessionStorage.getItem("user_avatar");
    console.log(this.user_avatar);
    this.user_name = window.sessionStorage.getItem("user_name");
  },
};
</script>

<style lang="less" scoped>
.main {
  min-width: 1500px;
  background-image: url("../assets/imgs/back.png");
  // background-repeat: repeat-y;
}
.header {
  background-color: rgb(255, 255, 255);
  height: 60px;
  line-height: 60px;
  position: sticky;
  top: 0;
  z-index: 10;
  box-shadow: 0 0 6px rgba(207, 216, 221, 0.63),
    0 4px 6px rgba(207, 216, 221, 0.63);
  vertical-align: top;
}
.title {
  font-family: "Microsoft YaHei";
  color: #417dc9;
  font-size: 30px;
  font-weight: 600;
  display: inline-block;
  height: 100%;
  position: absolute;
  left: 6%;
  line-height: 60px;
  user-select: none;
  cursor: pointer;
}
.icon {
  display: inline-block;
  height: 100%;
  width: 60px;
  margin-left: 30px;
}
.menu {
  font-size: 16px;
  font-weight: 500;
  color: #417dc9;
  padding: 0 16px;
  display: inline-block;
  height: 100%;
  user-select: none;
  cursor: pointer;
}
.menu:hover {
  color: #ff6c00;
  background-color: rgba(230, 230, 230, 0.6);
}
.item {
  position: absolute;
  left: 64%;
}
.button_group {
  position: absolute;
  right: 3%;
  margin-right: 30px;
}
.btn {
  border-radius: 15px;
  margin: 0px 7px;
}
.usr {
  display: inline-block;
  height: 60px;
  line-height: 60px;
  position: absolute;
  right: 3%;
}
.ava {
  position: absolute;
  top: 10px;
}
.name {
  font-size: 17px;
  color: #666666;
  display: inline-block;
  height: 40px;
  line-height: 40px;
  margin-left: 50px;
  user-select: none;
}
.dropdown:hover {
  color: #409eff;
  cursor: pointer;
}
</style>
