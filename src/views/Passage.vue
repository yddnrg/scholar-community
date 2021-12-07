<template>
  <div class="whole">
    <el-container>
      <el-aside
        width="260px"
        style="border: 1px solid #e5e5e5; user-select: none"
        ><div class="aside">
          <div
            style="
              text-align: center;
              font-size: 20px;
              font-weight: 600;
              line-height: 50px;
              border-bottom: 1px solid #e5e5e5;
            "
          >
            文献目录
          </div>
          <div class="index" style="font-weight: 550" @click="jump('title')">
            {{ passage.title }}
          </div>
          <div
            v-for="(p, index) in passage.content"
            :key="index"
            class="index"
            style="font-weight: 500"
            @click="jump(index)"
          >
            {{ p.subtitle }}
          </div>
          <div class="index" @click="jump('refer')">参考文献</div>
        </div></el-aside
      ><el-main
        style="
          border-top: 1px solid #e5e5e5;
          border-right: 1px solid #e5e5e5;
          min-width: 700px;
        "
        ><div style="float: right; margin: 20px 20px">
          <div class="button"><i class="el-icon-folder-add"></i>加入收藏</div>
          <div class="button" @click="savePdf">
            <i class="el-icon-download"></i>下载
          </div>
        </div>
        <div id="exportPdf" ref="exportPdf" style="padding: 40px">
          <div class="title" id="title">{{ passage.title }}</div>
          <div style="text-align: center">
            <span
              v-for="author in passage.authors"
              :key="author"
              class="author"
              >{{ author }}</span
            >
          </div>
          <div style="text-align: center">
            <span
              v-for="orga in passage.organisations"
              :key="orga"
              class="organisation"
              >{{ orga }}</span
            >
          </div>
          <div class="abstract">
            <span style="font-weight: 600">摘 &nbsp; &nbsp; 要：</span
            ><span>{{ passage.abstract }}</span>
          </div>
          <div>
            <span style="font-weight: 600">关 键 词：</span>
            <span
              v-for="keyword in passage.keywords"
              :key="keyword"
              class="keyword"
              >{{ keyword }}</span
            >
          </div>
          <div>
            <div v-for="(p, index) in passage.content" :key="index">
              <div class="subtitle" :id="index">{{ p.subtitle }}</div>
              <div class="paragraph">{{ p.paragraph }}</div>
            </div>
          </div>
          <div>
            <div class="refer" id="refer">参考文献</div>
            <div
              v-for="(refer, index) in passage.reference"
              :key="index"
              class="refer_list"
            >
              [{{ index + 1 }}]. {{ refer }}
            </div>
          </div>
        </div>
      </el-main></el-container
    >
  </div>
</template>

