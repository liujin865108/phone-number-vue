<template>
  <div class="login-container">
    <Card title="订单清洗工具 - 登录" class="login-card">
      <Form ref="loginForm" :model="loginForm" :rules="loginRules" inline>
        <FormItem prop="phone">
          <Input v-model="loginForm.phone" placeholder="请输入手机号" maxlength="11">
            <Icon type="ios-contact" slot="prepend"></Icon>
          </Input>
        </FormItem>
        <FormItem prop="code">
          <Input v-model="loginForm.code" placeholder="请输入验证码" maxlength="6">
            <Icon type="ios-keypad" slot="prepend"></Icon>
            <Button slot="append" @click="getCode" :disabled="codeDisabled">
              {{ codeText }}
            </Button>
          </Input>
        </FormItem>
        <FormItem>
          <Button type="primary" @click="login" long>登录</Button>
        </FormItem>
      </Form>
    </Card>
  </div>
</template>

<script>
export default {
  name: 'Login',
  data() {
    return {
      loginForm: {
        phone: '',
        code: ''
      },
      loginRules: {
        phone: [
          { required: true, message: '请输入手机号', trigger: 'blur' },
          { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
        ],
        code: [
          { required: true, message: '请输入验证码', trigger: 'blur' },
          { len: 6, message: '验证码为6位数字', trigger: 'blur' }
        ]
      },
      codeDisabled: false,
      codeText: '获取验证码',
      countdown: 60
    }
  },
  methods: {
    // 获取验证码
    getCode() {
      this.$refs.loginForm.validateField('phone', (error) => {
        if (!error) {
          // 发送验证码
          this.$axios.post('/sms/send', { phone: this.loginForm.phone })
            .then(res => {
              if (res.code === 200) {
                this.$Message.success('验证码发送成功');
                // 倒计时
                this.codeDisabled = true;
                const timer = setInterval(() => {
                  this.countdown--;
                  this.codeText = `${this.countdown}秒后重新获取`;
                  if (this.countdown === 0) {
                    clearInterval(timer);
                    this.codeDisabled = false;
                    this.codeText = '获取验证码';
                    this.countdown = 60;
                  }
                }, 1000);
              }
            });
        }
      });
    },
    // 登录
    login() {
      this.$refs.loginForm.validate((valid) => {
        if (valid) {
          this.$axios.post('/user/login', this.loginForm)
            .then(res => {
              if (res.code === 200) {
                localStorage.setItem('token', res.data);
                this.$Message.success('登录成功');
                this.$router.push('/');
              }
            });
        }
      });
    }
  }
}
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #f5f5f5;
}
.login-card {
  width: 500px;
  padding: 20px;
}
</style>