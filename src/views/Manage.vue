<template>
<div class="whole-manage"> 

 <div class="search_box1" v-if='a'>
      <div class="search_input">
        <el-input
          placeholder="请输入需要检索的用户姓名..."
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
            >搜索</el-button
          ><el-divider
            direction="vertical"
            slot="append"
            style="padding: 0 15px"
          ></el-divider
          ></el-input
        >
      </div>
    </div>


 <div class="search_box2" v-if='b'>
      <div class="search_input">
        <el-input
          placeholder="请输入需要检索的用户姓名..."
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
            >搜索</el-button
          ><el-divider
            direction="vertical"
            slot="append"
            style="padding: 0 15px"
          ></el-divider
          ></el-input
        >
      </div>
    </div>

 <div class="search_box3" v-if='c'>
      <div class="search_input">
        <el-input
          placeholder="请输入需要检索的用户姓名..."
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
            >搜索</el-button
          ><el-divider
            direction="vertical"
            slot="append"
            style="padding: 0 15px"
          ></el-divider
          ></el-input
        >
      </div>
    </div>

<div class ="left-label">  <!-- 左侧的标签 -->
<el-row class="tac"> 
  <el-col :span="4">
    <el-menu
      default-active="2"
      class="el-menu-vertical-demo"
      @open="handleOpen"
      @close="handleClose">
      
      <el-menu-item index="1" @click = "ifxianshi(1)" >
        <i class="el-icon-menu" ></i>
        <span slot="title" >用户管理</span>
      </el-menu-item>

      <el-menu-item index="2"   @click = "ifxianshi(2)">
        <i class="el-icon-reading"></i>
        
        <span slot="title" >用户审核</span>
      </el-menu-item>

        <el-menu-item index="2"   @click = "ifxianshi(2)">
        <i class="el-icon-reading"></i>
        
        <span slot="title" >文献管理</span>
      </el-menu-item>

      <el-menu-item index="3" @click = "ifxianshi(3)">
        <i class="el-icon-document"></i>
        <span slot="title"  >文献审核</span>
      </el-menu-item>
      
    </el-menu>
  </el-col>
  <el-col :span="12">
  </el-col>
</el-row>
</div>

<div class ="search_list1"  v-if="a" >
    <el-table
    :data="currentpaper"
    stripe
    style="width: 100% "
    >
    <el-table-column
      prop="number"
      label="序号1"
      width="350">
    </el-table-column>
    <el-table-column
      prop="yhusername"
      label="用户名"
      width="350">
    </el-table-column>
    <el-table-column
      prop="yhname"
      label="姓名"
      width="350">
    </el-table-column>
  </el-table>

<el-pagination
  background
  layout="prev, pager, next"
  :total="1000">
</el-pagination>

<div class="block" >
                <el-pagination
                  background
                  layout="prev, pager, next"
                  :total="papertotal"
                  pager-count="5"
     
                  :current-page="currentpage"
                  @current-change="changepage"
                >
                </el-pagination>
  </div>

</div>


<div class ="search_list2" v-if="b" >
    <el-table
    :data="currentpaper"
    stripe
    style="width: 100% "
    >
    <el-table-column
      prop="number"
      label="序号2"
      width="350">
    </el-table-column>
    <el-table-column
      prop="yhusername"
      label="用户名"
      width="350">
    </el-table-column>
    <el-table-column
      prop="yhname"
      label="姓名"
      width="350">
    </el-table-column>
  </el-table>

<el-pagination
  background
  layout="prev, pager, next"
  :total="1000">
</el-pagination>

<div class="block" >
                <el-pagination
                  background
                  layout="prev, pager, next"
                  :total="papertotal"
                  pager-count="5"
     
                  :current-page="currentpage"
                  @current-change="changepage"
                >
                </el-pagination>
  </div>

</div>

<div class ="search_list3" v-if="c">
    <el-table
    :data="currentpaper"
    stripe
    style="width: 100% "
    >
    <el-table-column
      prop="number"
      label="序号3"
      width="350">
    </el-table-column>
    <el-table-column
      prop="yhusername"
      label="用户名"
      width="350">
    </el-table-column>
    <el-table-column
      prop="yhname"
      label="姓名"
      width="350">
    </el-table-column>
  </el-table>

<el-pagination
  background
  layout="prev, pager, next"
  :total="1000">
</el-pagination>

<div class="block" >
                <el-pagination
                  background
                  layout="prev, pager, next"
                  :total="papertotal"
                  pager-count="5"
     
                  :current-page="currentpage"
                  @current-change="changepage"
                >
                </el-pagination>
  </div>

</div>


</div>


</template>


