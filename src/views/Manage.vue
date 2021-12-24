<template>
  <div class="whole">
    <div class="header">
      <span class="title">后台管理</span
      ><span class="btn" @click="out">退出后台</span>
    </div>
    <div class="main">
      <el-tabs tab-position="left">
        <el-tab-pane label="用户管理">
          <div class="search_input">
            <el-input
              placeholder="请输入需要检索的用户信息..."
              v-model="s_user"
            >
              <el-select
                v-model="user_select"
                slot="prepend"
                placeholder="检索类别"
                style="width: 100px"
                ><el-option
                  v-for="(item, index) in user_options"
                  :key="index"
                  :label="item.label"
                  :value="item.value"
                ></el-option
              ></el-select>
              <el-button
                slot="append"
                icon="el-icon-search"
                class="search_btn"
                @click="search_user"
              ></el-button
            ></el-input>
          </div>
          <div class="table">
            <el-table :data="user_list">
              <el-table-column prop="user_id" label="用户ID"></el-table-column>
              <el-table-column
                prop="user_name"
                label="用户名"
              ></el-table-column>
              <!-- <el-table-column
                prop="user_email"
                label="用户邮箱"
              ></el-table-column> -->
              <el-table-column prop="user_state" label="封禁状态"
                ><template slot-scope="scope">
                  <span v-if="scope.row.user_state === 0" style="color: #409eff"
                    >未封禁</span
                  >
                  <span v-if="scope.row.user_state === 1" style="color: red"
                    >已封禁</span
                  >
                </template>
              </el-table-column>
              <el-table-column prop="user_state" label="操作"
                ><template slot-scope="scope">
                  <!-- <el-button
                    type="primary"
                    @click="watch_user(scope.row.user_id)"
                    >查看</el-button
                  > -->
                  <el-button
                    v-if="scope.row.user_state === 0"
                    type="danger"
                    @click="ban_user(scope.row)"
                    >封禁</el-button
                  >
                  <el-button
                    v-if="scope.row.user_state === 1"
                    type="success"
                    @click="unban_user(scope.row)"
                    >解封</el-button
                  >
                </template>
              </el-table-column>
            </el-table>
          </div>
          <div style="text-align: center; padding: 13px 0">
            <el-pagination
              background
              layout="prev, pager, next,sizes"
              :current-page.sync="current_user_page"
              :page-size.sync="user_page_size"
              :page-sizes="[5, 10, 20, 40]"
              :total="user_num"
              @current-change="change_user_page"
              @size-change="change_user_page"
            >
            </el-pagination>
          </div>
        </el-tab-pane>
        <el-tab-pane label="文献管理">
          <div class="search_input">
            <el-input placeholder="请输入需要检索的文献..." v-model="s_refer">
              <el-select
                v-model="select"
                slot="prepend"
                placeholder="检索类别"
                style="width: 100px"
                ><el-option
                  v-for="(item, index) in refer_options"
                  :key="index"
                  :label="item.label"
                  :value="item.value"
                ></el-option
              ></el-select>
              <el-button
                slot="append"
                icon="el-icon-search"
                class="search_btn"
                @click="search_refer"
              ></el-button
            ></el-input>
          </div>
          <div class="search_set">
            <span class="result">检索结果: {{ refer_num }}条</span>
            排序:
            <div
              @click="set_order(1)"
              class="order"
              :class="order == 1 || order == 4 ? 'order_choose' : 'order'"
            >
              时间<span :class="order == 1 || order == 4 ? 'show' : 'visible'"
                ><i
                  :class="order == 4 ? 'el-icon-sort-up' : 'el-icon-sort-down'"
                ></i
              ></span>
            </div>
            <!-- <div
              @click="set_order(2)"
              class="order"
              :class="order == 2 || order == 5 ? 'order_choose' : 'order'"
            >
              下载量<span :class="order == 2 || order == 5 ? 'show' : 'visible'"
                ><i
                  :class="order == 5 ? 'el-icon-sort-up' : 'el-icon-sort-down'"
                ></i
              ></span>
            </div> -->
            <div
              @click="set_order(3)"
              class="order"
              :class="order == 3 || order == 6 ? 'order_choose' : 'order'"
            >
              引用量
              <span :class="order == 3 || order == 6 ? 'show' : 'visible'"
                ><i
                  :class="order == 6 ? 'el-icon-sort-up' : 'el-icon-sort-down'"
                ></i
              ></span>
            </div>
          </div>
          <div class="table" style="height: 400px">
            <el-table :data="refer_list">
              <el-table-column type="expand">
                <template slot-scope="scope">
                  <el-form label-position="left" class="refer_expand">
                    <el-form-item label="文献ID:"
                      ><span>{{ scope.row.id }}</span></el-form-item
                    >
                    <el-form-item label="文献标题:"
                      ><span>{{ scope.row.title }}</span></el-form-item
                    >
                    <el-form-item label="文献作者:"
                      ><span
                        v-for="(item, index) in scope.row.authors"
                        :key="index"
                        style="padding-right: 15px"
                        >{{ item.name }}</span
                      ></el-form-item
                    >
                    <el-form-item label="关键词:"
                      ><span
                        v-for="(item, index) in scope.row.keywordList"
                        :key="index"
                        style="padding-right: 15px"
                        >{{ item }}</span
                      ></el-form-item
                    >
                    <el-form-item label="摘要:">{{
                      scope.row.abst
                    }}</el-form-item>
                  </el-form>
                </template>
              </el-table-column>
              <!-- <el-table-column prop="id" label="文献ID"></el-table-column> -->
              <el-table-column prop="title" label="文献标题"></el-table-column>
              <el-table-column prop="year" label="发表时间"
                ><template slot-scope="scope">
                  <span>{{ scope.row.year }}年</span>
                </template>
              </el-table-column>
              <el-table-column label="操作">
                <template slot-scope="scope">
                  <el-button type="primary" @click="watch_refer(scope.row.id)"
                    >查看</el-button
                  >
                  <el-button type="danger" @click="delete_refer(scope.row.id)"
                    >删除</el-button
                  >
                </template>
              </el-table-column>
            </el-table>
            <div style="text-align: center; padding: 13px 0">
              <el-pagination
                background
                layout="prev, pager, next,sizes"
                :current-page.sync="current_refer_page"
                :page-size.sync="refer_page_size"
                :page-sizes="[5, 10, 20, 40]"
                :total="refer_num"
                @current-change="change_refer_page"
                @size-change="change_refer_page"
              >
              </el-pagination>
            </div>
          </div>
        </el-tab-pane>
        <el-tab-pane label="认领门户审核">
          <div class="box">
            <div class="remain">剩余审核数: {{ portal_num }}</div>
            <div class="h3">申请人</div>
            <div class="item">用户姓名: {{ portal.research_name }}</div>
            <div class="item">
              用户ID: <span>{{ portal.user_id }}</span>
            </div>
            <div class="item">用户身份: {{ portal.user_identity }}</div>
            <div class="item">用户单位: {{ portal.user_unit }}</div>
            <div class="item">个人简介: {{ portal.user_introduction }}</div>
            <div class="h3">证明材料</div>
            <div class="item">
              <el-button type="text" @click="download(portal.image)"
                >点击查看附件</el-button
              >
            </div>
            <div class="footer_btn">
              <el-button
                style="width: 110px; margin: 0 30px"
                type="success"
                :disabled="!btn_portal_pass"
                @click="check_portal(true)"
                >通过</el-button
              ><el-button
                style="width: 110px; margin: 0 30px"
                type="warning"
                :disabled="!btn_portal_reject"
                @click="check_portal(false)"
                >拒绝</el-button
              >
              <el-button
                style="width: 110px; margin: 0 30px"
                type="primary"
                :loading="portal_loading"
                @click="next_portal"
                >下一个</el-button
              >
            </div>
          </div>
        </el-tab-pane>
        <el-tab-pane label="认领文献审核">
          <div class="box">
            <div class="remain">剩余审核数: {{ refer_num }}</div>
            <div class="h3">申请人</div>
            <div class="item" v-if="Object.keys(claim_refer).length !== 0">
              用户姓名: {{ claim_refer.research_portal.research_name }}
            </div>
            <div class="item">
              用户ID: <span>{{ claim_refer.user_id }}</span>
            </div>
            <div class="item" v-if="Object.keys(claim_refer).length !== 0">
              用户单位:
              <span>{{ claim_refer.research_portal.research_org }}</span>
            </div>
            <div class="item" v-if="Object.keys(claim_refer).length !== 0">
              用户身份:
              <span>{{ claim_refer.research_portal.research_position }}</span>
            </div>
            <div class="h3">认领文献</div>
            <div class="item">
              <el-button type="text" @click="watch_refer(claim_refer.paper_id)"
                >点击查看文献</el-button
              >
            </div>
            <div class="footer_btn">
              <el-button
                style="width: 110px; margin: 0 30px"
                type="success"
                :disabled="!btn_claim_pass"
                @click="check_claim(true)"
                >通过</el-button
              ><el-button
                style="width: 110px; margin: 0 30px"
                type="warning"
                :disabled="!btn_claim_reject"
                @click="check_claim(false)"
                >拒绝</el-button
              >
              <el-button
                style="width: 110px; margin: 0 30px"
                type="primary"
                :loading="claim_loading"
                @click="next_claim"
                >下一个</el-button
              >
            </div>
          </div>
        </el-tab-pane>
        <el-tab-pane label="上传文献审核">
          <div class="box">
            <div class="remain">剩余审核数: {{ upload_num }}</div>
            <div class="h3">申请人</div>
            <!-- <div class="item">用户姓名: {{ upload.user_name }}</div> -->
            <div class="item">
              用户ID: <span>{{ upload.user_id }}</span>
            </div>
            <div class="h3">上传文献</div>
            <div class="item">
              文献标题:
              <span> {{ upload.refer.title }}</span>
            </div>
            <div class="item">
              关键字:
              <span
                class="keyword"
                v-for="(item, index) in upload.refer.keywordList"
                :key="index"
                >{{ item }}</span
              >
            </div>
            <div class="item">
              作者:
              <span
                class="keyword"
                v-for="(item, index) in upload.refer.authorList"
                :key="index"
                >{{ item.name }}</span
              >
            </div>
            <div class="item">
              摘要: <span>{{ upload.refer.abst }}</span>
            </div>
            <div class="item">
              语种:<span>{{ upload.refer.lang }}</span>
            </div>
            <div class="item">
              发表时间:<span>{{ upload.refer.year }}</span>
            </div>
            <div class="item" v-if="Object.keys(upload.refer).length !== 0">
              期刊:<span>{{ upload.refer.venue.raw }}</span>
            </div>
            <div class="item">
              文献原文:
              <el-button type="text" @click="download(upload.url)"
                >点击查看附件</el-button
              >
            </div>
            <div class="footer_btn">
              <el-button
                style="width: 110px; margin: 0 30px"
                type="success"
                :disabled="!btn_upload_pass"
                @click="check_upload(true)"
                >通过</el-button
              ><el-button
                style="width: 110px; margin: 0 30px"
                type="warning"
                :disabled="!btn_upload_reject"
                @click="check_upload(false)"
                >拒绝</el-button
              >
              <el-button
                style="width: 110px; margin: 0 30px"
                type="primary"
                :loading="upload_loading"
                @click="next_upload"
                >下一个</el-button
              >
            </div>
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>


