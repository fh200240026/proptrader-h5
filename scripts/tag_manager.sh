#!/bin/bash
# sudo chmod +x ./scripts/tag_manager.sh

# 检查脚本是否具有执行权限
if [ ! -x "$0" ]; then
    echo "错误: 脚本没有执行权限"
    echo "请先运行: chmod +x scripts/tag_manager.sh"
    exit 1
fi

# 显示使用方法
show_usage() {
    echo "使用方法:"
    echo "  创建标签: $0 create <tag_name> [message]"
    echo "  删除标签: $0 delete <tag_name>"
    echo
    echo "示例:"
    echo "  $0 create v1.0.0 '第一个正式版本'"
    echo "  $0 delete v1.0.0"
}

# 检查远程仓库类型和CI配置
check_remote_type() {
    local remote_url=$(git remote get-url origin)
    if [[ $remote_url == *"gitee.com"* ]]; then
        echo "检测到 Gitee 仓库"
        if [ -f "Jenkinsfile" ]; then
            echo "已配置 Jenkins 流水线，将使用 Jenkins 进行自动构建和发布"
            echo "确保已在 Jenkins 中配置了 GITEE_TOKEN 凭据"
            echo "并且已正确配置了 Webhook"
        else
            echo "警告: 未检测到 Jenkinsfile 文件"
            echo "自动构建和发布功能将不可用"
        fi
    fi
}

# 检查工作区状态
check_workspace() {
    if [ -n "$(git status --porcelain)" ]; then
        echo "警告: 工作区有未提交的更改"
        echo "建议先提交或暂存更改，以确保发布内容的准确性"
        read -p "是否继续？(y/N) " -n 1 -r
        echo
        if [[ ! $REPLY =~ ^[Yy]$ ]]; then
            exit 1
        fi
    fi
}

# 创建标签
create_tag() {
    local tag_name=$1
    local message=${2:-"Release $tag_name"}
    
    echo "正在创建标签 $tag_name..."
    
    # 检查标签是否已存在
    if git rev-parse "$tag_name" >/dev/null 2>&1; then
        echo "错误: 标签 $tag_name 已存在"
        exit 1
    fi
    
    # 检查工作区状态
    check_workspace
    
    # 检查远程仓库类型和CI配置
    check_remote_type
    
    # 创建带注释的标签
    git tag -a "$tag_name" -m "$message"
    
    # 推送标签到远程
    git push origin "$tag_name"
    
    echo "标签 $tag_name 创建成功并已推送到远程!"
    echo "Jenkins 将自动触发构建和发布流程"
    echo "请在 Jenkins 控制台查看构建进度"
}

# 删除标签
delete_tag() {
    local tag_name=$1
    
    echo "正在删除标签 $tag_name..."
    
    # 检查标签是否存在
    if ! git rev-parse "$tag_name" >/dev/null 2>&1; then
        echo "错误: 标签 $tag_name 不存在"
        exit 1
    fi
    
    # 检查远程仓库类型
    check_remote_type
    
    # 删除本地标签
    git tag -d "$tag_name"
    
    # 删除远程标签
    git push origin :refs/tags/"$tag_name"
    
    echo "标签 $tag_name 已成功删除(本地和远程)!"
    echo "注意: 已发布的 Release 版本需要在 Gitee 网页手动删除"
}

# 主逻辑
case "$1" in
    "create")
        if [ "$#" -lt 2 ]; then
            echo "错误: 缺少标签名称"
            show_usage
            exit 1
        fi
        create_tag "$2" "$3"
        ;;
    "delete")
        if [ "$#" -lt 2 ]; then
            echo "错误: 缺少标签名称"
            show_usage
            exit 1
        fi
        delete_tag "$2"
        ;;
    *)
        show_usage
        exit 1
        ;;
esac 