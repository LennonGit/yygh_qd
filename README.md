# yygh_qd - 尚医通预约挂号系统学习项目

## 项目简介 / Project Overview

本项目是一个完整的在线医疗预约挂号系统学习项目，名为"尚医通"（Shangyitong Medical Appointment System）。该项目包含前端用户网站、后台管理系统，以及多个前端技术学习示例。

This is a comprehensive online medical appointment booking system learning project called "Shangyitong". It includes a patient-facing website, an administrative backend system, and various frontend technology learning examples.

## 主要功能 / Main Features

### 🏥 尚医通预约挂号系统 (yygh-site)

**患者端功能：**
- 医院列表查询与搜索
- 医院详细信息查看
- 科室浏览与选择
- 医生排班查询
- 在线预约挂号
- 就诊人信息管理
- 订单管理（创建、查看、取消）
- 微信登录集成
- 用户个人中心

**技术栈：**
- Nuxt.js 2.0.0 (Vue.js SSR框架)
- Element UI 2.15.14
- Axios 0.21.1
- Vue-QRiously (二维码生成)
- JS-Cookie 3.0.5

### 🔧 后台管理系统 (vue-admin-template-master)

**管理员功能：**
- 医院信息管理
- 医院上线状态管理
- 科室管理
- 医生排班管理
- 用户信息管理
- 订单统计与分析
- 数据字典管理
- 权限控制与用户认证

**技术栈：**
- Vue.js 2.5.17
- Element UI 2.12.0
- Vue Router 3.0.1
- Vuex 3.0.1
- Axios 0.18.0
- ECharts 4.1.0

### 📚 学习示例模块

项目还包含多个前端技术学习示例：

- **demo/** - 基础HTML示例
- **es6/** - ES6语法学习示例
- **nodejs/** - Node.js基础示例
- **vue/** - Vue.js基础学习示例（包括数据绑定、事件处理、生命周期等）
- **npmDemo/** - NPM包管理学习
- **moudleDemo/** - 模块化开发示例
- **webpackDemo/** - Webpack构建工具学习

## 项目架构 / Project Architecture

```
yygh_qd/
├── yygh-site/                    # 患者端网站 (Nuxt.js)
│   ├── api/                      # API接口定义
│   ├── pages/                    # 页面组件
│   │   ├── hospital/            # 医院相关页面
│   │   ├── patient/             # 就诊人管理
│   │   ├── order/               # 订单管理
│   │   ├── user/                # 用户中心
│   │   └── weixin/              # 微信集成
│   ├── components/              # 可复用组件
│   ├── layouts/                 # 布局组件
│   ├── store/                   # Vuex状态管理
│   └── utils/                   # 工具函数
│
├── vue-admin-template-master/   # 后台管理系统
│   └── src/
│       ├── api/                 # API接口
│       ├── views/               # 视图组件
│       │   ├── hosp/           # 医院管理
│       │   ├── hospset/        # 医院设置
│       │   ├── dict/           # 数据字典
│       │   ├── user/           # 用户管理
│       │   └── statistics/     # 统计分析
│       ├── router/              # 路由配置
│       ├── store/               # 状态管理
│       └── utils/               # 工具函数
│
└── [学习示例目录]/              # 各类前端技术学习示例
```

## 快速开始 / Quick Start

### 前置要求 / Prerequisites

- Node.js >= 6.0.0
- npm >= 3.0.0

### 安装与运行患者端网站 / Patient Website Setup

```bash
# 进入项目目录
cd yygh-site

# 安装依赖
npm install

# 开发模式运行 (http://localhost:3000)
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm start
```

### 安装与运行后台管理系统 / Admin System Setup

```bash
# 进入项目目录
cd vue-admin-template-master

# 安装依赖
npm install
# 或使用淘宝镜像加速
npm install --registry=https://registry.npm.taobao.org

# 开发模式运行 (http://localhost:9528)
npm run dev

# 构建生产版本
npm run build
```

## API端点 / API Endpoints

### 患者端 API
- `/api/hosp/hospital/*` - 医院相关接口
- `/api/user/patient/*` - 就诊人管理接口
- `/api/order/orderInfo/*` - 订单管理接口
- `/api/user/userInfo/*` - 用户信息接口
- `/api/user/weixin/*` - 微信登录接口

### 管理端 API
- `/admin/hosp/hospital/*` - 医院管理接口
- `/admin/hosp/department/*` - 科室管理接口
- `/admin/hosp/schedule/*` - 排班管理接口
- `/admin/cmn/dict/*` - 数据字典接口
- `/admin/user/*` - 用户管理接口

## 主要功能模块说明 / Module Description

### 1. 医院管理 (Hospital Management)
- 医院信息的增删改查
- 医院上线/下线状态控制
- 医院详情展示
- 医院科室结构管理

### 2. 预约挂号 (Appointment Booking)
- 按科室和日期查看医生排班
- 在线预约挂号
- 预约订单管理
- 取消预约功能

### 3. 就诊人管理 (Patient Management)
- 添加就诊人信息
- 编辑就诊人信息
- 删除就诊人信息
- 就诊人列表展示

### 4. 订单系统 (Order System)
- 创建预约订单
- 查看订单详情
- 订单列表查询
- 订单状态跟踪
- 取消订单

### 5. 用户认证 (User Authentication)
- 微信扫码登录
- 用户信息管理
- 权限控制

### 6. 数据统计 (Statistics)
- 订单统计分析
- 数据可视化展示（使用ECharts）

## 开发规范 / Development Guidelines

### 代码风格
项目使用 ESLint 进行代码质量控制：

```bash
# 运行代码检查
npm run lint
```

### 浏览器支持 / Browser Support
- 现代浏览器
- Chrome, Firefox, Safari, Edge
- 不支持 IE8 及以下版本

## 项目特点 / Project Highlights

✅ **前后端分离架构** - 独立的前端和后台管理系统  
✅ **SSR支持** - 使用Nuxt.js实现服务端渲染，提升SEO和首屏加载速度  
✅ **响应式设计** - 基于Element UI的响应式界面  
✅ **权限控制** - 完整的用户认证和权限管理系统  
✅ **微信集成** - 支持微信扫码登录  
✅ **数据可视化** - 使用ECharts进行数据统计展示  
✅ **学习资源丰富** - 包含多个前端技术学习示例  

## 学习路径建议 / Learning Path

1. **基础知识** - 从 `demo/`, `es6/`, `vue/` 目录开始学习基础
2. **工具链** - 学习 `nodejs/`, `npmDemo/`, `webpackDemo/` 中的构建工具
3. **前端项目** - 学习 `yygh-site/` 患者端网站的实现
4. **后台系统** - 学习 `vue-admin-template-master/` 管理系统的实现

## 注意事项 / Notes

- 本项目为学习项目，包含多个独立的子项目和示例
- 实际部署需要配置后端API服务器
- 建议使用 npm 而非 cnpm 安装依赖，以避免潜在问题
- 开发时建议使用淘宝npm镜像加速依赖下载

## 技术栈总结 / Tech Stack Summary

**前端框架：** Vue.js, Nuxt.js  
**UI框架：** Element UI  
**状态管理：** Vuex  
**路由：** Vue Router  
**HTTP客户端：** Axios  
**构建工具：** Webpack  
**代码规范：** ESLint  
**图表库：** ECharts  
**其他：** JS-Cookie, Vue-QRiously

## 许可证 / License

本项目仅用于学习交流目的。

---

**项目维护者：** keanu (yygh-site), Pan (vue-admin-template)  
**最后更新：** 2025-11