<script>
export default {
  data() {
    return {
      session_id: "",
      s_user: "", //搜索用户关键字
      user_select: "1", //搜索用户的类别id or name
      user_num: 10, //结果数量
      order: 1, //搜索文献排序
      select: "title", //搜索文献类别
      s_refer: "", //搜索文献关键字
      refer_num: 0, //文献结果数量
      current_user_page: 1, //用户搜索当前页
      current_refer_page: 1, //文献搜索当前页
      user_page_size: 10, //用户搜索条数
      refer_page_size: 10, //文献搜索条数
      refer_options: [
        //文献类别
        { value: "title", label: "篇名" },
        { value: "keywords", label: "关键词" },
        { value: "authors", label: "作者" },
        { value: "venue", label: "期刊" },
        { value: "abst", label: "摘要" },
        { value: "doi", label: "DOI" },
      ],
      user_options: [
        //用户搜索类别
        { value: "1", label: "用户名" },
        { value: "2", label: "用户ID" },
      ],
      user_list: [], //搜索用户结果
      refer_list: [], //搜索文献结果
      portal_num: 0, //剩余门户审核数
      portal: {}, //认领门户审核信息表单
      refer_num: 0, //剩余文献审核数
      claim_refer: {}, //认领文献审核信息表单
      upload_num: 0,
      upload: {
        //上传文献审核表单
        user_id: "",
        url: "",
        apply_id: "",
        refer: {},
      },
      claim_loading: false,
      btn_claim_reject: false,
      btn_claim_pass: false,
      portal_loading: false,
      btn_portal_reject: false,
      btn_portal_pass: false,
      upload_loading: false,
      btn_upload_reject: false,
      btn_upload_pass: false,
    };
  },
  mounted() {
    this.$store.commit("initLog");
    var session = window.sessionStorage.getItem("session_id");
    this.session_id = session;
    if (this.$store.state.isAdminLogin === false) {
      this.$message.error("无访问权限!");
      this.$router.push("/Mainpage");
    } else {
      this.next_portal();
      this.next_claim();
      this.next_upload();
    }
  },
  methods: {
    out() {
      var session_id = window.sessionStorage.getItem("session_id");
      var user_id = window.sessionStorage.getItem("user_id");
      user_id = new Number(user_id);
      this.$http
        .post("/user/logout", {
          session_id: session_id,
          user_id: user_id,
        })
        .then((res) => {
          if (res.data.success === "true") {
            this.$store.commit("logout");
            this.$message.info("管理员退出!");
            this.$router.push("/Mainpage");
          }
        })
        .catch((err) => {
          this.$store.commit("logout");
          this.$message.info("管理员退出!");
          this.$router.push("/Mainpage");
        });
    },
    get_search_cond() {
      //收集普通检索的条件
      var flag = false;
      var cls = [this.select];
      var content = [this.s_refer];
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
        page: this.current_refer_page,
        size: this.refer_page_size,
      };
      return cond;
    },
    search_user() {
      if (this.s_user === "") {
        this.$message.info("请输入要搜索的关键词!");
        return;
      }
      if (this.user_select == 1) {
        this.$http
          .post("/searchUserByName", {
            session_id: this.session_id,
            user_nick_name: this.s_user,
          })
          .then((res) => {
            if (res.data.success === "true") {
              this.user_list = [];
              var user = {
                user_id: res.data.user_id,
                user_name: res.data.user_nick_name,
                user_state: res.data.user_is_baned,
              };
              this.user_list.push(user);
            } else {
              this.$message.info(res.data.message);
            }
          });
      } else {
        var i = new Number(this.s_user);
        // console.log(i);
        if (window.isNaN(i)) {
          this.$message.info("检索用户ID只接受整数!");
          return;
        }
        this.$http
          .post("/searchUserById", {
            session_id: this.session_id,
            user_id: i,
          })
          .then((res) => {
            if (res.data.success === "true") {
              this.user_list = [];
              var user = {
                user_id: res.data.user_id,
                user_name: res.data.user_nick_name,
                user_state: res.data.user_is_baned,
              };
              this.user_list.push(user);
            } else {
              this.$message.info(res.data.message);
            }
          });
      }
    },
    search_refer() {
      // console.log(this.select);
      // console.log(this.date_range);
      if (this.s_refer === "") {
        this.$message.info("请输入搜索关键字!");
        return;
      }
      var search = this.get_search_cond();
      // console.log(this.last_search);
      this.$http
        .post("/search", search)
        .then((res) => {
          //TODO:返回状态判断
          // console.log(res);
          this.refer_list = this.clone(res.data.result);
          this.refer_num = res.data.amount;
          // console.log(this.refer_list);
        })
        .catch((err) => {
          this.$message.error("网络错误,请稍后再试!");
        });
    },
    ban_user(user) {
      this.$http
        .post("/banUser", {
          session_id: this.session_id,
          user_id: user.user_id,
        })
        .then((res) => {
          if (res.data.success === "true") {
            user.user_state = 1;
          } else {
            this.$message.info(res.data.message);
          }
        });
    },
    unban_user(user) {
      this.$http
        .post("/unBanUser", {
          session_id: this.session_id,
          user_id: user.user_id,
        })
        .then((res) => {
          if (res.data.success === "true") {
            user.user_state = 0;
          } else {
            this.$message.info(res.data.message);
          }
        });
    },
    delete_refer(pid) {
      this.$http
        .post("/deletepaper", { paperId: pid })
        .then((res) => {
          this.$message.success("删除成功!");
        })
        .catch((err) => {
          this.$message.error("网络错误,请稍后再试!");
        });
    },
    watch_user(aid) {
      alert(aid);
    },
    watch_refer(pid) {
      const { href } = this.$router.resolve("/Information/" + pid);
      window.open(href, "_blank");
    },
    async check_portal(isPass) {
      //审核申请门户
      this.btn_portal_reject = false;
      this.btn_portal_pass = false;
      if (isPass) {
        //通过
        this.$http
          .post("/getAuthorId", {
            name: this.portal.research_name,
            org: this.portal.user_unit,
          })
          .then((res) => {
            var d = res.data.result[0];
            var author_id = d.id;
            var paper_number = d.n_pubs;
            var references_number = d.n_citation;
            this.$http
              .post("/addResearchPortal", {
                user_id: this.portal.user_id,
                apply_id: this.portal.apply_id,
                research_org: this.portal.user_unit,
                avatar: this.portal.image,
                research_name: this.portal.research_name,
                research_position: this.portal.user_identity,
                description: this.portal.user_introduction,
                session_id: this.session_id,
                author_id: author_id,
                paper_number: paper_number,
                references_number: references_number,
              })
              .then((res) => {
                if (res.data.success === "true") {
                  this.$message.success("提交成功!");
                  // this.next_portal();
                } else {
                  this.$message.error(res.data.message);
                }
              });
          });
      } else {
        //拒绝
        this.$http
          .post("/refuseApplication", {
            apply_id: this.portal.apply_id,
            user_id: this.portal.user_id,
            session_id: this.session_id,
          })
          .then((res) => {
            if (res.data.success === "true") {
              this.$message.success("提交成功!");
              // this.next_portal();
            } else {
              this.$message.error(res.data.message);
            }
          });
      }
    },
    check_upload(isPass) {
      //审核上传文献
      this.btn_upload_reject = false;
      this.btn_upload_pass = false;
      if (isPass) {
        //通过;
        this.$http.post("/agreePaperApplication", {
          user_id: this.upload.user_id,
          apply_id: this.upload.apply_id,
          session_id: this.session_id,
        });
        console.log(this.upload);
        this.upload.refer.abstract = this.upload.refer.abst;
        this.upload.refer.keywords = this.upload.refer.keywordList.join(",");
        this.upload.refer.url.push("139.9.128.192:8081/" + this.upload.url);
        this.$http.post("/addpaper", this.upload.refer).then((res) => {
          if (res.data.status) this.$message.success("提交成功!");
        });
      } else {
        //拒绝
        this.$http
          .post("/refusePaperApplication", {
            apply_id: this.upload.apply_id,
            user_id: this.upload.user_id,
            session_id: this.session_id,
          })
          .then((res) => {
            if (res.data.success === "true") {
              this.$message.success("提交成功!");
              // this.next_portal();
            } else {
              this.$message.error(res.data.message);
            }
          });
      }
    },
    check_claim(isPass) {
      this.btn_claim_reject = false;
      this.btn_claim_pass = false;
      if (isPass) {
        this.$http.post("/agreePaperGetApplication", {
          apply_id: this.claim_refer.apply_id,
          user_id: this.claim_refer.user_id,
          session_id: this.session_id,
        });
        // .then((res) => {
        //   if (res.data.success === "true") {
        //     this.$message.success("提交成功!");
        //   } else {
        //     this.$message.error(res.data.message);
        //   }
        // });
        this.$http
          .post("/setPaperAuthorId", {
            paperId: this.claim_refer.paper_id,
            authorId: this.claim_refer.author_id,
            authorName: this.claim_refer.research_portal.research_name,
          })
          .then((res) => {
            if (res.data.status === true) {
              this.$message.success("认领成功,审核通过!");
            } else {
              this.$message.success("审核通过,已将该作者添加到文献作者中!");
            }
          })
          .catch((err) => {
            this.$message.error("添加信息失败!");
          });
      } else {
        this.$http
          .post("/refusePaperGetApplication", {
            apply_id: this.claim_refer.apply_id,
            user_id: this.claim_refer.user_id,
            session_id: this.session_id,
          })
          .then((res) => {
            if (res.data.success === "true") {
              this.$message.success("提交成功!");
            } else {
              this.$message.error(res.data.message);
            }
          });
      }
    },
    next_portal() {
      //请求下一个门户申请
      this.portal_loading = true;
      var session_id = window.sessionStorage.getItem("session_id");
      this.$http
        .post("/getApplyResearchPortal", { session_id: session_id })
        .then((res) => {
          console.log(res);
          if (res.data.success === "true") {
            this.portal.user_id = res.data.user_id;
            this.portal.apply_id = res.data.apply_id;
            this.portal.user_unit = res.data.research_org;
            this.portal.user_identity = res.data.research_position;
            this.portal.user_introduction = res.data.description;
            this.portal.research_name = res.data.research_name;
            this.portal.image = res.data.avatar;
            this.portal_num = res.data.num;
            // this.paper_number = res.data.paper_number;
            // this.references_number = res.data.references_number;
            this.$message.success("获取到新的门户认领审核!");
            this.btn_portal_reject = true;
            this.btn_portal_pass = true;
          } else {
            this.$message(res.data.message);
            this.portal_num = 0;
          }
          this.portal_loading = false;
        })
        .catch((err) => {
          this.$message.error("网络错误,请稍后再试!");
        });
    },
    next_claim() {
      this.claim_loading = true;
      this.$http
        .post("/getPaperGetApplication", { session_id: this.session_id })
        .then((res) => {
          if (res.data.success == "true") {
            console.log(res);
            this.claim_refer.user_id = res.data.user_id;
            this.claim_refer.apply_id = res.data.apply_id;
            this.claim_refer.author_id = res.data.author_id;
            this.claim_refer.portal_id = res.data.portal_id;
            this.refer_num = res.data.num;
            this.claim_refer.paper_id = res.data.paper_id;
            this.claim_refer.research_portal = this.clone(
              res.data.research_portal
            );
            this.$message.success("获取到新的文献认领审核!");
            this.btn_claim_reject = true;
            this.btn_claim_pass = true;
          } else {
            this.$message.info(res.data.message);
            this.refer_num = 0;
          }
          this.claim_loading = false;
        });
    },
    next_upload() {
      this.upload_loading = true;
      this.$http
        .post("/getPaperApplication", { session_id: this.session_id })
        .then((res) => {
          if (res.data.success !== "false") {
            this.upload.refer = JSON.parse(res.data.paper_content);
            this.upload_num = res.data.num;
            this.upload.user_id = res.data.user_id;
            this.upload.url = res.data.avatar;
            this.upload.apply_id = res.data.apply_id;
            this.$message.success("获取到新的上传文献审核!");
            console.log(this.upload);
            this.btn_upload_reject = true;
            this.btn_upload_pass = true;
          } else {
            this.$message.info(res.data.message);
            this.upload_num = 0;
          }
          this.upload_loading = false;
        });
    },
    change_user_page(page) {},
    change_refer_page(page) {
      this.search_refer();
    },
    set_order(type) {
      //排序
      // console.log(type);
      if (this.order === type) {
        this.order = type + 3;
      } else this.order = type;
      //>>>>>>>>>>>>>>>
      //需要重新获取
      this.search_refer();
    },
    download(url) {
      // const { href } = this.$router.resolve({ path: url });
      window.open("http://139.9.128.192:8081/" + url, "_blank");
    },
    clone(obj) {
      return JSON.parse(JSON.stringify(obj));
    },
  },
  computed: {
    // show_user_list() {
    //   return this.user_list.slice(
    //     this.user_page_size * (this.current_user_page - 1),
    //     this.user_page_size * this.current_user_page
    //   );
    // },
    // show_refer_list() {
    //   return this.refer_list.slice(
    //     this.refer_page_size * (this.current_refer_page - 1),
    //     this.refer_page_size * this.current_refer_page
    //   );
    // },
  },
};
</script>

 <style lang="less" scoped>
