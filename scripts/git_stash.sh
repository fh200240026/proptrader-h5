#!/bin/bash
# sudo chmod +x ./scripts/git_stash.sh

git config --global core.fileMode false

# 获取脚本所在目录的上级目录（项目根目录）
project_dir=$(dirname "$(dirname "$(readlink -f "$0")")")

# 设置目录权限
sudo chown -R rosygray:rosygray "$project_dir"

# 获取当前分支名，如果无法获取，则默认为 main
current_branch=$(git symbolic-ref --short HEAD 2>/dev/null)
if [ -z "$current_branch" ]; then
    current_branch="main"
fi

# 添加所有更改到暂存区
git add .

# 提交更改并使用符合规范的提交信息
git commit -m "chore: temporary save changes"

# 检查是否提供了远程分支名参数
if [ $# -ge 1 ]; then
    # 使用提供的分支名
    remote_branch="$1"
else
    # 使用当前分支名
    remote_branch="$current_branch"
fi

# 推送到远程对应分支
git push rosygray "$current_branch:$remote_branch"
