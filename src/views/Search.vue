<template>
  <div class="whole">
    <div class="search_box">
      <div class="search_input">
        <el-input
          placeholder="请输入需要检索的文献信息..."
          v-model="searchkeywords"
        >
          <el-select v-model="select" slot="prepend" style="width: 120px">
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
            @click="search"
          ></el-button
          ><el-divider
            direction="vertical"
            slot="append"
            style="padding: 0 15px"
          ></el-divider
          ><el-button slot="append" @click="search_in_result"
            >结果中检索</el-button
          ><el-divider
            direction="vertical"
            slot="append"
            style="padding: 0 15px"
          ></el-divider
          ><el-button slot="append" @click="advance"
            >高级检索</el-button
          ></el-input
        >
      </div>
    </div>
    <div class="advance_search" v-if="is_advance">
      <div class="advance_item">
        <el-input
          v-model="advance_search_1"
          placeholder="请输入需要检索的文献信息..."
          ><el-select
            v-model="advance_search_select1"
            slot="prepend"
            style="width: 100px"
          >
            <el-option
              v-for="item in advance_options"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            ></el-option> </el-select
          ><el-select
            v-model="advance_logic_1"
            slot="append"
            style="width: 80px"
          >
            <el-option
              v-for="item in advance_logic"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            ></el-option> </el-select
        ></el-input>
      </div>
      <div class="advance_item">
        <el-input
          v-model="advance_search_2"
          placeholder="请输入需要检索的文献信息..."
          ><el-select
            v-model="advance_search_select2"
            slot="prepend"
            style="width: 100px"
          >
            <el-option
              v-for="item in advance_options"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            ></el-option> </el-select
          ><el-select
            v-model="advance_logic_2"
            slot="append"
            style="width: 80px"
          >
            <el-option
              v-for="item in advance_logic"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            ></el-option> </el-select
        ></el-input>
      </div>
      <div class="advance_item">
        <el-input
          v-model="advance_search_3"
          placeholder="请输入需要检索的文献信息..."
          ><el-select
            v-model="advance_search_select3"
            slot="prepend"
            style="width: 100px"
          >
            <el-option
              v-for="item in advance_options"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            ></el-option> </el-select
        ></el-input>
      </div>
      <div class="advance_item">
        <el-date-picker
          v-model="date_range"
          type="daterange"
          align="right"
          unlink-panels
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :picker-options="pickerOptions"
        >
        </el-date-picker>
      </div>
      <div class="advance_item">
        <el-button @click="reset">重置选项</el-button>
        <el-button @click="advance_search" type="primary" style="width: 200px">
          检 索
        </el-button>
        <el-button @click="advance_search_in_result">结果中检索</el-button>
      </div>
    </div>
    <div class="search_set">
      <span class="result">检索结果: {{ total_result }}条</span>
      排序:
      <div
        @click="set_order(1)"
        class="order"
        :class="order == 1 || order == 4 ? 'order_choose' : 'order'"
      >
        时间<span :class="order == 1 || order == 4 ? 'show' : 'visible'"
          ><i :class="order == 4 ? 'el-icon-sort-up' : 'el-icon-sort-down'"></i
        ></span>
      </div>
      <!-- <div
        @click="set_order(2)"
        class="order"
        :class="order == 2 || order == 5 ? 'order_choose' : 'order'"
      >
        下载量<span :class="order == 2 || order == 5 ? 'show' : 'visible'"
          ><i :class="order == 5 ? 'el-icon-sort-up' : 'el-icon-sort-down'"></i
        ></span>
      </div> -->
      <div
        @click="set_order(3)"
        class="order"
        :class="order == 3 || order == 6 ? 'order_choose' : 'order'"
      >
        引用量
        <span :class="order == 3 || order == 6 ? 'show' : 'visible'"
          ><i :class="order == 6 ? 'el-icon-sort-up' : 'el-icon-sort-down'"></i
        ></span>
      </div>
    </div>
    <div class="search_list" v-loading="loading">
      <div v-if="isNone" style="text-align: center">
        <el-image :src="isNone_url" style="width: 300px"></el-image>
      </div>
      <div v-for="item in search_result" :key="item.id" class="list_card">
        <div>
          <span class="title" @click="information(item.id)">{{
            item.title
          }}</span>
        </div>
        <div>
          <span
            class="author"
            v-for="(author, index) in item.authors"
            :key="index"
            v-if="index < 3"
            @click="watch_author(author.name, author.org)"
          >
            {{ author.name }} </span
          ><span class="date">{{ item.year }}年</span>
        </div>
        <div class="abstract">摘要: {{ item.abst }}</div>
        <div>
          <span style="font-size: 13px; color: #666666">关键词:</span
          ><span
            class="keywords"
            v-for="(keyword, index) in item.keywordList"
            :key="index"
            v-if="index < 5"
            @click="keyword_search(keyword)"
          >
            {{ keyword }}
          </span>
        </div>
        <div style="margin: 10px 0">
          <div class="button" @click="information(item.id)">
            <i class="el-icon-reading"></i>查看详情
          </div>
          <div class="button" @click="collect(item)">
            <i class="el-icon-folder-add"></i>加入收藏
          </div>
          <div class="card_foot">
            <span style="margin-right: 10px">被引:{{ item.n_citation }}</span>
            <!-- <span>下载:{{ item.download }}</span> -->
          </div>
        </div>
      </div>
    </div>
    <div style="height: 10px; border-top: 1px dashed #ccc"></div>
    <div style="text-align: center; padding: 20px 0">
      <el-pagination
        background
        layout="prev, pager, next,sizes"
        :current-page.sync="current_page"
        :page-size.sync="page_size"
        :page-sizes="[5, 10, 20, 40]"
        :total="total_result"
        @current-change="change_page"
        @size-change="change_size"
      >
      </el-pagination>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      loading: false,
      isNone_url: require("../assets/imgs/isNone.png"),
      isNone: true, //检索记录无时设为true,显示无数据画面
      last_search: {}, //上一次普通检索记录
      last_advanceSearch: {}, //上一次高级检索记录
      last_search_type: 1, //1为普通搜索  2为高级检索
      //普通检索
      searchkeywords: "", //检索关键字
      select: "title", //检索类别
      order: 1, //排序选项
      is_advance: false,
      current_page: 1, //当前页数
      page_size: 10, //一页条数
      //高级检索
      advance_search_1: "", //检索关键字
      advance_search_2: "",
      advance_search_3: "",
      advance_search_select1: "title", //检索类别
      advance_search_select2: "title",
      advance_search_select3: "title",
      advance_logic_1: "AND", //逻辑链接
      advance_logic_2: "AND",
      date_range: "", //检索的时间范围
      advance_options: [
        //高级检索分类
        { value: "title", label: "篇名" },
        { value: "keywords", label: "关键词" },
        { value: "authors", label: "作者" },
        { value: "venue", label: "期刊" },
        { value: "abst", label: "摘要" },
        { value: "doi", label: "DOI" },
      ],
      advance_logic: [
        //高级检索逻辑
        { label: "AND", value: "AND" },
        { label: "OR", value: "OR" },
        { label: "NOT", value: "NOT" },
      ],
      pickerOptions: {
        //高级检索快捷时间
        shortcuts: [
          {
            text: "最近一周",
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
              picker.$emit("pick", [start, end]);
            },
          },
          {
            text: "最近一个月",
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
              picker.$emit("pick", [start, end]);
            },
          },
          {
            text: "最近三个月",
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
              picker.$emit("pick", [start, end]);
            },
          },
          {
            text: "最近半年",
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 180);
              picker.$emit("pick", [start, end]);
            },
          },
          {
            text: "最近一年",
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 365);
              picker.$emit("pick", [start, end]);
            },
          },
          {
            text: "最近两年",
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 365 * 2);
              picker.$emit("pick", [start, end]);
            },
          },
          {
            text: "最近五年",
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 365 * 5);
              picker.$emit("pick", [start, end]);
            },
          },
          {
            text: "最近十年",
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 365 * 10);
              picker.$emit("pick", [start, end]);
            },
          },
        ],
      },
      total_result: 0,
      // page_show: [], //当前显示的条目
      search_result: [],
    };
  },
  mounted() {
    var keyword = this.$route.params.keyword;
    var advance = this.$route.params.isAdvance;
    var option = this.$route.params.select;
    // console.log(advance);
    // console.log(keyword);
    // console.log(option);
    // if (advance === "false") console.log(1111);
    if (advance !== undefined) {
      if (advance) {
        this.is_advance = true;
      } else {
        this.searchkeywords = keyword;
        this.select = option;
        this.search();
      }
    }
  },
  methods: {
    get_search_cond() {
      //收集普通检索的条件
      var flag = false;
      var cls = [this.select];
      var content = [this.searchkeywords];
      var order;
      var orderType;
      if (this.order == 1) {
        order = "year";
        orderType = false;
      } else if (this.order == 4) {
        order = "year";
        orderType = true;
      } else if (this.order == 3) {
        order = "n_citation";
        orderType = false;
      } else if (this.order == 6) {
        order = "n_citation";
        orderType = true;
      }
      var cond = {
        flag: flag,
        class: cls,
        content: content,
        order: order,
        orderType: orderType,
        page: this.current_page,
        size: this.page_size,
      };
      return cond;
    },
    get_advance_cond() {
      var flag = true; //表示高级检索
      var cls = []; //分类
      var content = []; //关键字
      var logic = []; //逻辑
      var start_date = new Date(this.date_range[0]).getFullYear(); //开始时间
      var end_date = new Date(this.date_range[1]).getFullYear(); //最终时间
      // console.log(start_date);
      if (window.isNaN(start_date)) start_date = 0;
      if (window.isNaN(end_date)) end_date = 9999;
      // console.log(start_date + " " + end_date);
      content.push(this.advance_search_1);
      cls.push(this.advance_search_select1);
      if (this.advance_search_2 !== "") {
        content.push(this.advance_search_2);
        cls.push(this.advance_search_select2);
        logic.push(this.advance_logic_1);
      }
      if (this.advance_search_3 !== "") {
        content.push(this.advance_search_3);
        cls.push(this.advance_search_select3);
        logic.push(this.advance_logic_2);
      }
      var order;
      var orderType;
      if (this.order == 1) {
        order = "year";
        orderType = false;
      } else if (this.order == 4) {
        order = "year";
        orderType = true;
      } else if (this.order == 3) {
        order = "n_citation";
        orderType = false;
      } else if (this.order == 6) {
        order = "n_citation";
        orderType = true;
      }
      var cond = {
        flag: flag,
        class: cls,
        content: content,
        order: order,
        orderType: orderType,
        page: this.current_page,
        size: this.page_size,
        logic: logic,
        start_date: start_date,
        end_date: end_date,
      };
      return cond;
    },
    search() {
      this.loading = true;
      this.last_search_type = 1;
      // console.log(this.select);
      // console.log(this.date_range);
      if (this.searchkeywords === "") {
        this.$message.info("请输入搜索关键字!");
        this.loading = false;
        return;
      }
      this.last_search = this.get_search_cond();
      // console.log(this.last_search);
      this.$http
        .post("/search", this.last_search)
        .then((res) => {
          this.search_result = this.clone(res.data.result);
          this.total_result = res.data.amount;
          // console.log(this.total_result);
          if (this.total_result === 0) this.isNone = true;
          else this.isNone = false;
          this.loading = false;
        })
        .catch((err) => {
          this.$message.error("网络错误,请稍后再试!");
          this.loading = false;
        });
    }, //搜索
    search_in_result() {
      if (Object.keys(this.last_search).length === 0) {
        this.$message.info("请先检索一次!");
        return;
      }
      this.loading = true;
      var cur_cond = this.get_search_cond();
      this.$http
        .post("/searchinresult", {
          firstrequest: this.last_search,
          secondrequest: cur_cond,
        })
        .then((res) => {
          // console.log(res);
          this.search_result = this.clone(res.data.result);
          this.total_result = res.data.amount;
          this.last_search = cur_cond;
          if (this.total_result === 0) this.isNone = true;
          else this.isNone = false;
          this.loading = false;
        })
        .catch((err) => {
          this.$message.error("网络错误,请稍后再试!");
          this.loading = false;
        });
    }, //在结果中搜索
    advance_search() {
      if (Object.keys(this.last_advanceSearch).length === 0) {
        this.$message.info("请先检索一次!");
        return;
      }
      this.loading = true;
      this.last_search_type = 2;
      if (
        this.advance_search_1 == "" &&
        this.advance_search_2 == "" &&
        this.advance_search_3 == ""
      ) {
        this.$message.info("请输入搜索关键字!");
        this.loading = false;
        return;
      }
      this.last_advanceSearch = this.get_advance_cond();
      // console.log(this.last_advanceSearch);
      this.$http
        .post("/search", this.last_advanceSearch)
        .then((res) => {
          this.search_result = this.clone(res.data.result);
          this.total_result = res.data.amount;
          if (this.total_result === 0) this.isNone = true;
          else this.isNone = false;
          this.loading = false;
        })
        .catch((err) => {
          this.$message.error("网络错误,请稍后再试!");
          this.loading = false;
        });
    }, //高级搜索
    advance_search_in_result() {
      this.loading = true;
      var cur_cond = this.get_advance_cond();
      this.$http
        .post("/searchinresult", {
          firstrequest: this.last_advanceSearch,
          secondrequest: cur_cond,
        })
        .then((res) => {
          this.search_result = this.clone(res.data.result);
          this.total_result = res.data.amount;
          this.last_advanceSearch = cur_cond;
          if (this.total_result === 0) this.isNone = true;
          else this.isNone = false;
          this.loading = false;
        })
        .catch((err) => {
          this.$message.error("网络错误,请稍后再试!");
          this.loading = false;
        });
    }, //高级搜索在结果中
    advance() {
      //高级搜索切换
      if (this.is_advance) this.is_advance = false;
      else this.is_advance = true;
    },
    set_order(type) {
      //排序
      // console.log(type);
      if (this.order === type) {
        this.order = type + 3;
      } else this.order = type;
      //>>>>>>>>>>>>>>>
      //需要重新获取
      if (this.last_search_type == 1) {
        this.search();
      } else {
        this.advance_search();
      }
    },
    information(id) {
      //查看详情
      // this.$router.push("Information/" + id);
      const { href } = this.$router.resolve("/Information/" + id);
      window.open(href, "_blank");
      // console.log("查看详情" + id);
    },
    keyword_search(keyword) {
      // const { href } = this.$router.resolve({
      //   name: "Search",
      //   params: {
      //     keyword: keyword,
      //     isAdvance: false,
      //     select: "keywords",
      //   },
      // });
      // window.open(href, "_blank");
      this.searchkeywords = keyword;
      this.select = "keywords";
      this.search();
    },
    async watch_author(author_name, author_org) {
      //TODO:跳转作者的个人门户
      var pid;
      var aname = author_name;
      var aorg = author_org;
      var aid;

      await this.$http
        .post("/getAuthorId", {
          name: aname,
          org: aorg,
        })
        .then((res) => {
          if (res.data.result.length == 0) {
          } else {
            aid = res.data.result[0].id; //很多authorid是空值
          }
        })
        .catch((err) => {
          this.$message.error("暂时无该作者文章列表");
        });
      await this.$http
        .post("/researchportal/getbyname", {
          research_name: aname,
        })
        .then((res) => {
          if (res.data.message === "not found") {
            window.sessionStorage.setItem("ifmyself", 0);
            window.sessionStorage.setItem("author_id", aid);
            window.sessionStorage.setItem("author_name", aname);
            const { href } = this.$router.resolve("/BlankPortal");
            window.open(href, "_blank");
          } else {
            pid = res.data.list.research_portal_id;
            window.sessionStorage.setItem("portal_id", pid);
            window.sessionStorage.setItem("author_id", aid);
            window.sessionStorage.setItem("author_name", aname);
            window.sessionStorage.setItem("ifmyself", 0);
            const { href } = this.$router.resolve("/Portal");
            window.open(href, "_blank");
          }
        })
        .catch((err) => {
          this.$message.error("网络错误,请稍后再试!");
        });
    },
    collect(item) {
      //添加收藏
      // console.log(this.$store.state.isLogin);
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
      this.$http
        .post("/Collections/addCollections", {
          user_id: user_id,
          paper_id: item.id,
          paper_name: item.title,
          author: name,
          session_id: window.sessionStorage.getItem("session_id"),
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
    change_page(cur_page) {
      // console.log(cur_page);
      if (this.last_search_type == 1) {
        this.search();
      } else {
        this.advance_search();
      }
    },
    change_size(cur_size) {
      this.change_page();
    },
    reset() {
      //重置
      this.advance_search_1 = "";
      this.advance_search_2 = "";
      this.advance_search_3 = "";
      this.advance_search_select1 = "title";
      this.advance_search_select2 = "title";
      this.advance_search_select3 = "title";
      this.advance_logic_1 = "AND";
      this.advance_logic_2 = "AND";
      this.date_range = "";
    },
    clone(obj) {
      return JSON.parse(JSON.stringify(obj));
    },
  },
  computed: {},
};
</script>

<style lang="less" scoped>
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
.search_box {
  // background-color: blue;
  height: 60px;
  width: 70%;
  margin: 0px auto;
  padding-top: 45px;
  padding-bottom: 20px;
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
  margin: 0 5px;
  user-select: none;
}
.visible {
  visibility: hidden;
}
.show {
  visibility: unset;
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
  // border-right: 1px solid #ccc;
  // border-left: 1px solid #ccc;
}
.title {
  display: inline-block;
  margin: 7px 0;
  font-size: 20px;
  font-family: "Microsoft YaHei";
  font-weight: bold;
  color: #215db1;
  user-select: none;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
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
  -webkit-line-clamp: 3;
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
.result {
  font-size: 13px;
  color: #666666;
  margin-left: 50px;
  float: left;
}
</style>