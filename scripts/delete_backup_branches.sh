#!/bin/bash
# sudo chmod +x ./scripts/delete_backup_branches.sh

# 检查脚本是否具有执行权限
if [ ! -x "$0" ]; then
    echo "错误: 脚本没有执行权限"
    echo "请先运行: sudo chmod +x scripts/delete_backup_branches.sh"
    exit 1
fi

# 确保在git仓库中
if ! git rev-parse --git-dir > /dev/null 2>&1; then
    echo "错误: 当前目录不是git仓库"
    exit 1
fi

# 获取当前分支
CURRENT_BRANCH=$(git branch --show-current)

# 获取所有包含backup的本地分支
LOCAL_BACKUP_BRANCHES=$(git branch | grep "backup" | sed 's/^[* ] //')

# 获取所有包含backup的远程分支
REMOTE_BACKUP_BRANCHES=$(git branch -r | grep "backup" | sed 's/origin\///')

# 如果没有找到backup分支
if [ -z "$LOCAL_BACKUP_BRANCHES" ] && [ -z "$REMOTE_BACKUP_BRANCHES" ]; then
    echo "没有找到包含backup的分支"
    exit 0
fi

# 显示将要删除的分支
echo "将要删除以下分支:"
echo "本地分支:"
if [ -n "$LOCAL_BACKUP_BRANCHES" ]; then
    echo "$LOCAL_BACKUP_BRANCHES"
else
    echo "无"
fi

echo -e "\n远程分支:"
if [ -n "$REMOTE_BACKUP_BRANCHES" ]; then
    echo "$REMOTE_BACKUP_BRANCHES"
else
    echo "无"
fi

# 询问用户确认
read -p "确定要删除这些分支吗? (y/n) " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "操作已取消"
    exit 1
fi

# 删除本地分支
if [ -n "$LOCAL_BACKUP_BRANCHES" ]; then
    echo -e "\n删除本地分支..."
    echo "$LOCAL_BACKUP_BRANCHES" | while read branch; do
        if [ "$branch" != "$CURRENT_BRANCH" ]; then
            git branch -D "$branch"
            echo "已删除本地分支: $branch"
        else
            echo "跳过当前分支: $branch"
        fi
    done
fi

# 删除远程分支
if [ -n "$REMOTE_BACKUP_BRANCHES" ]; then
    echo -e "\n删除远程分支..."
    echo "$REMOTE_BACKUP_BRANCHES" | while read branch; do
        git push origin --delete "$branch"
        echo "已删除远程分支: $branch"
    done
fi

echo -e "\n清理完成！" 