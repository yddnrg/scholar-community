<template>
  <div class="whole">
    <div class="main">
      <div style="background-color: #f6f7f9">
        <div class="search_box">
          <div class="search_input">
            <el-input
              placeholder="请输入需要检索的文献信息..."
              v-model="searchkeywords"
            >
              <el-select v-model="select" slot="prepend" style="width: 100px">
                <el-option
                  v-for="item in advance_options"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
              <el-button
                slot="append"
                icon="el-icon-search"
                @click="search(false)"
              ></el-button>
              <el-divider
                direction="vertical"
                slot="append"
                style="padding: 0 15px"
              ></el-divider
              ><el-button slot="append" @click="search(true)"
                >高级检索</el-button
              ></el-input
            >
          </div>
        </div>
      </div>
      <!-- <div style="height: 10px; border-top: 1px dashed #ccc"></div> -->
      <div style="width: 80%; margin: 20px auto">
        <el-carousel :interval="4000" type="card" height="300px">
          <el-carousel-item v-for="item in show_img" :key="item">
            <el-image :src="item"></el-image>
          </el-carousel-item>
        </el-carousel>
      </div>
      <div class="present">
        <span class="card" style="background-color: #fbfcfe">
          <div class="h3">检索海量文献资源</div>
          <span class="content"
            >本平台拥有海量的文献,涵盖人文、社会科学、自然科学、形式科学、应用科学等各领域的最新研究成果。</span
          >
        </span>
        <span class="card" style="background-color: #fbfffe">
          <div class="h3">提升学术影响力</div>
          <span class="content"
            >学者可在本平台持续维护自己的科研门户，将其打造成自己的学术名片，通过分享主页增加自己在学术界的影响力。</span
          >
        </span>
        <span class="card" style="background-color: #fffdf9">
          <div class="h3">获取最新前沿文献</div>
          <span class="content"
            >本平台高强度持续更新最新文献，让你紧跟科研前沿，让你实时获取顶尖科学家的最新成果。</span
          >
        </span>
      </div>
      <!-- <div style="height: 10px; border-bottom: 1px dashed #ccc"></div> -->
      <div class="allbox">
        <div class="left">
          <span class="title">热门文章</span>

          <el-table :data="paperdata.slice(0, 5)">
            <el-table-column label="排名" width="50" type="index">
            </el-table-column>
            <el-table-column label="标题" prop="title" width="200" class="tit">
            </el-table-column>
            <el-table-column label="引用量" prop="citations" width="100">
            </el-table-column>
            <el-table-column>
              <template slot-scope="scope">
                <el-button
                  @click="paperClick(scope.row)"
                  type="primary"
                  size="small"
                  >查看</el-button
                >
              </template>
            </el-table-column>
          </el-table>
        </div>
        <div class="right">
          <span class="title">知名学者</span>
          <el-table :data="authordata.slice(0, 5)">
            <el-table-column label="排名" width="50" type="index">
            </el-table-column>
            <el-table-column prop="name" label="姓名" width="200">
            </el-table-column>
            <el-table-column prop="num" label="论文数" width="100">
            </el-table-column>
            <el-table-column>
              <template slot-scope="scope">
                <el-button
                  @click="authorClick(scope.row)"
                  type="primary"
                  size="small"
                  >查看作者门户</el-button
                >
              </template>
            </el-table-column>
          </el-table>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  created() {
    this.userid = sessionStorage.getItem("user_id");
    this.$http
      .get("/getmostpaper")
      .then((res) => {
        //console.log(res);
        console.log(this.paperdata);
        this.paperdata = this.clone(res.data.currenttitle);
        // this.changecurrent();
      })
      .catch((err) => {
        this.$message.error("网络错误");
      });
    this.$http
      .get("/getmostauthor")
      .then((res) => {
        //console.log(res);
        this.authordata = this.clone(res.data.currentauthor);
        console.log(this.authordata);
        // this.changecurrent();
      })
      .catch((err) => {
        this.$message.error("网络错误");
      });
    this.show_img.push(require("../assets/imgs/show1.png"));
    this.show_img.push(require("../assets/imgs/show2.png"));
    this.show_img.push(require("../assets/imgs/show3.png"));
    this.show_img.push(require("../assets/imgs/show4.png"));
  },
  data() {
    return {
      userid: "", //当前浏览器里保存的用户id
      show_img: [],
      searchkeywords: "", //检索关键字
      select: "title", //检索类别
      advance_options: [
        //高级检索分类
        { value: "title", label: "篇名" },
        { value: "keywords", label: "关键词" },
        { value: "authors", label: "作者" },
        { value: "venue", label: "期刊" },
        { value: "abst", label: "摘要" },
        { value: "doi", label: "DOI" },
      ],
      paperdata: "",
      authordata: "",
      titlenum: 5,
      typenum: 5,
    };
  },
  methods: {
    clone(obj) {
      return JSON.parse(JSON.stringify(obj));
    },
    paperClick(row) {
      var pid = row.paperid;
      console.log(pid);
      const { href } = this.$router.resolve("/Information/" + pid);
      window.open(href, "_blank");
    },
    authorClick(row) {
      //ybw改
      var aid = row.authorid;
      var aname = row.name;
      aid = aid.toString();
      sessionStorage.setItem("author_id", aid);
      sessionStorage.setItem("author_name", aname);
      var pid;
      this.$http
        .post("/researchportal/getbyauthorid", {
          author_id: aid,
        })
        .then((res) => {
          if (res.data.success === "true") {
            pid = res.data.research_portal.research_portal_id;
            window.sessionStorage.setItem("portal_id", pid);
            window.sessionStorage.setItem("ifmyself", 0);
            const { href } = this.$router.resolve("/Portal");
            window.open(href, "_blank");
          } else {
            window.sessionStorage.setItem("ifmyself", 0);
            const { href } = this.$router.resolve("/BlankPortal");
            window.open(href, "_blank");
          }
        })
        .catch((err) => {
          this.$message.error("网络错误,请稍后再试!");
        });
      //ybw改
    },
    search(isAdvance) {
      if (this.searchkeywords === "" && !isAdvance) {
        this.$message.info("请输入搜索关键字!");
        return;
      }
      this.$router.push({
        name: "Search",
        params: {
          select: this.select,
          keyword: this.searchkeywords,
          isAdvance: isAdvance,
        },
      });
    },
    turnportal() {
      this.$router.push("/Portal");
    },
    turnhistory() {
      this.$router.push("/History");
    },
    turncollect() {
      this.$router.push("/Collect");
    },
  },
};
</script>

