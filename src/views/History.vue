<template>
  <div class="whole">
    <el-container>
      <el-main>
        <div class="icon-size" style="color: #000000">
          <i class="el-icon-location"></i>&nbsp;浏览记录
        </div>
        <div
          style="
            position: relative;
            width: 1000px;
            height: 600px;
            margin: 0 auto;
            background-color: #fff;
            padding: 10px 20px;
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
              <el-table-column prop="time" label="查看时间" width="200">
              </el-table-column>
              <el-table-column prop="paper_name" label="文献标题" width="600">
              </el-table-column>
              <el-table-column label="操作" width="200">
                <template slot-scope="scope">
                  <el-button
                    @click="handleClick(scope.row)"
                    type="primary"
                    size="small"
                    >查看</el-button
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
          >
            <el-pagination
              background
              layout="prev, pager, next,sizes"
              :current-page.sync="current_page"
              :page-size.sync="papertotal"
              :page-sizes="[5, 10, 20, 40]"
              :total="total_result"
              @current-change="change_page"
              @size-change="change_size"
            >
            </el-pagination>
          </div>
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
    this.getBrowse();
  },
  data() {
    return {
      userid: "", //当前浏览器里保存的用户id
      session_id: "",
      ifget: "", //是否认领了门户，1是，0否
      ifmyself: "", //是否本人，1是，0否
      papertotal: 10,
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
      var pid = row.paperid;
      console.log(pid);
      const { href } = this.$router.resolve("/Information/" + pid);
      window.open(href, "_blank");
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
    turncollect() {
      this.$router.push("/Collect");
    },
    changepage(val) {
      this.currentpage = val;
      this.change_current_paper(this.currentpage);
    },
    getBrowse() {
      this.$http
        .post("/Browse/getBrowse", {
          user_id: this.userid,
          index: this.current_page,
          num: this.papertotal,
          session_id: this.session_id,
        })
        .then((res) => {
          //console.log(res);
          this.paperForm = this.clone(res.data.browseList);
          console.log(this.paperForm);
          this.total_result = res.data.num;
        })
        .catch((err) => {
          this.$message.error("网络错误");
        });
    },
    change_page(cur_page) {
      // console.log(cur_page);
      this.getBrowse();
    },
    change_size(cur_size) {
      this.change_page();
    },
  },
};
</script>

<style>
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
  margin: 0 auto;
}
.icon-size {
  font-size: 20px;
}
.el-breadcrumb {
  font-size: 20px;
}
</style>
