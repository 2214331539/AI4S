## 技术架构

### 后端
- **语言**: Java 17
- **框架**: Spring Boot 3.1.5
- **构建工具**: Maven
- **端口**: 8080

### 前端
- **框架**: React 18 + Vite 5
- **UI库**: Ant Design 5
- **可视化**: ECharts + React Flow
- **端口**: 5173

## 项目结构
```
AI4Science/CodeBase/
├── ai-research-backend/          # 后端服务
│   ├── src/main/java/
│   │   └── com/ai4science/research/
│   │       ├── AiResearchApplication.java
│   │       ├── config/          # 配置类
│   │       ├── controller/      # API控制器
│   │       ├── model/           # 数据模型
│   │       └── service/         # 业务逻辑
│   ├── pom.xml
│   └── README.md
│
└── ai-research-frontend/         # 前端应用
    ├── src/
    │   ├── components/          # React组件
    │   ├── services/            # API服务
    │   ├── App.jsx              # 主应用
    │   └── main.jsx             # 入口文件
    ├── package.json
    └── README.md
```

## API接口

### 1. 领域分析
**请求**
```
GET /api/research/topic/{topicName}
```

**响应示例**
```json
{
  "topic": "Transformer",
  "heatTrend": [
    { "year": 2017, "publications": 5 },
    { "year": 2018, "publications": 89 }
  ],
  "evolutionGraph": {
    "nodes": [...],
    "edges": [...]
  }
}
```

### 2. 论文解读
**请求**
```
POST /api/research/paper
Content-Type: application/json

{
  "paperIdentifier": "https://arxiv.org/abs/1706.03762"
}
```

**响应示例**
```json
{
  "paperTitle": "Attention Is All You Need",
  "analysis": {
    "problemStatement": "...",
    "methodology": "...",
    "resultsAndConclusion": "..."
  }
}
```



## 功能特性

### ✨ 领域全景分析
- 🔥 **领域热度分布图**：基于ECharts TreeMap的树状热力图，通过不同大小的彩色方块展示领域细分方向的热度分布
  - 方块大小直观反映各研究方向的论文数量
  - 多彩配色区分不同研究分类（应用领域、模型架构、研究方向等）
  - 交互式悬停查看详细信息和热度等级
- 🕸️ **技术演进图谱**：基于React Flow的网络关系图，展示技术发展脉络和引用关系
- 🔍 智能搜索和实时分析

### 📄 单篇论文速读
- 🎯 **核心问题提取**：快速定位论文要解决的问题
- 🔬 **方法论分析**：总结论文的技术创新点
- 📈 **结果与结论**：提炼实验结果和研究价值
- 🎨 结构化卡片展示



## 开发说明

### 当前状态
- ✅ 完整的前后端框架
- ✅ RESTful API设计
- ✅ Mock数据支持
- ✅ 现代化UI界面
- ✅ 可视化图表集成

### 后续扩展
- 🔲 接入真实的学术数据库
- 🔲 集成AI大模型进行论文分析
- 🔲 添加用户系统和个性化推荐
- 🔲 支持更多类型的可视化
- 🔲 导出分析报告功能

## 测试

### 测试后端API
```bash
# 测试领域分析
curl http://localhost:8080/api/research/topic/Transformer

# 测试论文解读
curl -X POST http://localhost:8080/api/research/paper \
  -H "Content-Type: application/json" \
  -d '{"paperIdentifier": "https://arxiv.org/abs/1706.03762"}'
```

