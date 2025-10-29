# 快速启动指南

## 🚀 一键启动（推荐）

### Windows用户
在项目根目录下，按顺序执行：

#### 1. 启动后端
```powershell
cd ai-research-backend
mvn spring-boot:run
```
等待看到 "AI科研风向标后端服务已启动!" 提示

#### 2. 启动前端（新开一个终端）
```powershell
cd ai-research-frontend
npm install
npm run dev
```

#### 3. 访问应用
打开浏览器访问：http://localhost:5173

---

## 📋 详细步骤

### 步骤1：检查环境

确保已安装：
- ✅ JDK 17 或更高版本
  ```powershell
  java -version
  ```
- ✅ Maven 3.6+
  ```powershell
  mvn -version
  ```
- ✅ Node.js 16+
  ```powershell
  node -version
  ```

### 步骤2：启动后端服务

```powershell
# 进入后端目录
cd d:\AI4Science\CodeBase\ai-research-backend

# 启动服务
mvn spring-boot:run
```

**成功标志**：看到控制台输出
```
========================================
AI科研风向标后端服务已启动!
访问地址: http://localhost:8080
========================================
```

### 步骤3：启动前端应用

打开**新的终端**窗口：

```powershell
# 进入前端目录
cd d:\AI4Science\CodeBase\ai-research-frontend

# 首次运行需要安装依赖
npm install

# 启动开发服务器
npm run dev
```

**成功标志**：看到输出
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### 步骤4：访问应用

打开浏览器，访问：**http://localhost:5173**



---

## 📦 生产环境部署

### 构建前端
```powershell
cd ai-research-frontend
npm run build
```
构建产物在 `dist` 目录

### 打包后端
```powershell
cd ai-research-backend
mvn clean package
java -jar target/ai-research-backend-1.0.0.jar
```

---

