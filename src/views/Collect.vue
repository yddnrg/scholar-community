<template>
  <div class="whole">
    <el-container>
      <el-main>
        <div class="icon-size" style="color:#000000">
          <i class="el-icon-location"></i>&nbsp;我的收藏
        </div>
        <div
          style="
            position: relative;
            width: 1000px;
            height: 650px;
            margin: 0 auto;
          "
        >
          <div style="width: 1000px; margin: 0 auto">
            <el-table
              :data="paperForm"
              height="460"
              style="width: 100%"
              :row-style="{ height: '40px' }"
              :cell-style="{ padding: '0px' }"
            >
              <el-table-column prop="paper_name" label="文献标题" width="700">
              </el-table-column>
              <el-table-column label="操作" width="200">
                <template slot-scope="scope">
                  <el-button
                    @click="handleClick(scope.row)"
                    type="primary"
                    size="small"
                    >查看</el-button
                  >
                  <el-button
                    @click="deletepaper(scope.row,scope.$index, paperForm)"
                    type="danger"
                    size="small"
                    >取消收藏</el-button
                  >
                </template>
              </el-table-column>
            </el-table>
          </div>

          <div
            class="block"
            style="
              text-align: center;
              position: absolute;
              top: 50%;
              left: 50%;
              margin-top: 200px;
              margin-left: -150px;
            "
          ></div>
        </div>
      </el-main>
    </el-container>
  </div>
</template>

<script>
export default {
  created() {
    //1.先把浏览器里存的信息填进数据
    this.userid = parseInt(sessionStorage.getItem("user_id"));
    this.session_id = sessionStorage.getItem("session_id");
    this.portalid = sessionStorage.getItem("portalid");
    //2.根据userid和portalid是否匹配决定页面样式
    //3.根据portalid确定ifget
    //4.根据portalid，要来对应的portalname、imgurl、introduction、paperForm和papertotal
    //5.初始化页面
    this.getCollections();
  },
  data() {
    return {
      userid: "", //当前浏览器里保存的用户id
      session_id: "",
      portalid: "", //现在点进来的门户的id
      portalname: "", //门户主人的姓名
      papertotal: 10, //一页条数
      current_page: 1,
      total_result: 0, //总条数
      paperForm: "",
    };
  },
  methods: {
    clone(obj) {
      return JSON.parse(JSON.stringify(obj));
    },
    handleClick(row) {
      var pid = row.paper_id;
      console.log(pid);
      const { href } = this.$router.resolve("/Information/" + pid);
      window.open(href, "_blank");
    },
    deletepaper(row,index, data) {
      var pid = row.paper_id;
      console.log(pid);
      this.$http
        .post("/Collections/deleteCollections", {
          user_id: this.userid,
          paper_id: pid,
          session_id: this.session_id,
        })
        .then((res) => {
          console.log(res);
        })
        .catch((err) => {
          this.$message.error("网络错误");
        });
      data.splice(index, 1);
      
    },
    getCollections() {
      this.$http
        .post("/Collections/getCollections", {
          user_id: this.userid,
          session_id: this.session_id,
        })
        .then((res) => {
          //console.log(res)
          this.paperForm = this.clone(res.data.paper_list);
          console.log(this.paperForm);
          this.total_result = this.paperForm.length;
          console.log(this.total_result);
        })
        .catch((err) => {
          this.$message.error("网络错误");
        });
    },
    handleOpen(key, keyPath) {
      console.log(key, keyPath);
    },
    handleClose(key, keyPath) {
      console.log(key, keyPath);
    },
    turnhome() {
      this.$router.push("/Mainpage");
    },
    turnsearch() {
      this.$router.push("/Search");
    },
    turnportal() {
      this.$router.push("/Portal");
    },
    turnhistory() {
      this.$router.push("/History");
    },
    change_page(cur_page) {
      // console.log(cur_page);
      this.getCollections();
    },
    change_size(cur_size) {
      this.change_page();
    },
  },
};
</script>

<style scoped>
.whole {
  width: 75%;
  height: 100%;
  margin: 0 auto;
  background-color: #ffffff;
  font-family: "Microsoft YaHei";
  min-width: 700px;
  box-shadow: 0 0 6px rgba(207, 216, 221, 0.63),
    0 4px 6px rgba(207, 216, 221, 0.63);
}
.box-card {
  width: 500px;
  height: 400px;
  padding: 15px;
  text-align: center;
}
.icon-size {
  font-size: 20px;
}
.el-breadcrumb {
  font-size: 20px;
}
</style>
