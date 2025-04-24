#!/bin/bash
# sudo chmod +x ./scripts/git_rebase.sh

# 检查脚本是否具有执行权限
if [ ! -x "$0" ]; then
    echo "错误: 脚本没有执行权限"
    echo "请先运行: sudo chmod +x scripts/git_rebase.sh"
    exit 1
fi

sudo chown -R rosygray:rosygray /home/rosygray/project/vebson-prop-trader

# 获取当前分支名，如果无法获取，则默认为 main
current_branch=$(git symbolic-ref --short HEAD 2>/dev/null)
if [ -z "$current_branch" ]; then
    current_branch="main"
fi

# 显示使用方法
show_usage() {
    echo "使用方法: "
    echo "  1. 指定提交范围: $0 <起始hash> <结束hash>"
    echo "  2. 指定最新提交数: $0 -<数字>"
    echo
    echo "示例:"
    echo "  $0 abc123 def456    # 合并从 abc123 到 def456 的提交"
    echo "  $0 -3               # 合并最新的 3 个提交"
}

# 确保工作区干净
check_workspace() {
    if [ -n "$(git status --porcelain)" ]; then
        echo "错误: 工作区不干净，请先提交或暂存更改"
        exit 1
    fi
}

# 执行 rebase
do_rebase() {
    local START_HASH=$1
    local END_HASH=$2
    
    # 执行交互式rebase，自动将除第一个外的所有commit改为squash
    GIT_SEQUENCE_EDITOR="sed -i -e '2,\$s/^pick/squash/'" git rebase -i "${START_HASH}^" "$END_HASH"

    # 检查rebase是否成功
    if [ $? -eq 0 ]; then
        echo "Rebase成功完成！"
        echo "请在编辑器中输入最终的commit信息"
        echo "（保存并关闭编辑器后继续）"
        
        # 保存当前rebase后的commit hash
        REBASE_HASH=$(git rev-parse HEAD)
        
        # 切换回当前分支
        git checkout $current_branch
        
        # 创建备份分支（使用当前日期时间作为后缀）
        BACKUP_BRANCH="${current_branch}_backup_$(date +%Y%m%d_%H%M%S)"
        echo "创建备份分支: $BACKUP_BRANCH"
        git branch $BACKUP_BRANCH
        
        # 将当前分支重置到rebase后的位置
        git reset --hard $REBASE_HASH
        
        # 强制推送到远程当前分支
        echo "正在强制推送到远程${current_branch}分支..."
        git push -f rosygray $current_branch
        
        # 推送备份分支到远程
        echo "推送备份分支到远程..."
        git push rosygray $BACKUP_BRANCH
        
        echo "完成！"
        echo "当前分支 $current_branch 已更新，备份分支 $BACKUP_BRANCH 已创建并推送到远程"
    else
        echo "Rebase过程中发生错误"
        echo "请解决冲突后继续，或使用 'git rebase --abort' 取消操作"
    fi
}

# 处理基于最新提交数量的rebase
handle_latest_commits() {
    local COUNT=$1
    
    # 获取最新的 COUNT 个提交的 hash
    END_HASH=$(git rev-parse HEAD)
    START_HASH=$(git rev-parse HEAD~$((COUNT-1)))
    
    echo "将合并最新的 $COUNT 个提交"
    echo "从 $START_HASH 到 $END_HASH"
    
    # 验证hash是否有效
    if ! git rev-parse --quiet --verify "$START_HASH" >/dev/null; then
        echo "错误: 无法获取 $COUNT 个提交之前的 hash"
        exit 1
    fi
    
    do_rebase "$START_HASH" "$END_HASH"
}

# 主逻辑
check_workspace

if [[ $1 =~ ^-[0-9]+$ ]]; then
    # 如果参数是 -数字 格式
    COUNT=${1#-}  # 移除前面的减号
    if [ "$COUNT" -lt 2 ]; then
        echo "错误: 提交数量必须大于 1"
        show_usage
        exit 1
    fi
    handle_latest_commits "$COUNT"
elif [ "$#" -eq 2 ]; then
    # 如果提供了两个参数（hash范围）
    START_HASH=$1
    END_HASH=$2
    
    # 验证hash是否有效
    if ! git rev-parse --quiet --verify "$START_HASH" >/dev/null; then
        echo "错误: 起始hash无效"
        exit 1
    fi
    
    if ! git rev-parse --quiet --verify "$END_HASH" >/dev/null; then
        echo "错误: 结束hash无效"
        exit 1
    fi
    
    do_rebase "$START_HASH" "$END_HASH"
else
    show_usage
    exit 1
fi 