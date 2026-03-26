<template>
  <Layout class="layout-container">
    <Modal
      v-model="showWeixinModal"
      title="联系我们"
      width="300px" 
      :mask-closable="true"
      :closable="true"
    >
      <div style="text-align: center; padding: 20px 0;">
        <!-- 替换为实际的图片地址，支持本地静态资源/网络地址 -->
        <img 
          src="@/assets/weixin-qrcode.png" 
          alt="微信联系二维码" 
          style="width: 200px;  object-fit: cover;"
        >
        <p style="margin-top: 10px; color: #666;">扫码添加微信咨询</p>
      </div>
    </Modal>
    <!-- 头部 -->
    <Header class="header">
      <div class="header-left">
        <h2>全平台订单清洗工具</h2>
      </div>
      <div class="header-right">
        <!--
        <span>欢迎您：{{ userInfo.nickname }}</span>
        <span class="separator">|</span>
        <span>{{ userInfo.vipName }}</span>
        <span class="separator">|</span>
        <Button type="text" @click="goPackage">升级会员</Button>
        <span class="separator">|</span>
        -->
        <Button type="text" @click="showweixin">联系我们</Button>
      </div>
    </Header>

    <!-- 主体 -->
    <Content class="content">
      <Card>
        <Tabs value="订单清洗">
            <TabPane label="订单清洗" name="订单清洗">
              <!-- 
              <div class="quota-info">
                <p>今日剩余清洗次数：{{ userInfo.remainCount }} / {{ userInfo.dailyLimit }}</p>
                <p>会员过期时间：{{ userInfo.vipExpire || '永久免费' }}</p>
              </div>
              -->
              <Upload
                ref="upload"
                :action="uploadUrl"
                :headers="uploadHeaders"
                :before-upload="beforeUpload"
                :on-success="handleSuccess"
                :on-error="handleUploadError"
                accept=".xlsx,.xls"
                type="drag"
                style="width: 100%;"
              >
                <div style="padding: 20px 0;">
                  <Icon type="ios-cloud-upload" size="52" style="color: #3399ff;"></Icon>
                  <p style="font-size: 16px;">点击或拖拽文件至此处上传</p>
                  <p style="color: #666;">支持格式：.xlsx .xls</p>
                  <p style="color: #999;">支持平台：拼多多、抖音、淘宝、京东、美团、饿了么等</p>
                </div>
              </Upload>
              <div class="tips">
                <h4>使用说明：</h4>
                <ul>
                  <li>1. 上传从电商平台导出的订单Excel文件(<span style="color: red;">第一行必须是表头</span>)</li>
                  <li>2. 系统自动清洗手机号（去除符号、虚拟号后缀、86前缀等）</li>
                  <li>3. 下载清洗后的文件，可直接用于打单发货</li>
                  <li>4. 无效号码系统会原样放入Excel文件的“无效号码”页</li>
                  <li><span style="color: red;">5. 本网站承诺不会保存任何订单信息</span> </li>
                  <!--
                  <li>4. 免费版每日限100单，升级会员解锁更多额度</li>
                  -->
                </ul>
              </div>
            </TabPane>
            <TabPane label="手机号提取" name="手机号提取">
              导出类型&nbsp;&nbsp;
              <RadioGroup v-model="exportType">
                  <Radio label="Excel">
                      <span>Excel</span>
                  </Radio>
                  <Radio label="Txt">
                      <span>Txt</span>
                  </Radio>
              </RadioGroup>
              <br/>
              <RadioGroup v-model="symbol" v-if="exportType=='Txt'">
                  <Radio label=",">
                      <span>用,隔开</span>
                  </Radio>
                  <Radio label=";">
                      <span>用;隔开</span>
                  </Radio>
                  <Radio label="\r\n">
                      <span>每行一个号码</span>
                  </Radio>
              </RadioGroup>
              <div style="width: 100%;text-align: center;">
                <Input v-model="phoneContent" type="textarea" :rows="9" placeholder="将文本粘贴到此处" />   
                <Button type="info" :loading="loading" @click="extract" style="margin-top: 10px;">
                  <span v-if="!loading">开始提取</span>
                  <span v-else>提取中...</span>
                </Button>
              </div>
              <div class="tips">
                <h4>使用说明：</h4>
                <ul>
                  <li>1. 将包含手机号码的文字全部复制粘贴到文本框内</li>
                  <li>2. 选择导出文件类型，然后点击'开始提取'</li>
                </ul>
              </div>
            </TabPane>
        </Tabs>
        <div style="width: 100%;text-align: center;">
          <Input v-model="opinion" type="textarea" :rows="4" placeholder="输入您的宝贵意见" />   
          <Button type="info" :loading="loading" @click="sendOpinion" style="margin-top: 10px;">
            <span v-if="!loading">发送意见</span>
            <span v-else>发送中...</span>
          </Button>
        </div>
      </Card>
    </Content>

    <!-- 底部 -->
    <Footer class="footer">
      <div>订单清洗工具 ©2026 版权所有</div>
    </Footer>
  </Layout>
</template>

