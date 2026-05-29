# 天选城市 · 灵魂匹配测试

> 通过五行、星座、塔罗等多维度灵魂测试，找到与你灵魂共振的天选城市。

[![Status](https://img.shields.io/badge/status-production-success)]() [![Type](https://img.shields.io/badge/type-static--site-blue)]() [![License](https://img.shields.io/badge/license-MIT-green)]()

🌐 **线上地址**：https://gflai.asia

---

## ✨ 项目简介

**天选城市** 是一个邀请码制的趣味灵魂测试 H5 网站。用户通过 12 位邀请码进入答题流程，回答 17 道关于五行、星座、塔罗、生活方式、职业态度等维度的题目后，系统会基于答案确定性地为其匹配一座"天选城市"，并生成一份包含命运总览、能量画像、塔罗解读、五行分析等内容的灵魂报告。

### 核心特性

- 🔐 **邀请码制访问**：100 个一次性邀请码，前端 SHA-256 哈希存储
- 🎯 **确定性结果**：相同答案 = 相同结果（基于答案的伪随机种子算法）
- 🎨 **沉浸式 UI**：星空粒子背景 + 流星动画 + 紫粉渐变主题
- 📱 **全端适配**：iPhone SE / 折叠屏 / 平板 / 桌面端
- 🔗 **URL 自动填充**：分享链接 `?code=XXX` 自动填邀请码
- 📤 **结果分享**：一键生成分享卡片图 + 复制结果链接
- ⚡ **零依赖**：纯静态文件，0 运行时依赖，全球 CDN 加速

---

## 🚀 快速开始

### 本地预览（30 秒）

#### 方式一：直接双击

直接用浏览器打开 `dist/index.html` 即可。

> ⚠️ 注意：因为使用了 Web Crypto API（SHA-256），直接 `file://` 打开**邀请码功能可能不可用**。建议用方式二。

#### 方式二：本地起服务（推荐）

```bash
# 进入 dist 目录
cd dist

# Python 3
python -m http.server 8000

# 或 Node.js
npx serve .
```

然后浏览器访问 http://localhost:8000

---

## 📦 项目结构

```
tianxuan-city-v1.0.0/
├── README.md              ← 你正在看的文档
├── CHANGELOG.md           ← 版本更新日志
├── LICENSE                ← MIT 开源协议
├── package.json           ← 项目元信息
├── deploy.config.json     ← 部署平台配置说明
│
├── src/                   ← 源代码（按类型分类，便于阅读）
│   ├── pages/             ← HTML 页面
│   ├── styles/            ← CSS 样式
│   ├── scripts/           ← JS 脚本
│   └── assets/            ← 静态资源
│
├── dist/                  ← 部署产物（扁平结构，可直接部署）
│   ├── index.html         ← 首页（邀请码入口）
│   ├── quiz.html          ← 答题页
│   ├── result.html        ← 结果页
│   ├── script.js          ← 首页逻辑
│   ├── quiz.js            ← 答题逻辑
│   ├── result.js          ← 结果生成（含完整城市数据库）
│   ├── styles.css         ← 首页样式
│   ├── quiz.css           ← 答题页样式
│   ├── result.css         ← 结果页样式
│   └── favicon.svg        ← 网站图标
│
├── docs/                  ← 文档目录
│   ├── 项目说明操作文档.md  ← 完整功能说明
│   ├── 架构复盘.md          ← 架构 & 模块复盘
│   ├── 部署指南.md          ← 多平台部署详细步骤
│   └── 二次开发指南.md      ← 如何修改邀请码/城市/题目
│
└── private/               ← 私密资料（⚠️ 不要分享 / 不要上传到代码仓库）
    └── 邀请码列表.txt      ← 100 个邀请码明文列表（使用时一次性发出）
```

---

## 🔑 邀请码使用

每个邀请码 12 位（大写字母 + 数字组合），**一次性使用**。

### 安全机制

- 前端代码中**只存储 SHA-256 哈希**，不存明文
- 用户输入邀请码后，前端计算哈希并比对
- 已使用的邀请码记录在 `localStorage`，再次输入直接跳转历史结果
- 连续输错 3 次锁定 2 分钟

### 内部资料

100 个邀请码明文列表见 `private/邀请码列表.txt`，**仅作为运营时分发使用，不要提交到代码仓库**。

---

## 🚢 部署

### 一键部署到 EdgeOne Pages（推荐）

1. 注册腾讯云 EdgeOne Pages：https://edgeone.cloud.tencent.com/pages
2. 创建新项目 → "纯静态项目"
3. 上传 `dist/` 目录所有文件
4. 绑定自定义域名

> 优势：免费、零运维、自动 HTTPS、全球 CDN、不用备案

### 其他平台

详见 [`docs/部署指南.md`](docs/部署指南.md)，覆盖：

- ✅ EdgeOne Pages（腾讯云）
- ✅ Vercel
- ✅ Cloudflare Pages
- ✅ Netlify
- ✅ 自建 Nginx（含宝塔面板）

---

## 🛠 二次开发

| 想做的事 | 改哪里 |
|---------|--------|
| 新增邀请码 | `dist/script.js` 第 24-125 行的 `validCodeHashes` |
| 修改淘宝/闲鱼链接 | `dist/index.html` 第 84 行 + `dist/script.js` 末尾 |
| 修改题目 | `dist/quiz.js` 第 15-288 行的 `quizData` |
| 新增城市 | `dist/result.js` 第 20-1903 行的 `cityDatabase` |
| 修改 UI 配色 | `dist/styles.css` / `quiz.css` / `result.css` |

详细操作步骤见 [`docs/二次开发指南.md`](docs/二次开发指南.md)。

---

## 📊 技术栈

| 类别 | 用了什么 |
|------|---------|
| HTML | HTML5 语义化标签 |
| CSS | 原生 CSS3（变量、渐变、动画、媒体查询） |
| JavaScript | 原生 ES6+，零框架 |
| 加密 | Web Crypto API（SHA-256） |
| 数据存储 | localStorage / sessionStorage |
| 截图 | html2canvas（CDN 引入，仅结果页用） |
| 部署 | EdgeOne Pages 静态托管 |

**总体积**：约 320 KB（未压缩），其中 `result.js` 占 156 KB（包含完整城市数据库）。

---

## 📝 更新日志

详见 [`CHANGELOG.md`](CHANGELOG.md)。

最新版本：**v1.0.0**（2026-05-20）

---

## ⚖️ 协议

[MIT License](LICENSE) © 2026

---

## 💬 联系 & 致谢

- 项目主页：https://gflai.asia
- 文档：见 `docs/` 目录
- 内部说明：见 `docs/项目说明操作文档.md`

> ✦ 星辰指引你的归属之地 ✦
