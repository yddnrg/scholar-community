<template>
  <div class="whole">
    <div class="search_box">
      <div class="search_input">
        <el-input
          placeholder="请输入需要检索的文献信息..."
          v-model="searchkeywords"
        >
          <el-select
            v-model="select"
            slot="prepend"
            placeholder="检索类别"
            style="width: 120px"
          >
            <el-option
              v-for="item in advance_options"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            ></el-option>
          </el-select>
          <el-button slot="append" icon="el-icon-search"></el-button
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
        <el-input v-model="advance_search_1"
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
        <el-input v-model="advance_search_2"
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
        <el-input v-model="advance_search_3"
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
      排序:
      <div
        @click="set_order(1)"
        class="order"
        :class="order == 1 ? 'order_choose' : 'order'"
      >
        时间
      </div>
      <div
        @click="set_order(2)"
        class="order"
        :class="order == 2 ? 'order_choose' : 'order'"
      >
        下载量
      </div>
      <div
        @click="set_order(3)"
        class="order"
        :class="order == 3 ? 'order_choose' : 'order'"
      >
        引用量
      </div>
    </div>
    <div class="search_list">
      <div v-for="item in search_result" :key="item.id" class="list_card">
        <div class="title">{{ item.title }}</div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      searchkeywords: "", //检索关键字
      select: "", //检索类别
      order: 1, //排序选项
      is_advance: false,
      advance_search_1: "", //检索关键字
      advance_search_2: "",
      advance_search_3: "",
      advance_search_select1: "", //检索类别
      advance_search_select2: "",
      advance_search_select3: "",
      advance_logic_1: "", //逻辑链接
      advance_logic_2: "",
      date_range: "", //检索的时间范围
      advance_options: [
        //高级检索分类
        {
          value: "选项1",
          label: "关键词",
        },
        {
          value: "选项2",
          label: "篇名",
        },
        {
          value: "选项3",
          label: "作者",
        },
        {
          value: "选项4",
          label: "单位",
        },
        {
          value: "选项5",
          label: "摘要",
        },
        {
          value: "选项6",
          label: "分类号",
        },
        {
          value: "选项7",
          label: "DOI",
        },
      ],
      advance_logic: [
        //高级检索逻辑
        { label: "AND", value: "1" },
        { label: "OR", value: "2" },
        { label: "NOT", value: "3" },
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
        ],
      },
      search_result: [
        {
          id: 123456,
          title: "文献是十三订饭三分",
          author: ["sjfkd", "sfjkdl", "dsjfkd", "dslfj"],
          abstract:
            "值得注意的是，两个project是独立的，即使你没有完成第一个project，对第二个project的测试也不会产生什么影响。还有一些内容在官方pintos guide中都有提到，建议在开始着手修改代码前，通读一遍上文提到的官网教程。",
          date: "2021-11-20",
          keywords: ["pintos", "kejfi", "dfjkdjf"],
        },
      ],
    };
  },
  methods: {
    search() {},
    search_in_result() {},
    advance_search() {},
    advance_search_in_result() {},
    advance() {
      if (this.is_advance) this.is_advance = false;
      else this.is_advance = true;
    },
    set_order(type) {
      console.log(type);
      this.order = type;
    },
    reset() {
      this.advance_search_1 = "";
      this.advance_search_2 = "";
      this.advance_search_3 = "";
      this.advance_search_select1 = "";
      this.advance_search_select2 = "";
      this.advance_search_select3 = "";
      this.advance_logic_1 = "";
      this.advance_logic_2 = "";
      this.date_range = "";
    },
  },
};
</script>

<style lang="less" scoped>
.whole {
  width: 65%;
  height: 100%;
  margin: 0 auto;
  background-color: rgba(240, 240, 240, 0.8);
}
.search_box {
  // background-color: blue;
  height: 60px;
  width: 80%;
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
}
</style>