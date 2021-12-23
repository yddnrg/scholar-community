<template>
  <div class="whole">
    <div class="title">
      {{ information.title }}
      <!-- <span class="claim" @click="claim_refer">[认领该文献]</span> -->
    </div>
    <div class="btn_group">
      <div class="button" @click="read">
        <i class="el-icon-reading"></i>查看原文
      </div>
      <div class="button" @click="collect(information)">
        <i class="el-icon-folder-add"></i>加入收藏
      </div>
      <!-- <div class="button"><i class="el-icon-download"></i>下载</div> -->
      <div class="button" @click="share"><i class="el-icon-link"></i>分享</div>
    </div>
    <div class="li">
      <span style="font-weight: 600" class="abstract">摘要: </span
      ><span class="abstract">{{ information.abst }}</span>
    </div>
    <div class="li">
      <span class="pre">关键词: </span>
      <span
        class="keywords"
        v-for="(keyword, index) in information.keywordList"
        :key="index"
        @click="search(keyword)"
      >
        {{ keyword }}
      </span>
    </div>
    <div class="li">
      <span class="pre">作者: </span>
      <span
        class="author"
        v-for="(author, index) in information.authors"
        :key="index"
        @click="watch_author(author.name)"
        >{{ author.name }}</span
      >
    </div>
    <div class="li">
      <span class="pre">发布时间: </span><span>{{ information.year }}</span>
    </div>
    <!-- <div class="li">
      <span class="pre">单位: </span
      ><span
        class="organisation"
        v-for="(organisation, index) in information.organisations"
        :key="index"
        >{{ organisation }}</span
      >
    </div> -->
    <div class="li">
      <span class="pre">语言: </span><span>{{ information.lang }}</span>
    </div>
    <div class="li" v-if="information.venue != null">
      <span class="pre">期刊: </span><span>{{ information.venue.raw }}</span>
    </div>
    <div class="li">
      <span class="pre">开始页: </span><span>{{ information.page_start }}</span>
    </div>
    <div class="li">
      <span class="pre">末尾页: </span><span>{{ information.page_end }}</span>
    </div>

    <div class="li">
      <span class="pre">DOI: </span><span>{{ information.doi }}</span>
    </div>
    <div
      style="border-top: 1px dashed #ccc; height: 20px; margin: 10px 0"
    ></div>
    <div class="footer">
      <el-tabs type="border-card">
        <!-- <el-tab-pane label="引文网络"
          ><div
            v-for="(article, index) in information.cite"
            :key="index"
            class="article"
          >
            [{{ index + 1 }}]. {{ article.title }}
          </div></el-tab-pane
        > -->
        <el-tab-pane label="相关文献"
          ><div
            v-for="(article, index) in relative"
            :key="index"
            class="article"
            @click="watch_refer(article.id)"
          >
            [{{ index + 1 }}]. {{ article.title }}
          </div></el-tab-pane
        >
      </el-tabs>
    </div>
    <el-dialog title="请输入您的信息" :visible.sync="dialog" width="50%">
      <div>
        <el-form ref="applyForm" :model="claim" label-width="80px">
          <el-form-item label="您的姓名">
            <el-input v-model="claim.real_name"></el-input>
          </el-form-item>
          <el-form-item label="您的身份">
            <el-radio-group v-model="claim.user_identity">
              <el-radio label="高校学生"></el-radio>
              <el-radio label="高校教师"></el-radio>
              <el-radio label="研究所科研人员"></el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="您的单位">
            <el-input v-model="claim.user_unit"></el-input>
          </el-form-item>
          <el-form-item label="个人简介">
            <el-input
              type="textarea"
              v-model="claim.user_introduction"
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
          >
            <el-button size="small" type="primary">上传材料</el-button>
            <div slot="tip" class="el-upload__tip">文件大小不超过4M</div>
          </el-upload>
        </div>
      </div>
      <div slot="footer" class="dialog-footer" style="text-align: center">
        <el-button type="info" @click="dialog = false">取 消</el-button>
        <el-button type="success" @click="submit_claim">提 交</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