.whole {
  min-width: 1200px;
}
.header {
  width: 100%;
  background-color: rgba(247, 247, 247, 0.8);
  height: 60px;
  line-height: 60px;
}
.main {
  height: 600px;
  // background-color: #eeeeee;
}
/deep/.el-tabs {
  height: 100%;
}
/deep/.el-tabs__item {
  width: 170px;
  text-align: center !important;
  font-size: 20px;
  height: 60px;
  line-height: 60px;
}
.title {
  display: inline-block;
  font-size: 27px;
  font-weight: 600;
  height: 60px;
  line-height: 60px;
  font-family: "Microsoft YaHei";
  color: #215db1;
  user-select: none;
  margin-left: 30px;
  overflow: auto;
}
.btn {
  display: inline-block;
  position: absolute;
  right: 0;
  height: 60px;
  line-height: 60px;
  font-weight: 600;
  user-select: none;
  cursor: pointer;
  padding: 0 20px;
  color: #215db1;
}
.btn:hover {
  color: #ff6c00;
  background-color: rgba(230, 230, 230, 0.6);
}
.search_input {
  width: 60%;
  margin: 25px auto;
}
.search_btn {
  width: 80px;
}
.table {
  margin: 0 auto;
  min-height: 500px;
  width: 80%;
}
.search_set {
  width: 80%;
  font-size: 17px;
  margin: 15px auto;
  padding-bottom: 5px;
  text-align: right;
  border-bottom: 1px dashed #ccc;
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
/deep/.el-form-item__label {
  width: 90px;
  color: #99a9bf;
}
/deep/ .el-form-item__content {
  width: 800px;
}
/deep/.el-tab-pane {
  max-height: 600px;
  overflow: auto;
}
.refer_title {
  user-select: none;
  cursor: pointer;
  color: #0f5de5;
}
.refer_title:hover {
  color: #ff6c00;
}
.user_name {
  user-select: none;
  cursor: pointer;
  color: #0f5de5;
}
.user_name:hover {
  color: #ff6c00;
}
.box {
  width: 60%;
  margin: 0 auto;
}
.h3 {
  font-size: 25px;
  font-weight: 600;
  color: #215db1;
  padding-bottom: 5px;
  padding-top: 10px;
  border-bottom: 1px dashed #ccc;
  user-select: none;
}
.item {
  padding-top: 17px;
  font-size: 17px;
  color: #515a6e;
  user-select: none;
}
.keyword {
  padding: 0 7px;
}
.footer_btn {
  margin-top: 50px;
  text-align: center;
}
.remain {
  font-size: 14px;
  color: #666;
  padding-top: 15px;
  padding-bottom: 5px;
}
.result {
  font-size: 13px;
  color: #666666;
  margin-left: 50px;
  float: left;
}
</style>