<script>
  export default {
     data() {
    return {

        tableData: [
        {
          number: '01',
          yhusername: '+86-130 1393 6118',
          yhname: '爱德华'
        },
         {
          number: '02',
          yhusername: '+86-130 1393 6118',
          yhname: '爱德华'
        }, 
        {
          number: '03',
          yhusername: '+86-130 1393 6118',
          yhname: '爱德华'
        }, 
        {
          number: '04',
          yhusername: '+86-130 1393 6118',
          yhname: '爱德华'
        },
        {
          number: '05',
          yhusername: '+86-130 1393 6118',
          yhname: '爱德华'
        },
        {
          number: '06',
          yhusername: '+86-130 1393 6118',
          yhname: '爱德华'
        },
        {
          number: '07',
          yhusername: '+86-130 1393 6118',
          yhname: '爱德华'
        },
        {
          number: '08',
          yhusername: '+86-130 1393 6118',
          yhname: '爱德华'
        },
        {
          number: '09',
          yhusername: '+86-130 1393 6118',
          yhname: '爱德华'
        },
        {
          number: '10',
          yhusername: '+86-130 1393 6118',
          yhname: '爱德华'
        },
        {
          number: '11',
          yhusername: '+86-130 1393 6118',
          yhname: '爱德华'
        },
        {
          number: '12',
          yhusername: '+86-130 1393 6118',
          yhname: '爱德华'
        },
        {
          number: '13',
          yhusername: '+86-130 1393 6118',
          yhname: '爱德华'
        }],

          papertotal:13,//总共多少条数据
          currentpage:1,//当前页数
          //a,b,c是控制右侧菜单栏显示相应的界面
          a:true,
          b:false,
          c:false,
          currentpaper:[   //需要显示的数据
            {
             number: '',
             yhusername: '',
             yhname: ''
            }
          ],
   
    };
     },

    methods: {

      changepage(val){
      this.currentpage=val;
      this.change_current_paper(this.currentpage);
    },

    change_current_paper(val){//在某一页时，currentpaper里的内容换到当前页对应的
  
      this.currentpaper=[];
      if(val==1){
        if(this.papertotal<=10){
          for(var i=0;i<this.papertotal;i++){
            var a={
             number: '',
             yhusername: '',
             yhname: ''
          };
            a.number=this.tableData[i].number;
            a.yhusername=this.tableData[i].yhusername;
            a.yhname=this.tableData[i].yhname;
            this.currentpaper.push(a)
          }
        }else{
          
          for(var i=0;i<10;i++){
            var a={
             number: '',
             yhusername: '',
             yhname: ''
          };
             a.number=this.tableData[i].number;
            a.yhusername=this.tableData[i].yhusername;
            a.yhname=this.tableData[i].yhname;
            this.currentpaper.push(a)
           
          }
        }
      }else{
        var paperremain;
        paperremain=this.papertotal-10*(val-1);
        if(this.paperremain<=10){  
          var j=10*(val-1);
          for(var i=j;i<(j+paperremain);i++){
            var a={
             number: '',
             yhusername: '',
             yhname: ''
          };
             a.number=this.tableData[i].number;
            a.yhusername=this.tableData[i].yhusername;
            a.yhname=this.tableData[i].yhname;
            this.currentpaper.push(a)
            
          }
        }else{
          var j=10*(val-1);
          for(var i=j;i<j+10;i++){
             var a={
             number: '',
             yhusername: '',
             yhname: ''
          };
             a.number=this.tableData[i].number;
            a.yhusername=this.tableData[i].yhusername;
            a.yhname=this.tableData[i].yhname;
            this.currentpaper.push(a)

          }
        }
      }
    },
    ifxianshi(val)
    {
      if(val==1)
      {
        this.a=true;
        this.b=false;
        this.c=false;
      }
       else if(val==2)
      {
        this.a=false;
        this.b=true;
        this.c=false;
      }
       else if(val==3)
      {
        this.a=false;
        this.b=false;
        this.c=true;
      }
    }

    }
  }
</script>

<style scoped>

.search_box1{
  height: 100px;
  width: 60%;
  margin: 0px auto;
  padding-top: 80px;
}

.search_list1{
  height: 100px;
  width: 80%;
  margin: 0px auto;
  margin-top: -70px;
  margin-right:10px;
  padding-top: 0px;
}

.search_box2{
  height: 100px;
  width: 60%;
  margin: 0px auto;
  padding-top: 80px;
}

.search_list2{
  height: 100px;
  width: 80%;
  margin: 0px auto;
  margin-top: -70px;
  margin-right:10px;
  padding-top: 0px;
}

.search_box3{
  height: 100px;
  width: 60%;
  margin: 0px auto;
  padding-top: 80px;
}

.search_list3{
  height: 100px;
  width: 80%;
  margin: 0px auto;
  margin-top: -70px;
  margin-right:10px;
  padding-top: 0px;
}

.left-label{
  height: 60px;
  width: 100%;
  padding-top: 50px;
}

.block{
  margin: 0px auto;
  margin-right:30px;
}
</style>