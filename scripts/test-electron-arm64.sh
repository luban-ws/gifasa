#!/bin/bash
# 测试 Electron 版本是否支持 ARM64
# 用法: ./scripts/test-electron-arm64.sh <version>
# 示例: ./scripts/test-electron-arm64.sh 11.5.0

set -e

VERSION=$1

if [ -z "$VERSION" ]; then
    echo "错误: 请提供 Electron 版本号"
    echo "用法: $0 <version>"
    echo "示例: $0 11.5.0"
    exit 1
fi

echo "=========================================="
echo "测试 Electron $VERSION 的 ARM64 支持"
echo "=========================================="

# 检查是否在项目根目录
if [ ! -f "package.json" ]; then
    echo "错误: 请在项目根目录运行此脚本"
    exit 1
fi

# 备份 package.json
cp package.json package.json.backup

# 更新 package.json 中的 electron 版本
if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    sed -i '' "s/\"electron\": \"[^\"]*\"/\"electron\": \"^$VERSION\"/" package.json
else
    # Linux
    sed -i "s/\"electron\": \"[^\"]*\"/\"electron\": \"^$VERSION\"/" package.json
fi

echo "✅ 已更新 package.json 中的 Electron 版本为 $VERSION"

# 清理旧的安装
echo "🧹 清理旧的依赖..."
rm -rf node_modules/electron* 2>/dev/null || true

# 尝试安装 ARM64 版本
echo "📦 尝试安装 Electron $VERSION (ARM64)..."
ELECTRON_ARCH=arm64 yarn install 2>&1 | tee /tmp/electron-install.log

if [ ${PIPESTATUS[0]} -eq 0 ]; then
    echo "✅ 安装成功"

    # 检查 Electron 二进制文件是否存在
    # 查找实际的 Electron 二进制文件路径
    ACTUAL_BIN=$(find node_modules -name "Electron" -path "*/electron/dist/Electron.app/Contents/MacOS/Electron" 2>/dev/null | head -1)

    if [ -z "$ACTUAL_BIN" ]; then
        echo "❌ 未找到 Electron 二进制文件"
        mv package.json.backup package.json
        exit 1
    fi

    echo "📁 找到 Electron 二进制文件: $ACTUAL_BIN"

    # 检查架构
    echo "🔍 检查架构..."
    ARCH_INFO=$(file "$ACTUAL_BIN" 2>/dev/null || echo "unknown")
    echo "架构信息: $ARCH_INFO"

    if echo "$ARCH_INFO" | grep -q "arm64"; then
        echo ""
        echo "=========================================="
        echo "✅ 成功! Electron $VERSION 支持 ARM64!"
        echo "=========================================="
        echo ""
        echo "架构: arm64"
        echo "二进制文件: $ACTUAL_BIN"
        echo ""
        echo "下一步:"
        echo "1. 测试应用启动: yarn dev"
        echo "2. 测试核心功能（视频转 GIF）"
        echo "3. 如果一切正常，可以提交更改"

        # 恢复 package.json（保留更新）
        rm package.json.backup
        exit 0
    elif echo "$ARCH_INFO" | grep -q "x86_64"; then
        echo ""
        echo "=========================================="
        echo "❌ Electron $VERSION 不支持 ARM64"
        echo "=========================================="
        echo ""
        echo "架构: x86_64 (Intel)"
        echo "需要继续升级到更高版本"

        # 恢复 package.json
        mv package.json.backup package.json
        exit 1
    else
        echo ""
        echo "=========================================="
        echo "⚠️  无法确定架构"
        echo "=========================================="
        echo ""
        echo "架构信息: $ARCH_INFO"
        echo "请手动检查"

        # 恢复 package.json
        mv package.json.backup package.json
        exit 2
    fi
else
    echo ""
    echo "=========================================="
    echo "❌ 安装失败"
    echo "=========================================="
    echo ""
    echo "请查看日志: /tmp/electron-install.log"

    # 恢复 package.json
    mv package.json.backup package.json
    exit 1
fi

