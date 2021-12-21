<template>
  <div>
    <el-container>
      <el-main>
        <div class="icon-size">
          <i class="el-icon-location"></i>&nbsp;我的收藏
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
              :data="currentpaper"
              height="460"
              style="width: 100%"
              :row-style="{ height: '40px' }"
              :cell-style="{ padding: '0px' }"
            >
              <el-table-column prop="papername" label="文献标题" width="400">
              </el-table-column>
              <el-table-column prop="paperauthor" label="文献作者" width="300">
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
                    @click="deletepaper(scope.row)"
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
          >
            <el-pagination
              background
              layout="prev, pager, next"
              :total="papertotal"
              pager-count="5"
              page-sizes="10"
              :current-page="currentpage"
              @current-change="changepage"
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
    this.userid = sessionStorage.getItem("userid");
    this.portalid = sessionStorage.getItem("portalid");
    //2.根据userid和portalid是否匹配决定页面样式
    //3.根据portalid确定ifget
    //4.根据portalid，要来对应的portalname、imgurl、introduction、paperForm和papertotal
    //5.初始化页面
    this.$http
      .post("/Collections/getCollectionse", {
        user_id: this.userid,
      })
      .then((res) => {
        console.log(res);
        this.paperForm = this.clone(res.data.paper_list);
      })
      .catch((err) => {
        this.$message.error("网络错误");
      });
    this.change_current_paper(1);
  },
  data() {
    return {
      userid: "", //当前浏览器里保存的用户id
      portalid: "", //现在点进来的门户的id
      portalname: "", //门户主人的姓名
      //imgurl:require('../assets/imgs/tks.png'),//头像的路径
      ifget: "", //是否认领了门户，1是，0否
      ifmyself: "", //是否本人，1是，0否
      papertotal: 21,
      currentpage: 1,
      currentpaper: [
        {
          paperid: "", //论文编号
          papername: "", //论文标题
          paperauthor: "", //论文作者
        },
      ],
    };
  },
  methods: {
    handleClick(row) {
      var pid = row.paperid;
      console.log(pid);
      const { href } = this.$router.resolve("/Information/" + pid);
      window.open(href, "_blank");
    },
    deletepaper(row) {
      var pid = row.paperid;
      console.log(pid);
      this.$http
        .post("/Collections/deleteCollections", {
          user_id: this.userid,
          paper_id: pid,
        })
        .then((res) => {
          console.log(res);
        })
        .catch((err) => {
          this.$message.error("网络错误");
        });
      var i = 0,
        j = 0;
      for (i = 0; i < this.paperForm.length; i++) {
        if (this.paperForm[i].paperid == pid) {
          for (j = i + 1; j < this.paperForm.length; j++) {
            this.paperForm[j - 1] = this.paperForm[j];
          }
          this.paperForm.pop();
          this.papertotal--;
          this.change_current_paper(this.currentpage);
          //根据this.paperid和this.portalid，后端将此文章在该门户删除
        }
      }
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
    changepage(val) {
      this.currentpage = val;
      this.change_current_paper(this.currentpage);
    },
    change_current_paper(val) {
      //在某一页时，currentpaper里的内容换到当前页对应的
      this.currentpaper = [];
      if (val == 1) {
        if (this.papertotal <= 10) {
          for (var i = 0; i < this.papertotal; i++) {
            var a = {
              paperid: "",
              papername: "",
              paperauthor: "",
            };
            a.paperid = this.paperForm[i].paper_id;
            a.papername = this.paperForm[i].paper_name;
            a.paperauthor = this.paperForm[i].paper_author;
            this.currentpaper.push(a);
          }
        } else {
          for (var i = 0; i < 10; i++) {
            var a = {
              paperid: "",
              papername: "",
              paperauthor: "",
            };
            a.paperid = this.paperForm[i].paper_id;
            a.papername = this.paperForm[i].paper_name;
            a.paperauthor = this.paperForm[i].paper_author;
            this.currentpaper.push(a);
          }
        }
      } else {
        var paperremain;
        paperremain = this.papertotal - 10 * (val - 1);
        if (this.paperremain <= 10) {
          var j = 10 * (val - 1);
          for (var i = j; i < j + paperremain; i++) {
            var a = {
              paperid: "",
              papername: "",
              paperauthor: "",
            };
            a.paperid = this.paperForm[i].paper_id;
            a.papername = this.paperForm[i].paper_name;
            a.paperauthor = this.paperForm[i].paper_author;
            this.currentpaper.push(a);
          }
        } else {
          var j = 10 * (val - 1);
          for (var i = j; i < j + 10; i++) {
            var a = {
              paperid: "",
              papername: "",
              paperauthor: "",
            };
            a.paperid = this.paperForm[i].paper_id;
            a.papername = this.paperForm[i].paper_name;
            a.paperauthor = this.paperForm[i].paper_author;
            this.currentpaper.push(a);
          }
        }
      }
    },
  },
};
</script>

<style>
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