export default {
  data() {
    return {
      id: "", //论文id
      information: {},
      relative: {}, //相关文献推荐
      dialog: false,
      claim: {
        real_name: "",
        user_identity: "",
        user_unit: "",
        user_introduction: "",
        avatar: "",
      },
    };
  },
  methods: {
    read() {
      // const { href } = this.$router.resolve("/Passage/" + this.id);
      if (
        this.information.url === null ||
        this.information.url === undefined ||
        this.information.url === "" ||
        this.information.url.length === 0
      ) {
        alert("暂无该文献资源!");
      } else window.open("http://" + this.information.url[0], "_blank");
    },
    collect(item) {
      //添加收藏
      // console.log(this.$store.state.isLogin);
      // console.log(item);
      if (this.$store.state.isLogin === false) {
        this.$message.info("请先登录再收藏!");
        return;
      }
      var author_names = [];
      for (var i = 0; i < item.authors.length; i++) {
        author_names.push(item.authors[i].name);
      }
      var name = author_names.join(",");
      var user_id = window.sessionStorage.getItem("user_id");
      user_id = new Number(user_id);
      var session_id = window.sessionStorage.getItem("session_id");
      this.$http
        .post("/Collections/addCollections", {
          user_id: user_id,
          paper_id: item.id,
          paper_name: item.title,
          author: name,
          session_id: session_id,
        })
        .then((res) => {
          if (res.data.success === "true") {
            this.$message.success("收藏成功!");
          } else {
            this.$message.error(res.data.message);
          }
        })
        .catch((err) => {
          this.$message.error("网络错误,请稍后再试!");
        });
    },
    claim_refer() {
      if (this.$store.state.isLogin == false) {
        this.$message.info("请先登录账号!");
        return;
      }
      this.dialog = true;
    },
    submit_claim() {
      if (this.claim.real_name == "") {
        this.$message.info("请填写您的姓名!");
        return;
      }
      if (this.claim.user_identity == "") {
        this.$message.info("请填写您的身份!");
        return;
      }
      if (this.claim.user_unit == "") {
        this.$message.info("请填写您的单位!");
        return;
      }
      if (this.claim.user_introduction == "") {
        this.$message.info("请填写简介!");
        return;
      }
      if (this.claim.avatar == "") {
        this.$message.info("请上传证明材料!");
        return;
      }
      //TODO:上传认领信息
      this.dialog = false;
    },
    search(keyword) {
      // const { href } = this.$router.resolve({
      //   name: "Search",
      //   params: {
      //     keyword: keyword,
      //     isAdvance: false,
      //     select: "keywords",
      //   },
      // });
      // window.open(href, "_blank");
      this.$router.push({
        name: "Search",
        params: { keyword: keyword, isAdvance: false, select: "keywords" },
      });
    },
    share() {
      var cInput = document.createElement("input");
      const { href } = this.$router.resolve("/Informaiton/" + this.id);
      cInput.value = "http://139.9.128.192:8081/" + href;
      document.body.appendChild(cInput);
      cInput.select(); // 选取文本框内容
      // 执行浏览器复制命令
      // 复制命令会将当前选中的内容复制到剪切板中（这里就是创建的input标签）
      // Input要在正常的编辑状态下原生复制方法才会生效
      document.execCommand("copy");
      this.$message({
        type: "success",
        message: "链接已复制到粘贴板!",
      });
      document.body.removeChild(cInput);
    },
    watch_author(name) {
      //TODO:通过作者名查看门户
      var pid;
      this.$http
        .post("/researchportal/getbyname", {
          research_name: name,
        })
        .then((res) => {
          if (res.data.message === "not found") {
            window.sessionStorage.setItem("ifmyself", 0);
            const { href } = this.$router.resolve("/BlankPortal");
            window.open(href, "_blank");
          } else {
            pid = res.data.list.research_portal_id;
            window.sessionStorage.setItem("portal_id", pid);
            window.sessionStorage.setItem("ifmyself", 0);
            const { href } = this.$router.resolve("/Portal");
            window.open(href, "_blank");
          }
        })
        .catch((err) => {
          this.$message.error("网络错误,请稍后再试!");
        });
    },
    watch_refer(id) {
      const { href } = this.$router.resolve("/Information/" + id);
      window.open(href, "_blank");
    },
    clone(obj) {
      return JSON.parse(JSON.stringify(obj));
    },
    addBrowse(item) {
      //添加浏览信息
      var author_names = [];
      if (item.authors !== null)
        for (var i = 0; i < item.authors.length; i++) {
          author_names.push(item.authors[i].name);
        }
      var name = author_names.join(",");
      var user_id = window.sessionStorage.getItem("user_id");
      user_id = new Number(user_id);
      this.$http.post("/Browse/addBrowse", {
        user_id: user_id,
        paper_id: this.information.id,
        paper_name: this.information.title,
        author: name,
        session_id: window.sessionStorage.getItem("session_id"),
      });
    },
    get_relative() {
      var keywords = this.information.keywordList;
      if (keywords.length > 2) keywords = keywords.slice(0, 2);
      this.$http
        .post("/relatedrecommend", { keywordList: keywords })
        .then((res) => {
          var re = this.clone(res.data.result);
          if (re.length > 5) re = re.slice(0, 5);
          this.relative = re;
        });
    },
    async uploadFile(params) {
      //上传材料
      // TODO:
      var user_id = window.sessionStorage.getItem("user_id");
      const formData = new FormData();
      formData.set("avatar", params.file);
      formData.set("user_id", user_id);
      this.$http
        .post("/user/updateAvatar", formData, {
          headers: { "Content-type": "multipart/form-data" },
        })
        .then((res) => {
          this.claim.avatar = res.data;
          this.$message.success("上传成功!");
        })
        .catch((err) => {
          this.$message.error("上传失败,请稍后再试!");
        });
    },
  },
  mounted() {
    var id = this.$route.params.id;
    this.id = id;
    this.$http.post("/getById", { id: id }).then((res) => {
      console.log(res);
      this.information = this.clone(res.data.result[0]);
      if (this.$store.state.isLogin === true) this.addBrowse(this.information); //如果用户登录的,添加浏览记录
      this.get_relative(); //获取推荐文献
    });
    // .catch((err) => {
    //   this.$message.error("网络错误,请稍后再试!");
    // });
  },
};
</script>