<script>
export default {
  data() {
    return {
      id: "",
      passage: {
        id: "1121",
        title: "基于腔体约束激光诱导击穿铝士矿光谱的参数优化",
        authors: [
          "杨彦伟",
          "郝晓剑",
          "淄保武",
          "张瑞忠",
          "刘烨坤",
          "孙鹏",
          "郝文渊",
        ],
        organisations: [
          "中北大学仪器科学与动态辺试教育部重点实验室",
          "吕梁学院物理系",
          "山西华兴铝业有限公司",
        ],
        abstract:
          "本文基于外加腔体约束方法，对铝土矿中Al、Si两种元素的激光诱导击穿光谱（LIBS）实验参数进行了优化研究。通过设置压强、激光能量、延迟时间等参数，使用传统LIBS和外加腔体约束LIBS（CC-LIBS）分别对铝土矿样品进行激光烧蚀，选择Si Ⅰ 288.15nm和Al Ⅰ 308.21nm作为特征谱线对最优实验条件进行了分析。结果表明：压强为150MPa时，谱线强度偏差最小；能量为80mJ时，采集到的特征谱线SNR最大；延迟时间为1μs时，Al、Si两种元素得到的SNR最优，从而确定了最佳实验条件。与传统的LIBS相比，CC-LIBS采集到的特征谱线强度、信噪比(SNR)都有所提高，为铝土矿中Al、Si元素的检测提供了新的实验依据与思路，具有一定的参考价值。",
        keywords: [
          "外加腔体约束",
          "激光诱导击穿光谱",
          "铝土矿",
          "信噪比",
          "延迟时间",
        ],
        content: [
          {
            subtitle: "引言",
            paragraph:
              "铝合金材料由于其质地轻柔且强度高等优点，在交通、海洋、航天等领域轻量化部件中具有极高的应用性。铝土矿是铝合金生产过程中的主要原材料，因此快速、高精度检测铝土矿成分含量，对铝及铝合金的生产显得尤为重要，对促进我国铝土矿开发、铝工业发展具有重大意义。激光诱导击穿光谱（Laser-induced breakdown spectroscopy, LIBS）技术在最近几年发展迅速，是一种新型的原子发射光谱检测技术，它利用脉冲能量将激光聚焦于样品表面，样品表面吸收能量后快速升温产生等离子体，等离子体在冷却降温的过程中产生原子发射光谱，根据光谱强度大小实现待测样品中元素含量的检测[1,2,3,4]。LIBS因其操作简单、几乎对样品没有损耗等优点，利用光谱辐射信息对多物态材料[5,7]元素成分含量及种类进行研究，因此LIBS被广泛应用在矿物勘测[8,9]、生物制药[10,11]、冶金行业[12,13]等领域中。为了改进传统LIBS存在的灵敏度低、特征谱线的噪声较大等缺点，国内外研究学者提出利用多种辅助约束的方法来增强LIBS光谱强度，提高信噪比。Wang等[14]研究了激光脉冲能量及放电通道对火花放电辅助的LIBS影响，确定了LA-SIBS在检测铝合金、黄铜等样品下的最优实验条件，降低了元素的检出限。于丹等[15]研究了加热样品结合空间约束LIBS的方法对光谱强度的影响，他们发现样品温度升高时，光谱强度也会随着升高，当两种外部条件共同作用时LIBS收集到光谱的增强效果最好，在此条件下Al Ⅰ 396.2 nm谱线强度增大了2.1倍。李业秋等[16]人利用双脉冲DP-LIBS技术对大气中的重金属成分进行分析，并探讨了脉冲间隔对双脉冲激光所激发的谱线强度的影响，实验结果表明双脉冲激光可以有效增强光谱强度，同时谱线的稳定性也得到了一定的提高。Minchao Cui[17]利用长-短双脉冲激光诱导击穿光谱（DP - LIBS）对钢铁样品中的锰元素进行了定量分析，结果表明与单脉冲LIBS相比，DP-LIBS拟合系数R2从0.810提升到0.988，且平均预测相对误差也从29.3%下降到10.5%。本文通过激光诱导击穿光谱系统结合外加腔体约束对铝土矿中Si、Al元素光谱强度进行研究，通过分析特征谱线Si Ⅰ 288.15nm及Al Ⅰ 308.21nm的谱线强度及信噪比随实验参数的变化趋势，确定了铝土矿实验的最佳参数，并对所产生的现象进行相应的分析，为后续Si、Al元素含量检测奠定了基础。",
          },
          {
            subtitle: "1实验部分",
            paragraph:
              "为了改进传统LIBS存在的灵敏度低、特征谱线的噪声较大等缺点，国内外研究学者提出利用多种辅助约束的方法来增强LIBS光谱强度，提高信噪比。Wang等[14]研究了激光脉冲能量及放电通道对火花放电辅助的LIBS影响，确定了LA-SIBS在检测铝合金、黄铜等样品下的最优实验条件，降低了元素的检出限。于丹等[15]研究了加热样品结合空间约束LIBS的方法对光谱强度的影响，他们发现样品温度升高时，光谱强度也会随着升高，当两种外部条件共同作用时LIBS收集到光谱的增强效果最好，在此条件下Al Ⅰ 396.2 nm谱线强度增大了2.1倍。李业秋等[16]人利用双脉冲DP-LIBS技术对大气中的重金属成分进行分析，并探讨了脉冲间隔对双脉冲激光所激发的谱线强度的影响，实验结果表明双脉冲激光可以有效增强光谱强度，同时谱线的稳定性也得到了一定的提高。Minchao Cui[17]利用长-短双脉冲激光诱导击穿光谱（DP - LIBS）对钢铁样品中的锰元素进行了定量分析，结果表明与单脉冲LIBS相比，DP-LIBS拟合系数R2从0.810提升到0.988，且平均预测相对误差也从29.3%下降到10.5%。",
          },
          {
            subtitle: "2 结果与讨论",
            paragraph:
              "由于铝土矿中含有大量的硅杂质，硅杂质的存在使得铝及铝合金的生产过程变得复杂，且降低了铝土矿资源的品味，限制了铝合金行业的发展，因此需要重点检测铝土矿中的Si元素及Al元素。设置激光能量为70mJ，激光脉冲重复频率设置为50Hz，采集延迟时间为1μs，收集到的Si元素及Al元素的特征谱线在传统LIBS与外加腔体约束LIBS条件下的光谱对比如图3所示。铝土矿样品在处理过程中利用压片机对粉末状的铝土矿进行压片，压片机的参数设置直接影响样品颗粒之间的疏松程度，当激光击打到样品表面时，则会对特征光谱强度造成一定的影响。实验过程中，对粉状铝土矿样品研磨并过筛，筛目为100,设置压片机的压强大小为50MPa、100MPa、150MPa、200MPa、250MPa，将铝土矿粉末压制成厚度为2mm的薄片，每组光谱测量是15次激光脉冲作用的平均值，从图4可知，在不同压强下，Al、Si两种元素的特征谱线强度在一定范围内浮动，本文通过误差棒大小来反应谱线的稳定性，当压强为50MPa、100MPa、200MPa和250MPa时，所分析的两个特征谱线误差棒相对较大，当压强为150MPa时，误差棒较小，即收集到的光谱强度较为稳定，因此在后续制备样品时，选择压强为150MPa作为压制铝土矿样品的最优压强参数条件。",
          },
          {
            subtitle: "3 结论",
            paragraph:
              "本文研究了外加腔体约束LIBS、压片机压强变化、激光能量变化、光谱仪采集延迟时间对铝土矿中Si、Al元素特征光谱强度及信噪比的影响。实验结果表明压片机压强的大小，对样品的颗粒紧实度有一定的影响，进而影响光谱稳定性，当压强为150MPa时，光谱稳定性最好；随着激光能量的增强，特征光谱强度增大，同时信噪比呈现先增大后减小的趋势，且在80mJ时达到最大；当采集延迟逐渐增大时，光谱强度逐渐减小，且信噪比均为先增大后减小的趋势，当延迟时间在1μs时，信噪比最大；与未加约束相比，腔体约束可以增强等离子体的光谱强度，同时信噪比也得到了一定的增强。本文针对铝土矿样品激光诱导击穿光谱实验条件进行了优化研究，相关结论适合铝土矿LIBS检测分析，在铝土矿定性定量检测领域具有一定的普适性。",
          },
        ],
        reference: [
          "Mei Yaguang, Cheng Yuxin, Cheng Shusen, Hao Zhongqi, Guo Lianbo, Li Xiangyou, Zeng Xiaoyan. Simultaneous analysis of i, Mn and Ti segregation in pig iron by Iaser-induced breakdown spectroscopy J). Infrared and Laser Engineering, 2018, 47(8): 806003-0806003(8).(in Chinese)",
          "Erler A, Riebe D, Beitz T, et al. Soil Nutrient Detection for Precision Agriculture Using Handheld Laser-induced Breakdown Spectroscopy (LBS)and Multivariate Regression Methods(PLSR, Lasso and GPR)J. Sensors, 2020, 20(2): 418-421",
          "Li Yeqiu, Sun Chenglin, Li Qian, Dai Qin, Wu Rina, Zhang Shanchun, Yang Fan, Qiao Hongchao Analysis of the heavy metals in atmospheric particulate matter usingdual-pulsed laser-induced breakdown spectroscopy). Infrared and Laser Engineering, 2019, 48(10): 1005006-1005006(6).(in Chinese",
          "Jiajia HOU, Lei ZHANG, Yang ZHAO Mechanisms and efficient elimination approaches of self-absorption in LIBSJ) Plasma Science and Technology, 2019, 21(3): 1",
          "LI Honglian, KANG Shasha, XIE Hongjie, et al. Plasma characteristics and quantitative analysis of Pb and Ni in soil based on LBS technology). Optoelectronics Letters,2020,31(10):1036-1043.( in Chinese)",
        ],
      },
    };
  },
  methods: {
    jump(index) {
      document.getElementById(index).scrollIntoView({
        behavior: "smooth",
      });
    },
    //保存pdf
    savePdf() {
      this.$PDFSave(this.$refs.exportPdf, this.passage.title);
    },
  },
  mounted() {
    var id = this.$route.params.id;
    this.id = id;
  },
};
</script>