<script>
import axios from 'axios'
export default {
  name: 'HomePage',
  data() {
    return {
      userInfo: {},
      uploadUrl: this.$baseUrl+'/orders/clean',
      uploadHeaders: {
        token: localStorage.getItem('token')
      },
      opinion:"",
      phoneContent:"",
      exportType:"Excel",
      symbol:",",
      loading:false,
      showWeixinModal:false,
    }
  },
  mounted() {
    //this.getUserInfo();
  },
  methods: {
    // 上传失败回调
    handleUploadError(error, file) {
      console.error('文件上传失败：', error, file.name);
      // 区分错误类型，给出友好提示
      if (error.message.includes('Network Error')) {
        this.$Message.error({ content: '网络异常，请检查网络连接后重试', duration: 5 });
      } else if (error.status) {
        this.$Message.error({ content: '清洗失败', duration: 5 });
      } else {
        this.$Message.error({ content: '文件上传失败，请稍后重试', duration: 5 });
      }
    },
    //上传成功回显
    handleSuccess(res) {
      console.log('handleSuccess');
      let fileName=res.fileName;
      if (res.code == 0) {
        axios({
          method: 'post',
          url: this.$baseUrl+'/download',
          data: {
            path: res.path,
            fileName: res.fileName,
          },
          responseType: 'blob' // 关键！必须写
        }).then(res => {
          // 创建下载链接
          const blob = new Blob([res.data], {
            type: 'application/octet-stream'
          });
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = fileName; // 下载后保存的名字
          document.body.appendChild(a);
          a.click();
          a.remove();
          window.URL.revokeObjectURL(url);
          this.$Message.success("清洗成功");
        }).catch(err => {
          console.error('下载失败：', err);
          this.$Message.error("下载失败："+err);
        })
      } else {
        console.error('清洗失败：', res.msg);
        this.$Message.error("清洗失败："+res.msg);
      }
    },
    // 上传前校验
    beforeUpload(file) {
      const fileType = file.name.substring(file.name.lastIndexOf('.'));
      if (fileType !== '.xlsx' && fileType !== '.xls') {
        this.$Message.error('请上传Excel文件（.xlsx/.xls）');
        return false;
      }
      if (file.size > 50 * 1024 * 1024) {
        this.$Message.error('文件大小不能超过50MB');
        return false;
      }
      return true;
    },
    sendOpinion(){
      if(this.opinion==null||this.opinion==''){
        this.$Message.error('请输入意见');
        return;
      }
      this.loading=true;
      const formData = new FormData();
      formData.append('opinion', this.opinion);
      this.$axios.post('/orders/opinions/saveOpinion', formData)
      .then(res => {
        if (res.code == 0) {
          this.$Message.success("操作成功");
          this.opinion="";
        }
        else{
          this.$Message.error("操作失败："+res.msg);
        }
        this.loading=false;
      })
      .catch(err => {
        this.$Message.error("操作失败："+err);
        this.loading=false;
      });
    },
    extract(){
      if(this.phoneContent==null||this.phoneContent==''){
        this.$Message.error('请粘贴文本');
        return;
      }
      this.loading=true;
      ////
      var houzui="";
      if(this.exportType=='Excel'){
        houzui=".xlsx";
      }
      else{
        houzui=".txt";
      }
      const formData = new FormData();
      formData.append('content', this.phoneContent);
      formData.append('exportType', this.exportType);
      formData.append('symbol', this.symbol);
      var that=this;
      axios({
        method: 'post',
        url: this.$baseUrl+'/orders/mobileNumbers/extract',
        data: {
          content: this.phoneContent,
          exportType: this.exportType,
          symbol: this.symbol,
        },
        responseType: 'blob' // 关键！必须写
      }).then(res => {
        // 创建下载链接
        const blob = new Blob([res.data], {
          type: 'application/octet-stream'
        });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = "提取结果"+houzui; // 下载后保存的名字
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
        that.loading=false;
        this.$Message.success("提取成功");
      }).catch(err => {
        console.error('提取失败：', err);
        this.$Message.error("提取失败："+err);
        that.loading=false;
      })
      ////
      
      // this.$axios.post('/orders/mobileNumbers/extract', formData)
      // .then(res => {
      //   if (res.code == 0) {
      //     this.$Message.success("操作成功");
      //     this.phoneContent="";
      //   }
      //   else{
      //     this.$Message.error("操作失败："+res.msg);
      //   }
      //   this.loading=false;
      // })
      // .catch(err => {
      //   this.$Message.error("操作失败："+err);
      //   this.loading=false;
      // });
    },
    // 前往会员套餐
    goPackage() {
      this.$router.push('/package');
    },
    // 退出登录
    logout() {
      localStorage.removeItem('token');
      this.$router.push('/login');
      this.$Message.success('退出成功');
    },
    showweixin() {
      this.showWeixinModal=true;
    },
  }
}
</script>

<style scoped>
.layout-container {
  min-height:100vh;
}
.header {
  background-color: #fff;
  padding: 0 20px;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 60px;
  line-height: 60px;
}
.header-left h2 {
  margin: 0;
  color: #3399ff;
}
.header-right {
  color: #666;
}
.separator {
  margin: 0 10px;
  color: #eee;
}
.content {
  padding: 15px 20px;
  box-sizing: border-box;
  background-color: #f5f5f5;
}
.quota-info {
  padding: 10px;
  background-color: #f8f9fa;
  border-radius: 4px;
  margin-bottom: 10px;
}
.tips {
  margin-top: 15px;
  padding: 10px 15px;
  background-color: #f8f9fa;
  border-radius: 4px;
  box-sizing: border-box;
}
.tips ul {
  margin: 0;
  padding-left: 20px;
  color: #666;
}
.footer {
  text-align: center;
  padding: 10px;
  color: #666;
  background-color: #fff;
  border-top: 1px solid #eee;
}

</style>