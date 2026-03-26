// src/utils/request.js
import axios from 'axios'
import { Message } from 'iview' // 适配你代码中的$Message，若用element-ui则替换为ElMessage
import { BASE_URL } from "@/global";
// 创建axios实例
const service = axios.create({
  // 全局配置后端基础baseURL
  baseURL: BASE_URL,
  timeout: 5000, // 请求超时时间
  withCredentials: true // 可选，跨域是否携带cookie
})

// 请求拦截器：统一添加token等请求头
service.interceptors.request.use(
  config => {
    // 从localStorage获取token，和你原代码的token逻辑一致
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.token = token // 统一设置token请求头
    }
    return config
  },
  error => {
    console.error('请求拦截器错误：', error)
    return Promise.reject(error)
  }
)

// 响应拦截器：统一处理返回结果、错误提示
service.interceptors.response.use(
  response => {
    return response.data;
  },
  error => {
    console.error('响应错误：', error);
    Message.error('网络异常，请稍后再试');
    return Promise.reject(error);
  }
)

export default service