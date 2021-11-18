<template>
  <div>
    <div>这是主页</div>
    <div><el-button @click="search">搜索</el-button></div>
  </div>
</template>

<script>
export default {
  data() {
    return {};
  },
  methods: {
    search() {
      this.$router.push("/Search");
    },
  },
};
</script>