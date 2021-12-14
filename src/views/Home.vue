<template>
  <div>
    <div class="header">
      <span class="title">学术成果交流平台</span>
      <span v-if="this.$store.state.isLogin === true" class="button_group"
        ><el-button @click="login" class="btn">登录</el-button
        ><el-button @click="login" class="btn">注册</el-button></span
      ><span v-else class="usr"
        ><el-avatar :src="user_avatar" class="ava"></el-avatar
        ><span class="name">{{ user_name }}</span></span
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
      user_name: "abc123",
    };
  },
  methods: {
    login() {
      this.$router.push("/Login");
    },
  },
  created() {
    this.user_avatar = window.sessionStorage.getItem("user_avatar");
    // this.user_name = window.sessionStorage.getItem("user_name");
  },
};
</script>

<style lang="less" scoped>
.header {
  background-color: rgba(240, 240, 240, 0.8);
  height: 60px;
  position: relative;
  vertical-align: center;
}
.title {
  font-family: "Microsoft YaHei";
  color: #417dc9;
  font-size: 30px;
  font-weight: 600;
  margin-left: 25px;
  line-height: 60px;
}
.button_group {
  position: absolute;
  right: 25px;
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
  right: 55px;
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
</style>
