# RFC-0002: 迁移到 Electron + Vite

## 状态
**状态**: 规划中  
**创建日期**: 2024-12-27  
**作者**: AI Assistant

## 摘要

将项目从 Electron + Webpack + React 迁移到 Electron + Vite + React，以简化构建配置，提升开发体验和构建速度。

## 背景

当前项目使用：
- Electron 13.6.9
- Webpack 4
- React 16.8.6
- Redux
- React Router 4
- Babel
- Flow

问题：
- Webpack 配置复杂，维护困难
- 构建速度慢
- 开发体验不够流畅
- 大量 webpack 相关配置和 polyfill

## 目标

迁移到 Electron + Vite：
- 更快的开发服务器启动
- 更快的 HMR（热模块替换）
- 更简单的配置
- 更好的开发体验
- 保持现有功能不变

## 项目结构对比

### 当前结构（Webpack）
```
app/
  ├── main.dev.js          # 主进程（开发）
  ├── main.prod.js         # 主进程（生产，webpack 构建）
  ├── preload.js           # 预加载脚本
  ├── app.html             # HTML 入口
  ├── index.js             # React 入口
  ├── Root.js              # React 根组件
  ├── Routes.js            # 路由配置
  ├── store/               # Redux store
  ├── containers/          # 页面组件
  └── ...
configs/
  ├── webpack.config.base.js
  ├── webpack.config.main.prod.babel.js
  ├── webpack.config.renderer.dev.babel.js
  └── ...
```

### 目标结构（Vite）
```
src/
  ├── main/                # 主进程
  │   ├── index.js        # 主进程入口
  │   └── ...
  ├── preload/            # 预加载脚本
  │   ├── index.js        # 预加载脚本入口
  │   └── ...
  └── renderer/           # 渲染进程（React）
      ├── index.html      # HTML 入口
      ├── main.jsx        # React 入口
      ├── Root.jsx        # React 根组件
      ├── Routes.jsx      # 路由配置
      ├── store/          # Redux store
      ├── containers/     # 页面组件
      └── ...
electron.vite.config.js   # Vite 配置
```

## 迁移步骤

### 阶段 1: 安装依赖和配置

1. **安装 electron-vite**
   ```bash
   yarn add -D electron-vite
   ```

2. **创建 electron.vite.config.js**
   ```javascript
   import { defineConfig, externalizeDepsPlugin } from 'electron-vite'
   import react from '@vitejs/plugin-react'
   import { resolve } from 'path'

   export default defineConfig({
     main: {
       plugins: [externalizeDepsPlugin()],
       resolve: {
        alias: {
          '@': resolve(__dirname, 'src/main')
        }
      }
    },
    preload: {
      plugins: [externalizeDepsPlugin()],
      resolve: {
        alias: {
          '@': resolve(__dirname, 'src/preload')
        }
      }
    },
    renderer: {
      plugins: [react()],
      resolve: {
        alias: {
          '@': resolve(__dirname, 'src/renderer')
        }
      },
      css: {
        preprocessorOptions: {
          scss: {
            // SCSS 配置
          }
        }
      }
    }
  })
   ```

3. **更新 package.json scripts**
   ```json
   {
     "scripts": {
       "dev": "electron-vite dev",
       "build": "electron-vite build",
       "preview": "electron-vite preview",
       "package": "electron-vite build && electron-builder",
       "package-all": "electron-vite build && electron-builder -mwl"
     }
   }
   ```

### 阶段 2: 迁移主进程代码

1. **创建 src/main/index.js**
   - 从 `app/main.dev.js` 迁移
   - 移除 Babel 相关代码（Vite 处理）
   - 保持功能不变

2. **迁移菜单**
   - 从 `app/menu.js` 迁移到 `src/main/menu.js`

### 阶段 3: 迁移预加载脚本

1. **创建 src/preload/index.js**
   - 从 `app/preload.js` 迁移
   - 保持环境变量注入逻辑

### 阶段 4: 迁移渲染进程（React）

1. **创建 src/renderer/index.html**
   - 从 `app/app.html` 迁移
   - 添加 `<script type="module" src="./main.jsx"></script>`

2. **创建 src/renderer/main.jsx**
   - 从 `app/index.js` 迁移
   - 移除 react-hot-loader（Vite 内置 HMR）
   - 使用 Vite 的 HMR API

3. **迁移 React 组件**
   - `app/Root.js` → `src/renderer/Root.jsx`
   - `app/Routes.js` → `src/renderer/Routes.jsx`
   - `app/containers/` → `src/renderer/containers/`
   - `app/store/` → `src/renderer/store/`

4. **迁移样式**
   - `app/globalStyles.scss` → `src/renderer/styles/global.scss`
   - 更新导入路径

### 阶段 5: 更新依赖

