# 企业管理系统

一个涵盖人员管理、财务管理、仓储管理为一体的综合性管理软件。

## 功能模块

### 1. 人员管理
- 员工信息管理（添加、编辑、删除）
- 员工列表展示
- 员工详细信息查看

### 2. 财务管理
- 财务记录管理（收入、支出）
- 财务数据统计（总收入、总支出、净利润）
- 财务记录分类管理

### 3. 仓储管理
- 产品信息管理（添加、编辑、删除）
- 库存数量监控
- 库存价值统计
- 产品位置管理

## 技术栈

- **前端框架**：React 18
- **构建工具**：Vite
- **UI 组件库**：Ant Design 5
- **路由管理**：React Router v6
- **状态管理**：React useState
- **HTTP 客户端**：Axios

## 项目结构

```
├── public/              # 静态资源
├── src/
│   ├── components/      # 组件目录
│   │   ├── PersonnelManagement/   # 人员管理模块
│   │   ├── FinancialManagement/   # 财务管理模块
│   │   └── WarehouseManagement/   # 仓储管理模块
│   ├── App.jsx          # 应用主组件
│   ├── main.jsx         # 应用入口
│   └── index.css        # 全局样式
├── index.html           # HTML 入口
├── package.json         # 项目配置
└── vite.config.js       # Vite 配置
```

## 快速开始

1. 安装依赖

```bash
npm install
```

2. 启动开发服务器

```bash
npm run dev
```

3. 构建生产版本

```bash
npm run build
```

4. 预览生产版本

```bash
npm run preview
```

## 系统特点

- **模块化设计**：清晰的功能模块划分，易于维护和扩展
- **响应式布局**：适配不同屏幕尺寸
- **直观的用户界面**：基于 Ant Design 的现代化 UI
- **数据可视化**：关键数据的统计和展示
- **完整的 CRUD 操作**：支持数据的增删改查

## 注意事项

- 本项目使用模拟数据，实际部署时需要连接真实数据库
- 生产环境需要配置合适的后端 API
- 建议使用现代浏览器访问系统
