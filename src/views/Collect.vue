<template>
  <div>
    <el-container>
        <el-main>
            <div class="icon-size" style="color:#fff"><i class="el-icon-location"></i>&nbsp;我的收藏</div>
            <div  style="position: relative;width: 1000px;height:650px;margin:0 auto">
              <div style="width:1000px;margin:0 auto;">
                <el-table
                  :data="paperForm"
                  height="460"
                  style="width: 100%"
                  :row-style="{height:'40px'}"
                  :cell-style="{padding:'0px'}">
                  
                  <el-table-column
                    prop="paper_name"
                    label="文献标题"
                    width="700">
                  </el-table-column>             
                  <el-table-column
                    label="操作"
                    width="200">
                    <template slot-scope="scope">
                      <el-button @click="handleClick(scope.row)" type="primary" size="small">查看</el-button>
                      <el-button @click="deletepaper(scope.row,paperForm)" type="danger" size="small">取消收藏</el-button>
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
    this.portalid = sessionStorage.getItem("portalid");
    //2.根据userid和portalid是否匹配决定页面样式
    //3.根据portalid确定ifget
    //4.根据portalid，要来对应的portalname、imgurl、introduction、paperForm和papertotal
    //5.初始化页面
    this.getCollections();
    //this.change_current_paper(1);
  },
  data() {
    return {
      userid: "", //当前浏览器里保存的用户id
      portalid: "", //现在点进来的门户的id
      portalname: "", //门户主人的姓名
      papertotal: 10,//一页条数
      current_page: 1,
      total_result: 0,//总条数
      paperForm:"",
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
    clone(obj) {
      return JSON.parse(JSON.stringify(obj));
    },
    handleClick(row) {
      var pid = row.paperid;
      console.log(pid);
      const { href } = this.$router.resolve("/Information/" + pid);
      window.open(href, "_blank");
    },
    deletepaper(row,data) {
      var pid = row.paper_id;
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
      data.splice(row,1);
    },
    getCollections(){
this.$http
      .post("/Collections/getCollections", {
        user_id: this.userid,
      })
      .then((res) => {
        //console.log(res)
        this.paperForm = this.clone(res.data.paper_list);
        console.log(this.paperForm);
        this.total_result=this.paperForm.length;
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
    change_current_paper(val) {
      //在某一页时，currentpaper里的内容换到当前页对应的
      this.currentpaper = [];
      if (val == 1) {
        if (this.papertotal <= 10) {
          for (var i = 0; i < this.papertotal; i++) {
            var a = {
              paperid:"",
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
