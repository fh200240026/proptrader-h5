#!/bin/bash
# sudo chmod +x ./scripts/git_stash.sh

git config --global core.fileMode false

sudo chown -R rosygray:rosygray /home/rosygray/project/vebson-prop-trader

# 添加所有更改到暂存区
git add .

# 提交更改并使用 "stash" 作为提交信息
git commit -m "stash"

# 推送到远程主分支
git push origin main
