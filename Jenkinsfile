pipeline {
    agent any
    
    environment {
        GITEE_CREDENTIALS = credentials('GITEE_CREDENTIALS')
        GITEE_TOKEN = credentials('GITEE_TOKEN')
    }
    
    stages {
        stage('打印环境信息') {
            steps {
                script {
                    echo """
                    =========== 构建环境信息 ===========
                    BUILD_NUMBER: ${env.BUILD_NUMBER}
                    JOB_NAME: ${env.JOB_NAME}
                    WORKSPACE: ${env.WORKSPACE}
                    ===================================
                    """
                    
                    echo """
                    =========== Webhook 触发信息 ===========
                    ref: ${env.ref ?: '未设置'}
                    TAG_NAME: ${env.TAG_NAME ?: '未设置'}
                    ======================================
                    """
                }
            }
        }
        
        stage('检出代码') {
            steps {
                echo "开始检出代码..."
                
                // 清理工作目录
                deleteDir()
                
                // 检出代码
                git(
                    url: 'https://gitee.com/rosygray/vebson-prop-trader.git',
                    branch: 'main',  // 或者你的默认分支名
                    credentialsId: 'b3a3ed9c39e81d5deadbb9a56add7bfe'
                )
                
                // 如果是标签构建，则切换到对应标签
                script {
                    if (env.TAG_NAME) {
                        echo "检测到标签构建，切换到标签: ${env.TAG_NAME}"
                        sh "git fetch --tags"
                        sh "git checkout ${env.TAG_NAME}"
                    }
                    
                    // 打印版本信息
                    echo "=========== Git 版本信息 ==========="
                    sh '''
                        echo "当前分支/标签:"
                        git branch -a
                        echo "当前 commit hash:"
                        git rev-parse HEAD
                        echo "当前 commit 信息:"
                        git log -1 --pretty=format:"%h - %an, %ar : %s"
                        echo "所有标签:"
                        git tag -l
                    '''
                    echo "==================================="
                }
            }
        }
        
        stage('安装依赖') {
            steps {
                script {
                    echo "=========== 环境版本信息 ==========="
                    sh '''
                        echo "Node 版本:"
                        node -v
                        echo "NPM 版本:"
                        npm -v
                        echo "检查 pnpm..."
                        pnpm -v || (echo "安装 pnpm..." && npm install -g pnpm)
                        echo "pnpm 版本:"
                        pnpm -v
                    '''
                    echo "==================================="
                    
                    echo "开始安装依赖..."
                    sh 'pnpm install'
                    echo "依赖安装完成"
                }
            }
        }
        
        stage('构建') {
            steps {
                script {
                    echo "开始构建项目..."
                    sh 'pnpm build'
                    echo "项目构建完成"
                    
                    echo "构建产物信息:"
                    sh 'ls -lh dist/'
                }
            }
        }
        
        stage('打包') {
            steps {
                script {
                    echo "开始打包构建产物..."
                    sh '''
                        cd dist
                        zip -r ../dist.zip .
                        cd ..
                    '''
                    echo "打包完成，信息如下："
                    sh 'ls -lh dist.zip'
                }
            }
        }
        
        stage('发布') {
            when {
                expression { 
                    def shouldPublish = env.TAG_NAME != null && env.TAG_NAME.startsWith('v')
                    echo "检查是否需要发布: ${shouldPublish} (TAG_NAME: ${env.TAG_NAME})"
                    return shouldPublish
                }
            }
            steps {
                script {
                    def tagName = env.TAG_NAME
                    def releaseTitle = "Release ${tagName}"
                    def releaseBody = "Automated release for version ${tagName}"
                    
                    echo """
                    =========== 发布信息 ===========
                    标签: ${tagName}
                    标题: ${releaseTitle}
                    说明: ${releaseBody}
                    =================================
                    """
                    
                    echo "开始创建 Gitee 发布..."
                    sh """
                        curl -X POST \
                            -H 'Content-Type: application/json' \
                            -H 'Authorization: token ${GITEE_TOKEN}' \
                            https://gitee.com/api/v5/repos/rosygray/vebson-prop-trader/releases \
                            -d '{
                                "tag_name": "${tagName}",
                                "name": "${releaseTitle}",
                                "body": "${releaseBody}",
                                "prerelease": false
                            }'
                    """
                    echo "Gitee 发布创建完成"
                    
                    echo "开始上传构建产物..."
                    sh """
                        curl -X POST \
                            -H 'Authorization: token ${GITEE_TOKEN}' \
                            -F 'file=@dist.zip' \
                            https://gitee.com/api/v5/repos/rosygray/vebson-prop-trader/releases/${tagName}/assets
                    """
                    echo "构建产物上传完成"
                }
            }
        }
    }
    
    post {
        success {
            script {
                echo """
                =========== 构建成功 ===========
                任务名称: ${env.JOB_NAME}
                构建编号: ${env.BUILD_NUMBER}
                触发标签: ${env.TAG_NAME}
                ================================
                """
            }
        }
        failure {
            script {
                echo """
                =========== 构建失败 ===========
                任务名称: ${env.JOB_NAME}
                构建编号: ${env.BUILD_NUMBER}
                触发标签: ${env.TAG_NAME}
                失败阶段: ${currentBuild.result}
                ================================
                """
            }
        }
        always {
            script {
                echo "开始清理工作空间..."
                cleanWs()
                echo "工作空间清理完成"
            }
        }
    }
    
    triggers {
        GenericTrigger(
            genericVariables: [
                [key: 'ref', value: '$.ref'],
                [key: 'TAG_NAME', value: '$.ref', regexpFilter: 'refs/tags/(.*)']
            ],
            causeString: 'Gitee tag push: ${ref}',
            token: 'vebson-webhook-token',
            printContributedVariables: true,
            printPostContent: true,
            silentResponse: false,
            regexpFilterText: '$ref',
            regexpFilterExpression: '^refs/tags/v.*'
        )
    }
} 