<style lang="less" scoped>
.whole {
  width: 80%;
  height: 100%;
  margin: 0 auto;
  font-family: "Microsoft YaHei";
  min-width: 700px;
}
.search_box {
  // background-color: blue;
  height: 60px;
  width: 50%;
  margin: 0px auto;
  padding-top: 45px;
  padding-bottom: 20px;
}
/deep/.el-divider--vertical {
  height: 2em;
  margin: 0 18px;
}

.left {
  // position: absolute;
  vertical-align: top;
  display: inline-block;
  width: 40.5%;
  padding: 20px 35px;
  margin-right: 20px;
  background-color: #fff;
  box-shadow: 0 0 6px rgba(207, 216, 221, 0.63),
    0 4px 6px rgba(207, 216, 221, 0.63);
  // top: 180px; /* 距离上面的像素 */
  // left: 0px;
  // bottom: 0px;
  // overflow: auto; /* 当内容过多时y轴出现滚动条 */
}

.right {
  vertical-align: top;
  display: inline-block;
  width: 40.5%;
  padding: 20px 35px;
  background-color: #fff;
  box-shadow: 0 0 6px rgba(207, 216, 221, 0.63),
    0 4px 6px rgba(207, 216, 221, 0.63);
  // // position: absolute;
  // top: 180px;
  // left: 700px;
  // bottom: 0px;
  // right: 0px; /* 距离右边0像素 */
  // padding: 10px;
  // overflow-y: auto; /* 当内容过多时y轴出现滚动条 */
  // /* background-color: red; */
}
.title {
  padding: 7px 0;
  font-size: 20px;
  font-family: "Microsoft YaHei";
  font-weight: bold;
  color: #215db1;
  user-select: none;
  float: left;
}
.main {
  margin: 0 auto;
  min-height: 650px;
  // width: 85%;
  background-color: #ffffff;
  box-shadow: 0 0 6px rgba(207, 216, 221, 0.63),
    0 4px 6px rgba(207, 216, 221, 0.63);
}
.allbox {
  width: 100%;
  margin: 0 auto;
  text-align: center;
  background-color: #f6f7f9;
}
.present {
  width: 100%;
  text-align: center;
  padding: 20px 0;
}
.card {
  display: inline-block;
  margin: 10px;
  padding: 15px 25px;
  height: 150px;
  width: 27%;
  color: #333333;
  vertical-align: top;
  // background-color: red;
  box-shadow: 0 0 6px rgba(207, 216, 221, 0.63),
    0 4px 6px rgba(207, 216, 221, 0.63);
}
.h3 {
  font-size: 20px;
  margin-bottom: 10px;
  font-weight: 600;
}
.content {
  font-size: 15px;
  line-height: 35px;
  color: #666666;
}
.tit {
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
}
</style>