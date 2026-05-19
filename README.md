# 考试倒计时小工具

一个简洁美观的考试倒计时应用，支持暗黑模式、翻牌动画效果和进度显示。

## 功能特性

- 🎯 **精准倒计时**：支持天、时、分、秒实时倒计时
- 🎨 **暗黑模式**：一键切换明暗主题
- 🎭 **翻牌动画**：数字变化时的翻牌过渡效果
- 📊 **进度条**：直观显示备考进度
- 💾 **本地存储**：自动保存设置，刷新页面后恢复
- 🔔 **通知提醒**：考试开始时浏览器通知提醒
- 📱 **响应式设计**：适配各种屏幕尺寸

## 技术栈

- HTML5
- CSS3 (动画、渐变、响应式)
- JavaScript (ES6+)

## 快速开始

### 本地运行

```bash
# 克隆仓库
git clone <repository-url>

# 进入项目目录
cd exam-countdown

# 使用浏览器打开 index.html
start index.html  # Windows
open index.html   # macOS
xdg-open index.html # Linux
```

### 使用方法

1. 在输入框中输入考试名称（默认为"高考"）
2. 选择考试日期和时间
3. 点击"设置倒计时"按钮开始倒计时
4. 点击右上角开关切换明暗主题

## 分支说明

### 分支A (feature/style-background)
- 页面样式背景美化
- 渐变背景和动态网格效果
- 浮动卡片动画
- 暗黑模式支持
- 翻牌数字动画

### 分支B (feature/countdown-logic)
- 倒计时计时逻辑
- 动态数字过渡动画
- 进度条显示
- 本地存储功能
- 浏览器通知提醒

## 项目结构

```
exam-countdown/
├── index.html      # 主页面
├── style.css       # 样式文件
├── script.js       # 逻辑脚本
└── README.md       # 项目说明
```

## 浏览器兼容性

支持所有现代浏览器：
- Chrome (推荐)
- Firefox
- Safari
- Edge

## 许可证

MIT License