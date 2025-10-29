import axios from 'axios';

// 创建axios实例
const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// 请求拦截器
api.interceptors.request.use(
  config => {
    return config;
  },
  error => {
    return Promise.reject(error);
  }
);

// 响应拦截器
api.interceptors.response.use(
  response => {
    return response.data;
  },
  error => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

/**
 * 获取领域分析数据
 * @param {string} topicName - 技术领域名称
 */
export const getTopicAnalysis = (topicName) => {
  return api.get(`/research/topic/${topicName}`);
};

/**
 * 获取论文分析数据
 * @param {string} paperIdentifier - 论文标识符（URL或arXiv ID）
 */
export const analyzePaper = (paperIdentifier) => {
  return api.post('/research/paper', { paperIdentifier });
};

export default api;
