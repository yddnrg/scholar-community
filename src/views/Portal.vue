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
      <div
        style="
          position: relative;
          width: 1000px;
          height: 750px;
          background-color: rgba(255, 255, 255, 0.8);
        "
      >
        <div>
          <el-breadcrumb>
            <el-breadcrumb-item></el-breadcrumb-item>
            <el-breadcrumb-item></el-breadcrumb-item>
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
          <h1 class="titlename">{{ portalname }}</h1>
        </div>
        <div style="position: absolute; top: 13%; right: 26%">
          <el-upload
            class="upload-demo"
            action="string"
            :http-request="changeavatar"
            :limit="1"
            :show-file-list="false"
          >
            <el-button
              type="primary"
              icon="el-icon-picture-outline-round"
              round
              size="medium"
              v-if="ifmyself"
              >修改头像</el-button
            >
          </el-upload>
        </div>

        <div style="position: absolute; top: 32%; right: 25%">
          <el-button
            type="primary"
            icon="el-icon-edit"
            round
            size="medium"
            v-if="ifmyself"
            @click="editinfo"
            >修改个人简介</el-button
          >
        </div>
        <div>
          <el-drawer
            :visible.sync="drawer"
            :direction="direction"
            :before-close="drawerClose"
            size="28%"
          >
            &nbsp;
            <div style="position: relative; text-align: center">
              <h3>个人简介</h3>
              <el-input
                type="textarea"
                v-model="introduction"
                placeholder="请输入内容"
                :autosize="{ minRows: 5, maxRows: 10 }"
              >
              </el-input>
            </div>
            <div
              style="
                text-align: center;
                position: absolute;
                top: 350px;
                left: 120px;
              "
            >
              <el-button type="info" @click="canceledit_intro">取 消</el-button>
              <el-button type="success" @click="saveedit_intro"
                >保 存</el-button
              >
            </div>
          </el-drawer>
        </div>
        <div
          style="
            width: 500px;
            height: 400px;
            position: absolute;
            top: 50%;
            left: 50%;
            margin-top: -75px;
            margin-left: -262px;
          "
        >
          <el-card class="box-card" style="border-radius: 30px">
            <h1>个人简介</h1>
            <el-divider></el-divider>
            <h3>{{ introduction }}</h3>
          </el-card>
        </div>
      </div>
      <div style="height: 50px">
        <el-divider></el-divider>
      </div>
      <div style="position: relative; width: 1000px; height: 650px">
        <div class="icon-size">
          <i class="el-icon-location"></i>&nbsp;{{ portalname }}的论文
          &nbsp;&nbsp;&nbsp;
          <el-button type="primary" size="medium" @click="upload_paper"
            >上传文献</el-button
          >
        </div>

        <div style="width: 1000px; margin: 0 auto">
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
    <el-dialog title="请输入文献信息" :visible.sync="isUpload" width="50%">
      <div>
        <el-form ref="applyForm" :model="upload" label-width="80px">
          <el-form-item label="文献标题">
            <el-input v-model="upload.title"></el-input>
          </el-form-item>
          <el-form-item label="文献作者(按空格分开)">
            <el-input v-model="upload.authors"></el-input>
          </el-form-item>
          <el-form-item label="文献关键词(按空格分开)">
            <el-input v-model="upload.keywordList"></el-input>
          </el-form-item>
          <el-form-item label="文献发表年份">
            <el-input-number
              v-model="upload.year"
              :min="0"
              :max="9999"
            ></el-input-number>
          </el-form-item>
          <el-form-item label="文献发表期刊名">
            <el-input v-model="upload.venue.raw"></el-input>
          </el-form-item>
          <el-form-item label="文献语种">
            <el-input v-model="upload.lang"></el-input>
          </el-form-item>
          <el-form-item label="文献摘要">
            <el-input
              type="textarea"
              v-model="upload.abst"
              placeholder="请输入内容"
              :autosize="{ minRows: 5, maxRows: 10 }"
            ></el-input>
          </el-form-item>
        </el-form>
        <div style="margin-left: 80px">
          <el-upload
            action="string"
            :http-request="uploadFile"
            :limit="1"
            :show-file-list="false"
            :auto-upload="false"
            ref="upload_file"
          >
            <el-button size="small" type="primary">上传文献材料</el-button>
            <div slot="tip" class="el-upload__tip">文件大小不超过4M</div>
          </el-upload>
        </div>
      </div>
      <div slot="footer" class="dialog-footer" style="text-align: center">
        <el-button type="info" @click="isUpload = false">取 消</el-button>
        <el-button type="success" @click="submit_upload">提 交</el-button>
      </div>
    </el-dialog>
  </el-container>
