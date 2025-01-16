#!/bin/bash
# sudo chmod +x ./scripts/build_archive.sh

# 确保脚本抛出遇到的错误
set -e

# 定义需要排除的文件列表
EXCLUDE_FILES=(
  # "stats.html"
  # "stats.gz"
  # 在这里添加更多需要排除的文件
)

# 读取 package.json 中的 name 字段
PACKAGE_NAME=$(node -p "require('./package.json').name")

# 获取当前时间戳
TIMESTAMP=$(date +%Y%m%d_%H%M%S)

# 构建文件名
# ARCHIVE_NAME="${PACKAGE_NAME}_dist_${TIMESTAMP}.7z"
ARCHIVE_NAME="dist.7z"

echo "=========== 开始清理 ==========="
# 修改 EXTRA 目录的所有权
if [ -d "EXTRA" ]; then
  echo "修改 EXTRA 目录权限..."
  sudo chown -R rosygray:rosygray EXTRA
  echo "清理 EXTRA 目录中的旧文件..."
  rm -rf EXTRA/dist EXTRA/dist.7z
else
  echo "创建 EXTRA 目录..."
  mkdir -p EXTRA
  sudo chown -R rosygray:rosygray EXTRA
fi

echo "=========== 开始构建 ==========="
# 执行构建
ANALYZE=false pnpm build

echo "=========== 开始打包 ==========="
echo "打包文件名: ${ARCHIVE_NAME}"

# 检查 7z 命令是否存在
if ! command -v 7z &> /dev/null; then
    echo "错误: 7z 命令未找到，请先安装 p7zip-full"
    echo "Ubuntu/Debian: sudo apt-get install p7zip-full"
    echo "CentOS/RHEL: sudo yum install p7zip p7zip-plugins"
    echo "macOS: brew install p7zip"
    exit 1
fi

# 构建排除参数
EXCLUDE_PARAMS=""
for file in "${EXCLUDE_FILES[@]}"; do
  EXCLUDE_PARAMS+=" -xr!$file"
done

# 进入 dist 目录并压缩
cd dist
7z a "../EXTRA/${ARCHIVE_NAME}" ./* -mx=9 ${EXCLUDE_PARAMS}

echo "=========== 打包完成 ==========="
echo "文件已保存到: EXTRA/${ARCHIVE_NAME}"

# 显示打包文件信息
ls -lh "../EXTRA/${ARCHIVE_NAME}" 