1. **移除 Webpack 相关依赖**
   ```bash
   yarn remove webpack webpack-cli webpack-dev-server webpack-merge
   yarn remove babel-loader css-loader style-loader sass-loader
   yarn remove @babel/core @babel/preset-env @babel/preset-react
   # ... 其他 webpack 相关包
   ```

2. **添加 Vite 相关依赖**
   ```bash
   yarn add -D electron-vite @vitejs/plugin-react vite
   yarn add -D sass  # 如果使用 SCSS
   ```

3. **更新 React 相关依赖（可选）**
   - 考虑升级到 React 18（Vite 支持更好）

### 阶段 6: 更新配置

1. **更新 electron-builder 配置**
   - 更新 `package.json` 中的 `build.files`
   - 指向新的构建输出目录

2. **移除 Webpack 配置**
   - 删除 `configs/` 目录
   - 删除 `babel.config.js`（如果不再需要）

3. **更新 Flow 配置（如果保留）**
   - 更新 `.flowconfig` 中的路径

### 阶段 7: 测试和修复

1. **测试开发模式**
   ```bash
   yarn dev
   ```

2. **测试构建**
   ```bash
   yarn build
   yarn preview
   ```

3. **修复问题**
   - 路径问题
   - 导入问题
   - 环境变量问题

## 关键变更点

### 1. 入口文件

**Webpack**:
- 主进程: `app/main.dev.js` → webpack 构建 → `app/main.prod.js`
- 渲染进程: `app/index.js` → webpack 构建 → `app/dist/renderer.prod.js`

**Vite**:
- 主进程: `src/main/index.js` → Vite 构建 → `dist/main/index.js`
- 渲染进程: `src/renderer/main.jsx` → Vite 构建 → `dist/renderer/`

### 2. 环境变量

**Webpack**: 通过 `webpack.EnvironmentPlugin` 注入

**Vite**: 通过 `import.meta.env` 访问
- `process.env.NODE_ENV` → `import.meta.env.MODE`
- `process.env.VITE_*` → `import.meta.env.VITE_*`

### 3. HMR

**Webpack**: react-hot-loader

**Vite**: 内置 HMR，无需额外配置

### 4. 静态资源

**Webpack**: 通过 loader 处理

**Vite**: 直接导入，自动处理
```javascript
import logo from './logo.png'  // 自动处理
```

### 5. CSS/SCSS

**Webpack**: 通过 loader 处理

**Vite**: 内置支持，直接导入
```javascript
import './styles.scss'  // 自动处理
```

## 注意事项

1. **Node.js API 在渲染进程**
   - 当前使用 `nodeIntegration: true`（不安全）
   - 考虑迁移到 `contextIsolation: true` + preload
   - 使用 IPC 通信

2. **Flow 类型检查**
   - Vite 不直接支持 Flow
   - 选项：
     - 移除 Flow，迁移到 TypeScript
     - 保留 Flow，但只在开发时运行 `flow` 命令

3. **Redux DevTools**
   - Vite 环境下需要确保 Redux DevTools 正常工作

4. **路径别名**
   - 使用 Vite 的 `resolve.alias` 配置
   - 更新所有导入路径

## 迁移检查清单

- [ ] 安装 electron-vite 和相关依赖
- [ ] 创建 electron.vite.config.js
- [ ] 创建新的目录结构（src/main, src/preload, src/renderer）
- [ ] 迁移主进程代码
- [ ] 迁移预加载脚本
- [ ] 迁移渲染进程代码
- [ ] 更新所有导入路径
- [ ] 更新环境变量使用方式
- [ ] 移除 Webpack 配置和依赖
- [ ] 更新 package.json scripts
- [ ] 更新 electron-builder 配置
- [ ] 测试开发模式
- [ ] 测试生产构建
- [ ] 测试打包
- [ ] 更新文档

## 参考资源

- [electron-vite 官方文档](https://cn.electron-vite.org/)
- [Vite 官方文档](https://vitejs.dev/)
- [electron-vite 示例项目](https://github.com/alex8088/electron-vite)

## 风险评估

**低风险**:
- 功能迁移（代码逻辑不变）
- 依赖更新（大部分兼容）

**中风险**:
- 路径和导入问题（需要仔细检查）
- 环境变量处理（需要适配）

**高风险**:
- Flow 类型检查（可能需要移除或迁移到 TypeScript）
- 某些 Webpack 特定的功能（需要找到 Vite 替代方案）

## 时间估算

- 阶段 1-2: 1-2 小时（安装和配置）
- 阶段 3-4: 2-3 小时（代码迁移）
- 阶段 5-6: 1-2 小时（依赖和配置更新）
- 阶段 7: 2-4 小时（测试和修复）

**总计**: 6-11 小时

## 结论

迁移到 Electron + Vite 将显著简化项目配置，提升开发体验。建议分阶段进行，确保每个阶段都经过充分测试。

