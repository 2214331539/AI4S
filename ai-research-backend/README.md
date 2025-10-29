# AI科研风向标 - 后端服务

## 项目简介
AI科研风向标后端服务，基于Spring Boot 3.1.5开发，提供领域分析和论文解读的RESTful API。

## 技术栈
- Java 17
- Spring Boot 3.1.5
- Maven
- Lombok

## 项目结构
```
ai-research-backend/
├── src/main/java/com/ai4science/research/
│   ├── AiResearchApplication.java      # 主应用程序
│   ├── config/                          # 配置类
│   │   └── CorsConfig.java             # CORS跨域配置
│   ├── controller/                      # 控制器层
│   │   └── ResearchController.java     # API控制器
│   ├── model/                           # 数据模型
│   │   ├── HeatTrendData.java          # 热度趋势数据
│   │   ├── GraphNode.java              # 图谱节点
│   │   ├── GraphEdge.java              # 图谱边
│   │   ├── EvolutionGraph.java         # 技术演进图谱
│   │   ├── TopicAnalysisResponse.java  # 领域分析响应
│   │   ├── PaperAnalysisRequest.java   # 论文分析请求
│   │   ├── PaperAnalysis.java          # 论文分析内容
│   │   └── PaperAnalysisResponse.java  # 论文分析响应
│   └── service/                         # 服务层
│       └── ResearchService.java        # 科研分析服务
└── src/main/resources/
    └── application.yml                  # 应用配置文件
```

## API接口

### 1. 领域分析接口
**端点**: `GET /api/research/topic/{topicName}`

**示例请求**:
```
GET http://localhost:8080/api/research/topic/Transformer
```

**响应示例**:
```json
{
  "topic": "Transformer",
  "heatTrend": [
    { "year": 2017, "publications": 5 },
    { "year": 2018, "publications": 89 },
    ...
  ],
  "evolutionGraph": {
    "nodes": [...],
    "edges": [...]
  }
}
```

### 2. 单篇论文解读接口
**端点**: `POST /api/research/paper`

**请求体**:
```json
{
  "paperIdentifier": "https://arxiv.org/abs/1706.03762"
}
```

**响应示例**:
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

## 快速启动

### 前置要求
- JDK 17 或更高版本
- Maven 3.6 或更高版本

### 运行步骤

1. **使用Maven运行**:
```bash
cd ai-research-backend
mvn spring-boot:run
```

2. **或者先编译再运行**:
```bash
mvn clean package
java -jar target/ai-research-backend-1.0.0.jar
```

3. **访问服务**:
服务启动后，访问 http://localhost:8080

### 测试API
使用curl或Postman测试接口：

```bash
# 测试领域分析
curl http://localhost:8080/api/research/topic/Transformer

# 测试论文解读
curl -X POST http://localhost:8080/api/research/paper \
  -H "Content-Type: application/json" \
  -d '{"paperIdentifier": "https://arxiv.org/abs/1706.03762"}'
```

## 开发说明
- 当前使用Mock数据，后续可替换为真实的数据库或AI服务
- CORS已配置，支持前端开发服务器（localhost:5173, localhost:3000）
- 日志级别已配置为DEBUG，便于开发调试

## 配置说明
主要配置在 `src/main/resources/application.yml` 中：
- 服务端口: 8080
- CORS允许的源: localhost:5173, localhost:3000
- 日志级别: DEBUG

## 注意事项
- 确保8080端口未被占用
- 首次运行会下载Maven依赖，请确保网络连接正常
