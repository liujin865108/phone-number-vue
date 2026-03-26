<template>
  <Layout class="layout-container">
    <Header class="header">
      <h2>清洗记录</h2>
      <Button type="text" @click="$router.go(-1)">返回</Button>
    </Header>
    <Content class="content">
      <Card>
        <Table
          :columns="columns"
          :data="recordList"
          :loading="loading"
          border
        ></Table>
        <Page
          :total="total"
          :current="pageNum"
          :page-size="pageSize"
          @on-change="getRecords"
          style="margin-top: 20px; text-align: right;"
        ></Page>
      </Card>
    </Content>
    <Footer class="footer">
      <div>订单清洗工具 ©2026 版权所有</div>
    </Footer>
  </Layout>
</template>

<script>
export default {
  name: 'Record',
  data() {
    return {
      columns: [
        {
          title: '文件名',
          key: 'filename'
        },
        {
          title: '总订单数',
          key: 'total'
        },
        {
          title: '成功数',
          key: 'success'
        },
        {
          title: '失败数',
          key: 'fail'
        },
        {
          title: '清洗时间',
          key: 'createTime'
        }
      ],
      recordList: [],
      loading: false,
      pageNum: 1,
      pageSize: 10,
      total: 0
    }
  },
  mounted() {
    this.getRecords();
  },
  methods: {
    // 获取清洗记录
    getRecords(pageNum = 1) {
      this.pageNum = pageNum;
      this.loading = true;
      this.$axios.post('/order/records', {
        pageNum: this.pageNum,
        pageSize: this.pageSize
      })
        .then(res => {
          if (res.code === 200) {
            this.recordList = res.data.records;
            this.total = res.data.total;
          }
          this.loading = false;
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
.footer {
  text-align: center;
  padding: 10px;
  color: #666;
  background-color: #fff;
  border-top: 1px solid #eee;
}
</style>