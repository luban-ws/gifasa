# 🎬 Gifasa

一个简单易用的跨平台桌面应用程序，用于将视频转换为高质量的 GIF 动图。

Gifasa 支持操作系统和 HTML5 支持的所有视频格式（mp4、mov、HEVC、ogg、ogv、webm 等）。

## ✨ 功能特性

- 🎥 **多格式支持**：支持 mp4、mov、HEVC、ogg、ogv、webm 等多种视频格式
- 🎨 **高质量输出**：生成高质量的 GIF 动图
- 🖱️ **拖拽操作**：简单拖拽视频文件即可开始转换
- 🖥️ **跨平台**：支持 Windows、macOS 和 Linux
- ⚡ **快速转换**：基于现代技术栈，转换速度快

## 📥 下载安装

### 最新版本

[下载最新版本](https://github.com/luban-ws/gifasa/releases/latest)

### 系统要求

- **Windows**: Windows 10 或更高版本
- **macOS**: macOS 10.13 或更高版本
- **Linux**: 主流 Linux 发行版

## 🛠️ 开发指南

### 环境要求

- **Node.js**: >= 18.0.0
- **Yarn**: >= 1.22.0
- **npm**: >= 9.0.0

推荐使用 Volta 进行 Node.js 版本管理：

```bash
# 使用 Volta 自动切换 Node.js 版本
volta install node@20.19.0
```

### 安装依赖

```bash
# 使用 Yarn 安装依赖
yarn install
```

### 开发模式

```bash
# 启动开发服务器
yarn dev
```

### 构建应用

```bash
# 构建应用（当前平台）
yarn build

# 打包应用（当前平台）
yarn package

# 打包所有平台
yarn package-all

# 仅打包 Linux
yarn package-linux

# 仅打包 Windows
yarn package-win
```

### 代码检查

```bash
# 类型检查
yarn type-check

# 代码格式化检查
yarn lint

# 自动修复代码格式
yarn lint-fix

# 样式检查
yarn lint-styles

# 自动修复样式
yarn lint-styles-fix
```

### 运行测试

```bash
# 运行所有测试
yarn test

# 监听模式运行测试
yarn test-watch

# 运行完整测试套件（包括代码检查和构建）
yarn test-all
```

## 🏗️ 技术栈

本项目使用以下技术构建：

- **[Electron](https://www.electronjs.org/)** - 跨平台桌面应用框架
- **[React](https://react.dev/)** - 用户界面库
- **[TypeScript](https://www.typescriptlang.org/)** - 类型安全的 JavaScript
- **[Vite](https://vitejs.dev/)** - 下一代前端构建工具
- **[electron-vite](https://github.com/alex8088/electron-vite)** - Electron + Vite 开发工具
- **[Sass](https://sass-lang.com/)** - CSS 预处理器
- **[gifshot](https://github.com/yahoo/gifshot)** - GIF 生成库
- **[Redux](https://redux.js.org/)** - 状态管理
- **[React Router](https://reactrouter.com/)** - 路由管理

## 📁 项目结构

```
gifasa/
├── src/                    # 源代码目录
│   ├── main/              # Electron 主进程代码
│   ├── preload/           # 预加载脚本
│   └── renderer/          # React 渲染进程代码
│       ├── containers/    # 页面容器组件
│       ├── actions/       # Redux actions
│       ├── reducers/      # Redux reducers
│       ├── store/         # Redux store 配置
│       └── styles/        # 全局样式
├── test/                  # 测试文件
├── resources/             # 应用资源文件（图标等）
├── out/                   # 构建输出目录
├── electron.vite.config.js # Electron Vite 配置
├── tsconfig.json          # TypeScript 配置
└── package.json          # 项目配置
```

## 🚀 使用说明

1. **启动应用**：下载并安装应用后，双击启动
2. **拖拽视频**：将视频文件拖拽到应用窗口
3. **等待转换**：应用会自动开始转换，显示进度条
4. **保存 GIF**：转换完成后，GIF 文件会自动保存

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📝 许可证

本项目采用 [MIT](LICENSE) 许可证。

## 👤 作者

**Albert Li**

- GitHub: [@systembugtj](https://github.com/systembugtj)
- Email: albert_lee@hotmail.com

## 📮 反馈

如有问题或建议，请提交 [Issue](https://github.com/luban-ws/gifasa/issues)。

---

⭐ 如果这个项目对你有帮助，请给个 Star！