<style lang="less" scoped>
.whole {
  width: 65%;
  height: 100%;
  margin: 0 auto;
  background-color: #ffffff;
  // background-color: aquamarine;
  font-family: "Microsoft YaHei";
  min-width: 700px;
  font-size: 17px;
  color: #666666;
  padding: 5px 40px;
  box-shadow: 0 0 6px rgba(207, 216, 221, 0.63),
    0 4px 6px rgba(207, 216, 221, 0.63);
}
.title {
  font-size: 27px;
  font-weight: 550;
  padding: 20px 0;
  color: #417dc9;
}
.btn_group {
  padding: 13px 0;
}
.button {
  font-size: 16px;
  color: #417dc9;
  display: inline-block;
  padding: 6px 12px;
  margin-right: 15px;
  border-radius: 5px;
  border: 1px solid #417dc9;
  user-select: none;
}
.button:hover {
  background-color: #417dc9;
  color: white;
  cursor: pointer;
}
/deep/.el-icon-reading {
  padding-right: 4px;
}
/deep/.el-icon-folder-add {
  padding-right: 4px;
}
/deep/.el-icon-link {
  padding-right: 4px;
}
/deep/.el-icon-download {
  padding-right: 4px;
}
.abstract {
  line-height: 35px;
}
.author {
  color: #417dc9;
  display: inline-block;
  padding: 0px 7px;
  user-select: none;
}
.author:hover {
  color: #ff6c00;
  cursor: pointer;
}
.organisation {
  padding: 0 7px;
}
.keywords:hover {
  cursor: pointer;
  color: #ff6c00;
}
.keywords {
  color: #417dc9;
  display: inline-block;
  padding: 0 5px;
}
.article {
  font-size: 14px;
  color: #417dc9;
  user-select: none;
  padding: 7px 0;
}
.article:hover {
  color: #ff6c00;
  cursor: pointer;
}
.li {
  padding: 12px 0;
}
.pre {
  font-weight: 600;
  display: inline-block;
  width: 120px;
}
.claim {
  font-weight: normal;
  font-size: 10px;
  padding: 0 5px;
  user-select: none;
  cursor: pointer;
}
.claim:hover {
  color: #0f5de5;
}
</style>