</template>

<script>
export default {
  async created() {
    //先把浏览器里存的信息填进数据
    this.userid = sessionStorage.getItem("user_id");
    this.portalid = sessionStorage.getItem("portal_id");

    //根据门户id获取信息
    //基本信息
    // this.portalid=1;
    await this.$http
      .post("/researchportal/getbyid", {
        research_portal_id: this.portalid,
      })
      .then((res) => {
        if (res.data.success === "true") {
          this.$message.success(res.data.message);
          //根据portalid，要来对应的portalname、imgurl、introduction和papertotal
          this.portalname = res.data.research_portal.research_name;
          this.introduction = res.data.research_portal.description;
          this.papertotal = res.data.research_portal.paper_number;
          this.userid = res.data.research_portal.users_id;
          this.imgurl = "http://139.9.128.192:8081/" + res.data.avatar;
          this.authorid = res.data.research_portal.author_id;
        }
      })
      .catch((err) => {
        this.$message.error("网络错误,请稍后再试!");
      });

    //论文信息
    // this.authorid="53f42f85dabfaee1c0a4ee88";
    await this.$http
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

    //根据portalid要paperForm
    //根据浏览器存的，判断是否本人
    var a = sessionStorage.getItem("ifmyself");
    if (a == "1") {
      this.ifmyself = true;
    } else {
      this.ifmyself = false;
    }
    //初始化论文列表
    // var b=this.paperForm.length;
    // alert(b);
  },
  data() {
    return {
      isUpload: false, //上传文献
      upload: {
        title: "",
        abst: "", //摘要
        authors: "",
        doi: "",
        keywordList: "",
        lang: "",
        n_citation: 0,
        url: [""],
        venue: {
          raw: "", //期刊名
        },
        year: 2021, //发布时间年份
      },
      userid: "", //当前浏览器里保存的用户id
      portalid: "", //现在点进来的门户的id
      authorid: "", //作者id
      portalname: "", //门户主人的姓名
      imgurl: "", //头像的路径
      imgurl_before: "", //修改前的头像
      introduction: "", //个人简介
      introduction_before: "", //修改前的个人简介
      ifget: true, //是否认领了门户，true是，false否
      ifmyself: true, //访问门户的是不是本人，true是，false否
      drawer: false, //是否打开抽屉
      dialog: false, //是否打开弹窗
      direction: "rtl", //抽屉方向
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
    up() {
      this.isUpload = true;
    },
    reset_upload() {
      this.upload = {
        title: "",
        abst: "", //摘要
        authors: "",
        doi: "",
        keywordList: "",
        lang: "",
        n_citation: 0,
        url: [""],
        venue: {
          raw: "", //期刊名
        },
        year: 2021, //发布时间年份
      };
    },
    upload_paper() {
      this.isUpload = true;
    },
    //提交文献
    submit_upload() {
      if (this.upload.title == "") {
        this.$message.info("文献标题未填写!");
        return;
      }
      if (this.upload.abst == "") {
        this.$message.info("文献摘要未填写!");
        return;
      }
      if (this.upload.authors == "") {
        this.$message.info("文献作者未填写!");
        return;
      }
      if (this.upload.keywords == "") {
        this.$message.info("文献关键词未填写!");
        return;
      }
      if (this.upload.lang == "") {
        this.$message.info("文献语种未填写!");
        return;
      }
      if (this.upload.venue.raw == "") {
        this.$message.info("文献发表期刊未填写!");
        return;
      }
      if (this.upload.year == "") {
        this.$message.info("文献发表年份未填写!");
        return;
      }
      if (this.upload.url.length === 0) {
        this.$message.info("请先选择要上传的文献!");
        return;
      }
      var authors = this.upload.authors.split(" ");
      this.upload.authors = [];
      for (var i = 0; i < authors.length; i++) {
        var item = { name: "", org: null, id: null };
        item.name = authors[i];
        this.upload.authors.push(item);
      }
      this.upload.keywordList = this.upload.keywordList.split(" ");
      this.upload = JSON.stringify(this.upload);
      this.$refs.upload_file.submit();
      this.isUpload = false;
    },
    async uploadFile(params) {
      console.log(this.upload);
      //上传材料
      var user_id = window.sessionStorage.getItem("user_id");
      user_id = new Number(user_id);
      const formData = new FormData();
      formData.set("avatar", params.file);
      formData.set("user_id", user_id);
      formData.append("content", this.upload);
      formData.append(
        "session_id",
        window.sessionStorage.getItem("session_id")
      );
      this.$http
        .post("/user/researcherAddPaper", formData, {
          headers: { "Content-type": "multipart/form-data" },
        })
        .then((res) => {
          if (res.data.success === "true") {
            this.$message.success("提交成功,等待管理员审核!");
            this.isUpload = false;
            this.reset_upload();
          } else this.$message.error(res.data.message);
        })
        .catch((err) => {
          this.$message.error("上传失败,请稍后再试!");
        });
    },
    async login() {
      if (this.loginForm.username === "" || this.loginForm.password === "") {
        this.$message.error("账号或密码不能为空");
      } else {
        const { data: res } = await this.$http.post("/login", this.loginForm); //这里传数据需要注意，把userid、email也传进去了
        if (!res.success) return this.$message.error("登录失败");

        this.$message.success("登录成功");
        this.loginForm.userid = res.message.userid;
        this.loginForm.email = res.message.email;
        sessionStorage.setItem("userInfo", JSON.stringify(this.loginForm));
        this.$router.push("/manage");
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
    editinfo() {
      this.drawer = true;
      this.introduction_before = this.introduction;
    },
    drawerClose(done) {
      this.$confirm("确认关闭？")
        .then((_) => {
          done();
        })
        .catch((_) => {});
    },
    dialogClose(done) {
      this.$confirm("确认关闭？")
        .then((_) => {
          done();
        })
        .catch((_) => {});
    },
    canceledit_intro() {
      this.introduction = this.introduction_before;
      this.drawer = false;
    },
    saveedit_intro() {
      alert("已保存!");
      //向后端传修改后的个人简介
      this.drawer = false;
    },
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
    async changeavatar(params) {
      var a = sessionStorage.getItem("user_id");
      this.userid = parseInt(a);
      // this.userid=1;
      const formData = new FormData();
      formData.set("avatar", params.file);
      formData.set("user_id", this.userid);
      const { data: res } = await this.$http.post(
        "/user/updateAvatar",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      this.$http
        .post("/user/updateAvatar", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        })
        .then((res) => {
          this.imgurl = "http://139.9.128.192:8081/" + res.data.avatar;
          alert("更换头像成功,请刷新页面");
        })
        .catch((err) => {
          this.$message.error("网络错误,请稍后再试!");
        });
    },
    canceledit_img() {
      this.imgurl = this.imgurl_before;
      this.dialog = false;
    },
    saveedit_img() {
      alert("已保存!");
      //向后端传修改后的头像
      this.dialog = false;
    },
    handleAvatarSuccess(res, file) {
      this.imgurl = URL.createObjectURL(file.raw);
    },
    beforeAvatarUpload(file) {
      const isJPG = file.type === "image/jpeg";
      const isLt2M = file.size / 1024 / 1024 < 2;

      if (!isJPG) {
        this.$message.error("上传头像图片只能是 JPG 格式!");
      }
      if (!isLt2M) {
        this.$message.error("上传头像图片大小不能超过 2MB!");
      }
      return isJPG && isLt2M;
    },
    httpRequest(file) {
      //把图片传回后端
      var fd = new FormData(); //构造一个 FormData，把后台需要发送的参数都添加进去
      fd.append("multipartFile", file.file); //传文件
      this.$axios.post("接口URL", fd).then((response) => {
        console.log(response);
      });
    },
  },
};
</script>

<style lang="less" scoped>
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
.el-breadcrumb-item {
  color: white;
}
.avatar-uploader .el-upload {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}
.avatar-uploader .el-upload:hover {
  border-color: #409eff;
}
.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  line-height: 178px;
  text-align: center;
}
.avatar {
  width: 178px;
  height: 178px;
  display: block;
}
.titlename {
  color: black;
}
</style>
