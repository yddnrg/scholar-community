<template>
  <el-container>
    <el-aside>
      <div style="text-align: center">
        <el-row class="tac">
          <el-col :span="12">
            <el-menu
              default-active="2"
              class="el-menu-vertical-demo"
              @open="handleOpen"
              @close="handleClose"
            >
            </el-menu>
          </el-col>
        </el-row>
      </div>
    </el-aside>
    <el-main>
      <div class="background">
        <div>
          <el-breadcrumb>
            <el-breadcrumb-item :to="{ path: '/Mainpage' }"
              >个人主页</el-breadcrumb-item
            >
            <el-breadcrumb-item>{{ portalname }}的门户</el-breadcrumb-item>
          </el-breadcrumb>
        </div>
        <div style="text-align: center">
          <el-avatar
            :size="200"
            :src="imgurl"
            shape="circle"
            alt="暂无头像"
          ></el-avatar>
          <br />
          <h1>{{ portalname }}</h1>
          <el-tag type="success" v-if="ifapply"
            >您已成功申请门户，请静待管理员审核</el-tag
          >
        </div>
        <div style="position: absolute; top: 55%; left: 45%">
          <el-button
            type="success"
            icon="el-icon-circle-plus-outline"
            round
            v-if="ifmyself"
            @click="applyportal"
            >认领门户</el-button
          >
          <el-dialog
            title="请输入您的信息"
            :visible.sync="dialog"
            width="60%"
            :before-close="dialogClose"
          >
            <div>
              <el-form ref="applyForm" :model="applyForm" label-width="80px">
                <el-form-item label="您的姓名">
                  <el-input v-model="applyForm.name"></el-input>
                </el-form-item>
                <el-form-item label="您的身份">
                  <el-radio-group v-model="applyForm.identity">
                    <el-radio label="高校学生"></el-radio>
                    <el-radio label="高校教师"></el-radio>
                    <el-radio label="研究所科研人员"></el-radio>
                  </el-radio-group>
                </el-form-item>
                <el-form-item label="您的单位">
                  <el-input v-model="applyForm.school"></el-input>
                </el-form-item>
                <el-form-item label="个人简介">
                  <el-input
                    type="textarea"
                    v-model="applyForm.introduction"
                    placeholder="请输入内容"
                    :autosize="{ minRows: 5, maxRows: 10 }"
                  ></el-input>
                </el-form-item>
              </el-form>
              <div>
                <el-upload
                  class="upload-demo"
                  action="string"
                  :http-request="uploadFile"
                  :limit="1"
                  :show-file-list="false"
                >
                  <el-button size="small" type="primary">上传证明材料</el-button
                  >&nbsp;&nbsp;&nbsp;<el-tag
                    >(证明材料可以是png、jpg、pdf文件，大小不超过5MB）</el-tag
                  >
                </el-upload>
              </div>
            </div>
            <div slot="footer" class="dialog-footer" style="text-align: center">
              <el-button type="info" @click="dialog = false">取 消</el-button>
              <el-button type="success" @click="submitapply">提 交</el-button>
            </div>
          </el-dialog>
        </div>
      </div>
      <div style="height: 50px">
        <el-divider></el-divider>
      </div>
      <div style="position: relative; width: 1000px; height: 650px">
        <div class="icon-size">
          <i class="el-icon-location"></i>&nbsp;{{ portalname }}的论文
        </div>

        <div style="width: 1000px; margin: 0 auto;text-align='center';">
          <el-table
            :data="currentpaper"
            height="460"
            style="width: 100%"
            :row-style="{ height: '40px' }"
            :cell-style="{ padding: '0px' }"
          >
            <el-table-column prop="paperid" label="论文编号" width="200">
            </el-table-column>
            <el-table-column prop="papername" label="文献标题" width="200">
            </el-table-column>
            <el-table-column
              prop="paperauthor"
              label="文献第一作者"
              width="200"
            >
            </el-table-column>
            <el-table-column prop="papertime" label="发表时间" width="200">
            </el-table-column>
            <el-table-column label="操作" width="200">
              <template slot-scope="scope">
                <el-button
                  @click="turnpaper(scope.row)"
                  type="primary"
                  size="small"
                  >查看</el-button
                >
                <el-button
                  type="danger"
                  size="small"
                  icon="el-icon-delete"
                  circle
                  v-if="ifmyself"
                  @click="deletepaper(scope.row)"
                ></el-button>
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
</template>

<script>
export default {
  created() {
    //1.先把浏览器里存的信息填进数据
    this.userid = sessionStorage.getItem("user_id");
    this.authorid = sessionStorage.getItem("author_id");
    this.portalname = sessionStorage.getItem("author_name");
    var a = sessionStorage.getItem("ifmyself");
    if (a == "1") {
      this.ifmyself = true;
    } else {
      this.ifmyself = false;
    }

    this.$http
      .post("/getPaperByAuthorId", {
        id: this.authorid.toString(),
      })
      .then((res) => {
        //根据authorid，要来对应的文章列表
        this.papertotal = res.data.amount;
        for (var i = 0; i < res.data.result.length; i++) {
          var a = {
            paperid: "",
            papername: "",
            paperauthor: "",
            papertime: "",
          };
          a.paperid = res.data.result[i].id;
          a.papername = res.data.result[i].title;
          a.paperauthor = res.data.result[i].authors[0].name;
          a.papertime = res.data.result[i].year;
          this.paperForm.push(a);
        }
        this.change_current_paper(1);
      })
      .catch((err) => {
        this.$message.error("网络错误,请稍后再试!");
      });

    //看是否是本人
    // var a=sessionStorage.getItem("ifmyself");
    // if(a=="1"){
    //   this.ifmyself=true;
    // }else{
    //   this.ifmyself=false;
    // }
    //如果session里存着portalname，说明用户是从名字那里点进来的,如果没有，说明是点进自己的
    //2.根据userid和portalid是否匹配决定页面样式
    //3.根据portalid确定ifget
    //4.根据portalid，要来对应的portalname、imgurl、introduction、paperForm和papertotal
    //5.初始化页面
  },
  data() {
    return {
      authorid: "",
      userid: "", //当前浏览器里保存的用户id
      portalname: "施东成", //门户主人的姓名
      ifmyself: true, //点进门户的是不是本人
      applyForm: {
        name: "", //姓名，
        identity: "", //身份
        school: "", //单位
        introduction: "", //自我介绍
      },
      dialog: false,
      ifapply: false, //是否申请过
      file1: "",
      ifget: false, //是否认领了门户，true是，false否
      papertotal: 21,
      currentpage: 1,
      currentpaper: [
        {
          paperid: "", //论文编号
          papername: "", //论文标题
          paperauthor: "", //论文作者
          papertime: "", //论文发表时间
        },
      ],
      paperForm: [
        //论文表单
      ],
    };
  },
  methods: {
    turnpaper(row) {
      var pid = row.paperid;
      const { href } = this.$router.resolve("/Information/" + pid);
      window.open(href, "_blank");
    },
    deletepaper(row) {
      this.$alert("您正在删除文章", "warning", {
        confirmButtonText: "确定",
        callback: (action) => {
          this.$message({
            type: "info",
          });
        },
      });
      var pid = row.paperid;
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
          this.$http
            .post("/deletepaper", {
              paperId: pid,
            })
            .then((res) => {
              this.$message.success("删除成功");
            })
            .catch((err) => {
              this.$message.error("网络错误,请稍后再试!");
            });
        }
      }
    },
    applyportal() {
      this.dialog = true;
    },
    dialogClose(done) {
      this.$confirm("确认关闭？")
        .then((_) => {
          done();
        })
        .catch((_) => {});
    },
    submitapply() {
      if (
        this.applyForm.name != "" &&
        this.applyForm.identity != "" &&
        this.applyForm.school != "" &&
        this.applyForm.introduction != "" &&
        this.file1 != ""
      ) {
        //把表单提交到后端
        var sid = sessionStorage.getItem("session_id").toString();
        var uid = parseInt(sessionStorage.getItem("user_id"));

        const formData = new FormData();
        formData.set("research_name", this.applyForm.name);
        formData.set("research_description", this.applyForm.introduction);
        formData.set("user_id", uid);
        formData.set("research_org", this.applyForm.school);
        formData.set("research_position", this.applyForm.identity);
        formData.set("avatar", this.file1.file);
        formData.set("session_id", sid);

        this.$http
          .post("/user/applyResearchPortal", formData, {
            headers: { "Content-Type": "multipart/form-data" },
          })
          .then((res) => {
            if (res.data.success === "true") {
              this.$message.success("提交成功!");
            } else {
              this.$message.success(res.data.message);
            }
          })
          .catch((err) => {
            this.$message.error("网络错误,请稍后再试!");
          });
        //关掉dialog
        this.dialog = false;
        //更改ifapply，表示申请过
        this.ifapply = true;
        this.ifmyself = false;
      } else {
        alert("您的申请资料未完善，请完善资料后再进行提交!");
      }
    },
    handleRemove(file, fileList) {
      console.log(file, fileList);
    },
    handlePreview(file) {
      console.log(file);
    },
    uploadFile(params) {
      this.file1 = params;
    },
    handleOpen(key, keyPath) {
      console.log(key, keyPath);
    },
    handleClose(key, keyPath) {
      console.log(key, keyPath);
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
              papertime: "",
            };
            a.paperid = this.paperForm[i].paperid;
            a.papername = this.paperForm[i].papername;
            a.paperauthor = this.paperForm[i].paperauthor;
            a.papertime = this.paperForm[i].papertime;
            this.currentpaper.push(a);
          }
        } else {
          for (var i = 0; i < 10; i++) {
            var a = {
              paperid: "",
              papername: "",
              paperauthor: "",
              papertime: "",
            };
            a.paperid = this.paperForm[i].paperid;
            a.papername = this.paperForm[i].papername;
            a.paperauthor = this.paperForm[i].paperauthor;
            a.papertime = this.paperForm[i].papertime;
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
              papertime: "",
            };
            a.paperid = this.paperForm[i].paperid;
            a.papername = this.paperForm[i].papername;
            a.paperauthor = this.paperForm[i].paperauthor;
            a.papertime = this.paperForm[i].papertime;
            this.currentpaper.push(a);
          }
        } else {
          var j = 10 * (val - 1);
          for (var i = j; i < j + 10; i++) {
            var a = {
              paperid: "",
              papername: "",
              paperauthor: "",
              papertime: "",
            };
            a.paperid = this.paperForm[i].paperid;
            a.papername = this.paperForm[i].papername;
            a.paperauthor = this.paperForm[i].paperauthor;
            a.papertime = this.paperForm[i].papertime;
            this.currentpaper.push(a);
          }
        }
      }
    },
  },
};
</script>

<style scoped>
.background {
  background-image: url("../assets/imgs/blkp.jpg");
  background-repeat: no-repeat;
  height: 500px;
  background-position: right bottom;
  position: relative;
  background-color: rgba(255, 255, 255, 1);
}
.el-main {
  background-color: white;
}
.el-aside {
  background-color: white;
}
</style>
