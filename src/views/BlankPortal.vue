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
            <el-breadcrumb-item>xxx的门户</el-breadcrumb-item>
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
          <h1>xxx</h1>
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
    </el-main>
  </el-container>
</template>

<script>
export default {
  created() {
    //1.先把浏览器里存的信息填进数据
    this.userid = sessionStorage.getItem("user_id");
    var a = sessionStorage.getItem("ifmyself");
    if (a == "1") {
      this.ifmyself = true;
    } else {
      this.ifmyself = false;
    }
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
    };
  },
  methods: {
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
  },
};
</script>

<style>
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