<style lang="less" scoped>
.whole {
  width: 80%;
  height: 100%;
  margin: 0 auto;
  background-color: #ffffff;
  font-family: "Microsoft YaHei";
  min-width: 700px;
  font-size: 17px;
  color: #666666;
}
/deep/.el-main {
  padding: 0px;
}
/deep/.el-aside {
  overflow: unset;
}
.aside {
  position: sticky;
  top: 0;
}
.index {
  padding: 7px 15px;
  border-bottom: 1px dashed #e5e5e5;
  cursor: pointer;
}
.index:hover {
  color: #417dc9;
}
.title {
  font-size: 27px;
  font-weight: 550;
  padding: 20px 0;
  color: #417dc9;
  text-align: center;
  margin-top: 40px;
}
.author {
  display: inline-block;
  padding: 7px 7px;
  user-select: none;
}
.author:hover {
  color: #417dc9;
}
.organisation {
  display: inline-block;
  padding: 7px 7px;
  user-select: none;
}
.abstract {
  padding-top: 7px;
  line-height: 30px;
}
.keyword {
  display: inline-block;
  padding: 7px 7px;
  user-select: none;
}
.keyword:hover {
  color: #417dc9;
}
.subtitle {
  color: #4092de;
  font-size: 20px;
  padding-top: 30px;
  padding-bottom: 10px;
  border-bottom: 1px dashed #4092de;
}
.paragraph {
  padding: 12px 0;
  line-height: 30px;
  text-indent: 2em;
}
.refer {
  text-align: center;
  font-weight: 600;
  font-size: 19px;
  padding: 10px 0;
}
.refer_list {
  font-size: 14px;
  padding: 5px 0;
}
.button {
  text-align: center;
  display: inline-block;
  font-size: 14px;
  color: #417dc9;
  padding: 4px 10px;
  margin-left: 15px;
  border-radius: 5px;
  border: 1px solid #417dc9;
  user-select: none;
  height: 22px;
  line-height: 22px;
}
.button:hover {
  background-color: #417dc9;
  color: white;
  cursor: pointer;
}
/deep/.el-icon-folder-add {
  padding-right: 4px;
}
/deep/.el-icon-download {
  padding-right: 4px;
}
</style>