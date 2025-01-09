#!/bin/bash
# sudo chmod +x ./scripts/commit_no_verify.sh
# 获取提交信息，如果没有提供则使用默认信息
commit_message=${1:-"quick commit"}

# 添加所有更改的文件
git add .

# 提交更改，使用 --no-verify 跳过 husky 钩子
git commit --no-verify -m "$commit_message"

# 推送到远程仓库
git push 