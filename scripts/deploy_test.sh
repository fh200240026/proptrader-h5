#!/bin/bash
# 部署脚本：deploy.sh

REMOTE_USER="user"
REMOTE_SERVER="example.com"
REMOTE_SERVER_NAME="server"
APP_BASE_DIR="~/rosygray.com/test.rosygray.com"
DEPLOY_DIR="${APP_BASE_DIR}/dist"         # 正式目录
TMP_DIR="${APP_BASE_DIR}/dist_tmp"        # 临时构建目录
BACKUP_DIR="${APP_BASE_DIR}/dist_old"     # 备份目录
TIMESTAMP=$(date +%Y%m%d%H%M%S)          # 时间戳用于版本回溯

# 检查是否跳过构建
if [[ "$*" != *"--skip-build"* ]]; then
    # 1. 执行构建
    echo "Building project..."
    pnpm build:archive || {
        echo "Build failed!"
        exit 1
    }
else
    echo "Skipping build phase..."
fi

# 2. 创建必要的目录结构
echo "Creating necessary directories..."
ssh ${REMOTE_SERVER_NAME} "mkdir -p ${APP_BASE_DIR} ${BACKUP_DIR}" || {
    echo "Failed to create directories!"
    exit 1
}

# 3. 上传文件到临时目录
echo "Uploading files to temporary directory..."
ssh ${REMOTE_SERVER_NAME} "cd ${APP_BASE_DIR} && rm -rf dist_tmp && mkdir -p dist_tmp" || {
    echo "Failed to prepare temporary directory!"
    exit 1
}

rsync -avz --delete ./dist/ ${REMOTE_SERVER_NAME}:${TMP_DIR} || {
    echo "rsync failed!"
    exit 1
}

# 4. 执行原子替换
echo "Performing atomic deployment..."
ssh ${REMOTE_SERVER_NAME} << EOF
    cd ${APP_BASE_DIR}
    
    # 如果存在旧版本，进行备份
    if [ -d "dist" ]; then
        mv "dist" "dist_old/dist_${TIMESTAMP}"
    fi

    # 确保目标目录不存在（以防万一）
    rm -rf "dist"

    # 将临时目录重命名为正式目录
    mv "dist_tmp" "dist" || {
        # 回滚操作
        echo "Deployment failed, rolling back..."
        if [ -d "dist_old/dist_${TIMESTAMP}" ]; then
            rm -rf "dist"
            mv "dist_old/dist_${TIMESTAMP}" "dist"
        fi
        exit 1
    }

    # 清理旧备份（保留最近5个版本）
    if [ -d "dist_old" ]; then
        cd "dist_old" && \
        if ls dist_* >/dev/null 2>&1; then
            ls -t dist_* | tail -n +6 | xargs -r rm -rf
        fi
    fi

    echo "Deployment successful!"
EOF
