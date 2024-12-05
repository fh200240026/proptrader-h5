#!/bin/bash

# 检查脚本是否具有执行权限
if [ ! -x "$0" ]; then
    echo "错误: 脚本没有执行权限"
    echo "请先运行: sudo chmod +x scripts/git_rebase.sh"
    exit 1
fi

sudo chown -R rosygray:rosygray /home/rosygray/project/vebson-prop-trader

# 检查是否提供了两个参数
if [ "$#" -ne 2 ]; then
    echo "使用方法: $0 <起始hash> <结束hash>"
    exit 1
fi

START_HASH=$1
END_HASH=$2

# 确保工作区干净
if [ -n "$(git status --porcelain)" ]; then
    echo "错误: 工作区不干净，请先提交或暂存更改"
    exit 1
fi

# 验证hash是否有效
if ! git rev-parse --quiet --verify "$START_HASH" >/dev/null; then
    echo "错误: 起始hash无效"
    exit 1
fi

if ! git rev-parse --quiet --verify "$END_HASH" >/dev/null; then
    echo "错误: 结束hash无效"
    exit 1
fi

# 执行交互式rebase，自动将除第一个外的所有commit改为squash
GIT_SEQUENCE_EDITOR="sed -i -e '2,\$s/^pick/squash/'" git rebase -i "${START_HASH}^" "$END_HASH"

# 检查rebase是否成功
if [ $? -eq 0 ]; then
    echo "Rebase成功完成！"
    echo "请在编辑器中输入最终的commit信息"
    echo "（保存并关闭编辑器后继续）"
    
    # 保存当前rebase后的commit hash
    REBASE_HASH=$(git rev-parse HEAD)
    
    # 切换回main分支
    git checkout main
    
    # 创建备份分支（使用当前日期时间作为后缀）
    BACKUP_BRANCH="main_backup_$(date +%Y%m%d_%H%M%S)"
    echo "创建备份分支: $BACKUP_BRANCH"
    git branch $BACKUP_BRANCH
    
    # 将main分支重置到rebase后的位置
    git reset --hard $REBASE_HASH
    
    # 强制推送到远程main分支
    echo "正在强制推送到远程main分支..."
    git push -f origin main
    
    # 推送备份分支到远程
    echo "推送备份分支到远程..."
    git push origin $BACKUP_BRANCH
    
    echo "完成！"
    echo "主分支已更新，备份分支 $BACKUP_BRANCH 已创建并推送到远程"
else
    echo "Rebase过程中发生错误"
    echo "请解决冲突后继续，或使用 'git rebase --abort' 取消操作"
fi 