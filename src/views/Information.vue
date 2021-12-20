<template>
  <div class="whole">
    <div class="title">
      {{ information.title
      }}<span class="claim" @click="claim_refer">[认领该文献]</span>
    </div>
    <div class="btn_group">
      <div class="button" @click="read">
        <i class="el-icon-reading"></i>查看原文
      </div>
      <div class="button"><i class="el-icon-folder-add"></i>加入收藏</div>
      <!-- <div class="button"><i class="el-icon-download"></i>下载</div> -->
      <div class="button"><i class="el-icon-link"></i>分享</div>
    </div>
    <div class="li">
      <span style="font-weight: 600" class="abstract">摘要: </span
      ><span class="abstract">{{ information.abst }}</span>
    </div>
    <div class="li">
      <span class="pre">关键词: </span>
      <span
        class="keywords"
        v-for="(keyword, index) in information.keywords"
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
        >{{ author.name }}</span
      >
    </div>
    <div class="li">
      <span class="pre">发布时间: </span><span>{{ information.year }}</span>
    </div>
    <div class="li">
      <span class="pre">单位: </span
      ><span
        class="organisation"
        v-for="(organisation, index) in information.organisations"
        :key="index"
        >{{ organisation }}</span
      >
    </div>
    <div class="li">
      <span class="pre">语言: </span><span>{{ information.lang }}</span>
    </div>
    <div class="li">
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
            v-for="(article, index) in information.relative"
            :key="index"
            class="article"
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
      dialog: false,
      claim: {
        real_name: "",
        user_identity: "",
        user_unit: "",
        user_introduction: "",
      },
    };
  },
  methods: {
    read() {
      // const { href } = this.$router.resolve("/Passage/" + this.id);
      window.open("http://" + this.information.url, "_blank");
    },
    claim_refer() {
      this.dialog = true;
    },
    submit_claim() {
      this.dialog = false;
      alert("1");
    },
    search(keyword) {
      const { href } = this.$router.resolve(
        "/Search/" + keyword + "/keywords/false"
      );
      window.open(href, "_blank");
    },
  },
  mounted() {
    var id = this.$route.params.id;
    this.id = id;
    this.information = {
      id: "53e9978ab7602d9701f47d0d",
      title: "CT引导下腹腔神经丛毁损治疗顽固性腹部癌痛的护理",
      content: null,
      abst: "nullCT引导下腹腔神经丛毁损治疗顽固性腹部癌痛的护理CT引导下腹腔神经丛毁损治疗顽固性腹部癌痛的护理CT引导下腹腔神经丛毁损治疗顽固性腹部癌痛的护理CT引导下腹腔神经丛毁损治疗顽固性腹部癌痛的护理",
      authors: [
        {
          id: "542cc87ddabfae4741522a8d",
          name: "null",
          org: null,
        },
        {
          id: "542c0942dabfae2b4e1d22ab",
          name: "null",
          org: null,
        },
        {
          id: "null",
          name: "null",
          org: null,
        },
        {
          id: "542a9f89dabfae5346b02b33",
          name: "null",
          org: null,
        },
        {
          id: "542c2674dabfae216e623478",
          name: "null",
          org: null,
        },
      ],
      doc_type: null,
      doi: "121d2212",
      isbn: null,
      issn: null,
      issue: "08",
      keywords: ["CT guided Neurolytic celiac plexus block Nursing"],
      lang: "zh",
      n_citation: 0,
      page_end: "94",
      page_start: "93",
      pdf: null,
      publisher: null,
      url: "www.baidu.com",
      venue: {
        id: "5451a5b7e0cf0b02b5f3495c",
        raw: "Journal of Nurses Training",
      },
      volume: null,
      year: 2013,
    };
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