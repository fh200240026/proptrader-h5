#!/bin/bash
# sudo chmod +x ./scripts/commit.sh

# 确保脚本抛出遇到的错误
set -e

# 检查是否提供了提交信息
if [ -z "$1" ]; then
  echo "错误: 请提供提交信息"
  echo "用法: pnpm commit \"你的提交信息\""
  echo "或者: ./scripts/commit.sh \"你的提交信息\""
  exit 1
fi

# 获取当前分支名
CURRENT_BRANCH=$(git symbolic-ref --short HEAD)

echo "=========== 开始提交 ==========="
echo "当前分支: ${CURRENT_BRANCH}"
echo "提交信息: $1"

# 添加所有更改
echo "添加更改..."
git add .

# 提交更改
echo "提交更改..."
git commit -m "$1"

# 推送到远程仓库
echo "推送到远程..."
git push rosygray ${CURRENT_BRANCH}

echo "=========== 提交完成 ==========="
echo "已成功推送到分支: ${CURRENT_BRANCH}" 