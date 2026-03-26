<template>
  <Layout class="layout-container">
    <Header class="header">
      <h2>会员套餐</h2>
      <Button type="text" @click="$router.go(-1)">返回</Button>
    </Header>
    <Content class="content">
      <Row :gutter="20">
        <Col :span="6" v-for="pkg in packageList" :key="pkg.id">
          <Card :bordered="true" :class="{ 'active': pkg.id === currentPackage }">
            <div class="package-header">
              <h3>{{ pkg.name }}</h3>
              <p class="price">¥{{ pkg.price }}</p>
            </div>
            <div class="package-body">
              <p>每日清洗限额：{{ pkg.dailyLimit === 99999 ? '无限' : pkg.dailyLimit }}单</p>
              <p>有效期：{{ pkg.days }}天</p>
            </div>
            <div class="package-footer">
              <Button type="primary" @click="buyPackage(pkg.id)" long>
                {{ pkg.price === 0 ? '立即使用' : '立即开通' }}
              </Button>
            </div>
          </Card>
        </Col>
      </Row>
    </Content>
    <Footer class="footer">
      <div>订单清洗工具 ©2026 版权所有</div>
    </Footer>
  </Layout>
</template>

<script>
export default {
  name: 'Package',
  data() {
    return {
      packageList: [],
      currentPackage: 1
    }
  },
  mounted() {
    this.getPackages();
  },
  methods: {
    // 获取套餐列表
    getPackages() {
      this.$axios.get('/user/packages')
        .then(res => {
          if (res.code === 200) {
            this.packageList = res.data;
          }
        });
    },
    // 购买套餐
    buyPackage(pkgId) {
      const pkg = this.packageList.find(item => item.id === pkgId);
      if (pkg.price === 0) {
        this.$Message.info('免费版已自动开通，可直接使用');
        return;
      }
      // 模拟支付（真实环境替换为微信/支付宝支付）
      this.$Modal.confirm({
        title: '开通会员',
        content: `确认开通${pkg.name}（¥${pkg.price}）？`,
        onOk: () => {
          // 调用支付接口
          this.$Message.success('支付成功，会员已开通');
          this.$router.push('/');
        }
      });
    }
  }
}
</script>

<style scoped>
.layout-container {
  height: 100vh;
}
.header {
  background-color: #fff;
  padding: 0 20px;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.content {
  padding: 20px;
  background-color: #f5f5f5;
}
.card {
  height: 100%;
  transition: all 0.3s;
}
.active {
  border: 2px solid #3399ff;
}
.package-header {
  text-align: center;
  padding: 10px 0;
  border-bottom: 1px solid #eee;
}
.price {
  font-size: 24px;
  color: #3399ff;
  margin: 10px 0;
}
.package-body {
  padding: 10px;
  text-align: center;
}
.package-footer {
  padding: 10px;
  border-top: 1px solid #eee;
}
.footer {
  text-align: center;
  padding: 10px;
  color: #666;
  background-color: #fff;
  border-top: 1px solid #eee;
}
</style>