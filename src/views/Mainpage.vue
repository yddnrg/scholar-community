<template>
  <div>
    <!--<div><el-button @click="search">搜索</el-button></div>
    <el-menu :default-active="activeIndex" class="el-menu-demo" mode="horizontal" @select="handleSelect">
  <el-menu-item index="1" @click="turnportal">个人中心</el-menu-item>
  <el-menu-item index="2" @click="turnhistory">浏览记录</el-menu-item>
  <el-menu-item index="3" @click="turncollect">我的收藏</el-menu-item>
</el-menu>-->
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
      <div class="allbox">
        <div class="left">
          <el-header>
            <span class="title">热门文章</span>
          </el-header>

          <el-table :data="paperdata.slice(0, 5)">
            <el-table-column label="排名" width="50" type="index">
            </el-table-column>
            <el-table-column label="标题" prop="title" width="400">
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
          <el-header>
            <span class="title">知名学者</span>
          </el-header>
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
  },
  data() {
    return {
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
      // currenttitle: [],
      // currentauthor: [],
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
      var aid = row.authorid;
      console.log(aid);
      const { href } = this.$router.resolve("/Portal/" + aid);
      window.open(href, "_blank");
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
    // changecurrent() {
    //   //console.log(this.paperdata);
    //   for (var i = 0; i < this.titlenum; i++) {
    //     var a = {
    //       title: "",
    //       rank: "",
    //       citations: "",
    //       paperid: "",
    //     };
    //     a.title = this.paperdata[i].title;
    //     a.rank = i + 1;
    //     a.citations = this.paperdata[i].citations;
    //     a.paperid = this.paperdata[i].paperid;
    //     this.currenttitle.push(a);
    //   }
    //   for (var i = 0; i < this.typenum; i++) {
    //     var b = {
    //       name: "",
    //       num: "",
    //       rank: "",
    //       authorid: "",
    //     };
    //     b.name = this.authordata[i].name;
    //     b.num = this.authordata[i].num;
    //     b.rank = i + 1;
    //     b.authorid = this.authordata[i].authorid;
    //     this.currentauthor.push(b);
    //   }
    // },
  },
};
</script>

<style lang="less" scoped>
.whole {
  width: 65%;
  height: 100%;
  margin: 0 auto;
  background-color: #ffffff;
  font-family: "Microsoft YaHei";
  min-width: 700px;
}
.search_box {
  // background-color: blue;
  height: 60px;
  width: 55%;
  margin: 0px auto;
  padding-top: 25px;
}
/deep/.el-divider--vertical {
  height: 2em;
  margin: 0 18px;
}
.advance_search {
  margin: 15px auto;
  width: 87%;
}
.advance_item {
  margin: 10px auto;
  text-align: center;
}
.search_list {
  margin-top: 40px;
  min-height: 450px;
}
.search_set {
  font-size: 17px;
  margin: 15px 0;
  text-align: right;
}
.order {
  display: inline;
  margin: 0 10px;
  user-select: none;
}
.order_choose {
  color: #0f5de5;
}
.order:hover {
  color: #0f5de5;
  cursor: pointer;
}
.card_foot {
  float: right;
  font-size: 13px;
  color: #666666;
}
.list_card {
  padding: 10px 35px;
  border-top: 1px dashed #ccc;
  border-right: 1px solid #ccc;
  border-left: 1px solid #ccc;
}
.title {
  display: inline-block;
  padding: 7px 0;
  font-size: 20px;
  font-family: "Microsoft YaHei";
  font-weight: bold;
  color: #215db1;
  user-select: none;
}
.title:hover {
  color: #ff6c00;
  cursor: pointer;
}
.author {
  font-size: 13px;
  color: #417dc9;
  display: inline-block;
  padding: 7px 7px;
  user-select: none;
}
.author:hover {
  color: #ff6c00;
  cursor: pointer;
}
.date {
  float: right;
  margin-right: 100px;
  font-size: 13px;
  user-select: none;
  color: #666666;
}
.abstract {
  font-size: 12px;
  color: #666666;
  user-select: none;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}
.keywords:hover {
  cursor: pointer;
  color: #ff6c00;
}
.keywords {
  font-size: 13px;
  color: #417dc9;
  display: inline-block;
  padding: 7px 5px;
  text-decoration: underline;
}
.button {
  font-size: 14px;
  color: #417dc9;
  display: inline-block;
  padding: 4px 10px;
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
.left {
  position: absolute;
  width: 700px;
  top: 180px; /* 距离上面的像素 */
  left: 0px;
  bottom: 0px;
  overflow: auto; /* 当内容过多时y轴出现滚动条 */
}

.right {
  position: absolute;
  top: 180px;
  left: 700px;
  bottom: 0px;
  right: 0px; /* 距离右边0像素 */
  padding: 10px;
  overflow-y: auto; /* 当内容过多时y轴出现滚动条 */
  /* background-color: red; */
}
.title {
  display: inline-block;
  padding: 7px 0;
  font-size: 20px;
  font-family: "Microsoft YaHei";
  font-weight: bold;
  color: #215db1;
  user-select: none;
}
</style>