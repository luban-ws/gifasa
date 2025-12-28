# 📦 发布指南

本文档说明如何将 Gifasa 应用打包并发布到 GitHub Releases。

## 📋 前置要求

1. **GitHub Token**：需要创建一个 GitHub Personal Access Token
   - 访问：https://github.com/settings/tokens
   - 权限：至少需要 `repo` 权限（完整仓库访问权限）

2. **环境变量**：设置 `GH_TOKEN` 环境变量
   ```bash
   # macOS/Linux
   export GH_TOKEN=your_github_token_here
   
   # Windows (PowerShell)
   $env:GH_TOKEN="your_github_token_here"
   
   # 或添加到 ~/.zshrc 或 ~/.bashrc（永久设置）
   echo 'export GH_TOKEN=your_github_token_here' >> ~/.zshrc
   ```

## 🚀 发布流程

### 1. 准备发布

确保代码已提交并推送到 GitHub：

```bash
# 提交所有更改
git add .
git commit -m "chore: prepare for release v1.0.0"

# 推送到远程仓库
git push origin main
```

### 2. 创建 Git Tag

发布前需要创建一个版本标签：

```bash
# 创建标签
git tag -a v1.0.0 -m "Release version 1.0.0"

# 推送标签到远程
git push origin v1.0.0
```

### 3. 构建并发布

#### 方式一：发布当前平台

```bash
# 构建并发布到 GitHub（当前平台）
yarn package --publish onTag
```

#### 方式二：发布所有平台

```bash
# 构建并发布所有平台（Windows/macOS/Linux）
yarn package:all --publish onTag
```

#### 方式三：发布特定平台

```bash
# 仅发布 macOS
yarn package:mac --publish onTag

# 仅发布 Linux
yarn package:linux --publish onTag

# 仅发布 Windows
yarn package:win --publish onTag
```

## 📝 发布选项说明

### `--publish` 参数

electron-builder 支持以下发布选项：

- **`never`**（默认）：不发布，只生成本地安装包
  ```bash
  yarn package  # 等同于 --publish never
  ```

- **`onTag`**：仅在 Git tag 时发布
  ```bash
  yarn package --publish onTag
  ```
  这是推荐的方式，只有打 tag 时才会发布。

- **`always`**：总是发布（每次构建都发布）
  ```bash
  yarn package --publish always
  ```
  ⚠️ 不推荐，可能会产生大量发布版本。

- **`onTagOrDraft`**：在 Git tag 或 draft release 时发布
  ```bash
  yarn package --publish onTagOrDraft
  ```

## 🔧 配置文件

发布配置位于 `electron-builder.yml`：

```yaml
publish:
  provider: github
  owner: luban-ws
  repo: gifasa
  private: false
```

### 修改发布配置

如果需要修改发布目标，编辑 `electron-builder.yml`：

```yaml
publish:
  provider: github  # 或 'generic', 's3', 'spaces' 等
  owner: luban-ws   # GitHub 用户名或组织名
  repo: gifasa      # 仓库名
  private: false    # 是否为私有仓库
```

## 📦 打包脚本说明

### 本地打包（不发布）

```bash
# 打包当前平台，不发布
yarn package

# 打包所有平台，不发布
yarn package:all
```

这些命令会在 `release/` 目录生成安装包，但不会上传到 GitHub。

### 发布打包

```bash
# 打包并发布当前平台
yarn package --publish onTag

# 打包并发布所有平台
yarn package:all --publish onTag
```

这些命令会：
1. 构建应用（`electron-vite build`）
2. 打包应用（`electron-builder build`）
3. 上传到 GitHub Releases（如果设置了 `--publish`）

## 🎯 完整发布流程示例

### 示例：发布 v1.0.0

```bash
# 1. 确保代码已提交
git status

# 2. 更新版本号（可选，如果使用自动版本管理）
# 编辑 package.json 中的 version 字段

# 3. 提交更改
git add .
git commit -m "chore: bump version to 1.0.0"

# 4. 创建并推送标签
git tag -a v1.0.0 -m "Release version 1.0.0"
git push origin v1.0.0

# 5. 设置 GitHub Token（如果还没设置）
export GH_TOKEN=your_github_token_here

# 6. 构建并发布所有平台
yarn package:all --publish onTag
```

## 🔍 验证发布

发布成功后，访问 GitHub Releases 页面：

```
https://github.com/luban-ws/gifasa/releases
```

你应该能看到：
- 新创建的 Release（基于 Git tag）
- 所有平台的安装包（.dmg, .exe, .deb 等）
- Release 说明（如果有）

## ⚠️ 常见问题

### 1. 认证失败

**错误**：`Error: Unauthorized` 或 `Error: Bad credentials`

**解决**：
- 检查 `GH_TOKEN` 环境变量是否设置正确
- 确认 GitHub Token 有 `repo` 权限
- 重新生成 Token 并更新环境变量

### 2. 找不到 Tag

**错误**：`Error: No GitHub releases found`

**解决**：
- 确保已创建并推送 Git tag
- 检查 tag 名称格式是否正确（如 `v1.0.0`）
- 确认 tag 已推送到远程仓库：`git push origin --tags`

### 3. 发布到错误的仓库

**解决**：
- 检查 `electron-builder.yml` 中的 `owner` 和 `repo` 配置
- 确保与实际的 GitHub 仓库匹配

### 4. 只发布部分平台

如果只想发布特定平台，使用对应的脚本：

```bash
# 只发布 macOS
yarn package:mac --publish onTag

# 只发布 Windows
yarn package:win --publish onTag

# 只发布 Linux
yarn package:linux --publish onTag
```

## 📚 相关资源

- [electron-builder 文档](https://www.electron.build/)
- [GitHub Releases API](https://docs.github.com/en/rest/releases)
- [创建 GitHub Token](https://github.com/settings/tokens)

## 💡 提示

1. **版本号管理**：建议使用语义化版本（Semantic Versioning）
   - 主版本号.次版本号.修订号（如：1.0.0）
   - 重大更新：2.0.0
   - 新功能：1.1.0
   - 修复：1.0.1

2. **发布前测试**：发布前先用 `yarn package` 本地测试安装包

3. **Release Notes**：可以在 GitHub 上手动编辑 Release 说明，添加更新日志

4. **自动化**：可以考虑使用 GitHub Actions 自动化发布流程

