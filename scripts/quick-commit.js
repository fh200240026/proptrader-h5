#!/usr/bin/env node

const { execSync } = require('child_process')

// 获取提交信息，如果没有提供则使用默认信息
const commitMessage = process.argv[2] || 'quick commit'

try {
  // 添加所有更改的文件
  execSync('git add .', { stdio: 'inherit' })

  // 提交更改，使用 --no-verify 跳过 husky 钩子
  execSync(`git commit --no-verify -m "${commitMessage}"`, { stdio: 'inherit' })

  // 推送到远程仓库
  execSync('git push', { stdio: 'inherit' })

  console.log('Successfully committed and pushed!')
} catch (error) {
  console.error('Error:', error.message)
  process.exit(1)
}
