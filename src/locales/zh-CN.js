export const BACK_ORIGIN_IFRAME_KEYS = {
  PAY: 'pay'
}

export const TEXTS = {
  // 标签页
  TABS: {
    EMAIL: '邮箱',
    PHONE: '手机',
    SIGN_IN: '登录',
    REGISTER: '注册'
  },
  // 输入框占位符
  PLACEHOLDERS: {
    LOGIN: 'WhatsApp/邮箱/手机',
    WHATSAPP: 'WhatsApp',
    EMAIL: '邮箱',
    PHONE: '手机号码',
    PASSWORD: '密码',
    NEW_PASSWORD: '新密码',
    COUNTRY: '国家',
    VERIFICATION_CODE: '验证码',
    REFERRER: '推荐人 (选填)'
  },
  // 按钮文本
  BUTTONS: {
    LOGIN: '登录',
    REGISTER: '注册',
    SUBMIT: '提交',
    OK: '了解',
    CANCEL: '取消',
    CONFIRM: '确认',
    BACK: '返回',
    SEND_CODE: '发送验证码',
    REGISTER_ACCOUNT: '注册账号',
    START_CHALLENGE: '开始挑战',
    START_CHALLENGE_HEADER: '开始挑战',
    INSTALL_APP: '安装应用',
    DOWNLOAD_APP: '下载应用',
    DOWNLOAD: '下载',
    CONTINUE_BROWSER: '继续使用浏览器',
    SIGN_IN: '登录',
    REMEMBER_ME: '记住我',
    INVITE_FRIENDS: '邀请好友'
  },
  // 链接文本
  LINKS: {
    REGISTER: '注册',
    FORGOT_PASSWORD: '忘记密码',
    BACK: '返回',
    PRIVACY_POLICY: '隐私政策'
  },
  // 选择器标题
  PICKERS: {
    AREA_CODE: '选择地区',
    COUNTRY: '选择国家',
    LANGUAGE: '语言切换'
  },
  // 页面标题
  TITLES: {
    LOGIN: '登录',
    REGISTER: '注册',
    FORGOT_PASSWORD: '忘记密码'
  },
  // 表单标签
  LABELS: {
    EMAIL: '邮箱',
    PHONE: '手机',
    PASSWORD: '密码'
  },
  // 同意条
  CONSENT: {
    TEXT: '我同意Vebson使用数据用于产品/服务信息、优惠、活动和应用支持。您可以随时取消订阅。详情请参阅我们的'
  },
  // 提示文本
  TIPS: {
    FORGOT_PASSWORD: '输入您的账户邮箱地址以重置密码。'
  },
  // 优惠券相关文本
  COUPONS: {
    TITLE: '我的优惠券',
    REFERRAL: {
      TITLE: '推荐优惠券',
      FREE: '免费',
      ACCOUNT_SIZE: '账户规模',
      COPY_LINK: '点击复制邀请链接',
      EMPTY_TEXT: '暂无可用优惠券'
    },
    LOYALTY: {
      TITLE: '忠诚优惠券',
      TO_BE_USED: '待使用'
    },
    VIP: {
      TITLE: 'VIP优惠券',
      TO_BE_USED: '待使用'
    }
  },
  ACCOUNT: {
    TITLE: 'Prop交易员挑战',
    TRADING_CONDITIONS: '交易条件',
    ACCOUNT_BALANCE: '账户余额（美元）',
    FEES: '费用',
    PROFIT_TARGET: '利润目标',
    MAX_DAILY_LOSS: '最大日亏损',
    MAX_TOTAL_LOSS: '最大总亏损',
    MIN_TRADING_DAYS: '最少交易天数',
    TOTAL_TRADING_PERIOD: '总交易周期',
    SHOW_ALL: '显示全部',
    SHOW_LESS: '收起',
    BUY_ONE_GET_ONE_FREE: '买一赠一'
  },
  // 排行榜相关文本
  LEADERBOARD: {
    TITLE: '排行榜',
    NAME: '姓名',
    PROFIT: '盈利',
    EQUITY: '净值',
    ACCOUNT_SIZE: '账户规模',
    GAIN: '收益率 %',
    COUNTRY: '国家'
  },
  // Challenge Rules 相关文本
  CHALLENGE_RULES: {
    TITLE: '规则说明',
    HEADER: {
      TITLE: 'Prop交易员挑战赛规则',
      DESCRIPTION: '成功通过挑战阶段和评估阶段即可成为Prop交易员。'
    },
    STEP_1: {
      NUMBER: '第1步',
      TITLE: '挑战阶段',
      DESCRIPTION:
        'Vebson挑战赛旨在教育交易者并帮助他们掌握有效的交易习惯。参与者通过遵守我们基于基本风险管理原则的交易目标来展示他们的技能。成功完成Vebson挑战赛后，交易者将进入评估阶段。',
      RULES: {
        PROFIT: '盈利目标 10%',
        LOSS: '亏损限制 10%',
        TIME: '无时间限制'
      }
    },
    STEP_2: {
      NUMBER: '第2步',
      TITLE: '评估阶段',
      DESCRIPTION:
        '评估阶段用于确认交易者在Vebson挑战赛中展示的技能。在这个阶段,交易目标被简化,利润目标减半,而亏损规则保持不变。成功完成后,交易者将被认定为Prop交易员。',
      RULES: {
        PROFIT: '利润目标 5%',
        LOSS: '亏损限制 10%',
        TIME: '无时间限制'
      }
    },
    STEP_3: {
      NUMBER: '第3步',
      TITLE: '成为Prop交易员',
      DESCRIPTION:
        '通过成功完成两个阶段,交易者展示了他们的交易掌控能力。作为Prop交易员,他们将获得一个资金账户的使用权,可以进行交易并获得利润。此外,Prop交易员有资格获得在挑战阶段支付的费用退款。',
      RULES: {
        PROFIT: '无利润目标',
        LOSS: '亏损限制 10%',
        REFUND: '获得退款'
      }
    }
  },
  TRADING_CONDITIONS_INFO: {
    fees: {
      title: '费用',
      message: `当您成为VEBSON交易员后,费用将在首次奖励时返还给您。`
    },
    profitTarget: {
      title: '利润目标',
      message: `VEBSON挑战赛的利润目标设定为初始余额的10%,验证阶段为5%。利润目标意味着交易者在不限时的交易期内,在指定交易账户上达到已平仓头寸的总利润。请注意,要进入下一阶段,所有头寸必须平仓。例如:如果您使用$100,000账户余额参加VEBSON挑战赛,您在挑战赛阶段的利润目标是$10,000,然后在验证阶段是$5,000。`
    },
    maxDailyLoss: {
      title: '最大日亏损',
      message: `这条规则也可以称为"交易者的每日止损"。根据我们的规则,这个限额设定为初始账户余额的5%。
        规则规定,在一天中的任何时刻[CE(S)T = 中欧(夏令)时间],所有已平仓头寸的结果加上当前未平仓浮动
        盈亏(P/L)的总和不得触及规定的每日亏损限额。计算公式为:

        当日亏损 = 当日已平仓头寸结果 + 未平仓头寸结果

        例如,对于初始账户余额为$200,000的VEBSON挑战赛,最大日亏损限额为$10,000。如果您在已平仓交易中
        亏损了$8,000,那么当天您的账户不能再下跌超过$2,000。您的未平仓浮动亏损也不能超过-$2,000。
        这个限额包含了佣金和掉期费用。

        相反,如果您在一天内盈利$5,000,那么您可以承受$15,000的亏损,但不能超过这个数额。再次提醒,您的
        最大日亏损也包括未平仓交易。例如,如果在一天内,您的已平仓交易亏损了$6,000,然后您开了一个新交易,
        出现了约-$5,700的浮动亏损(尽管最终可能是盈利的),很遗憾,为时已晚。在某一时刻,您的日亏损达到了
        -$11,700,超过了允许的$10,000亏损限额。

        请注意,最大日亏损在CE(S)T午夜重置！假设某一天您盈利了$4,000。同一天,您有一个未平仓头寸,当前
        浮动亏损为$13,000。这一天没有违反最大日亏损规则。当前日亏损为$9,000($4,000已平仓盈利 – 
        $13,000未平仓头寸)。但是,如果您在午夜后仍持有这个$13,000浮动亏损的头寸,就会违反日亏损限额。
        这是因为前一天的盈利不计入新的一天,而$13,000的未平仓亏损超过了允许的$10,000最大日亏损。

        最大日亏损的规模为交易者提供了足够的交易空间,同时也为投资者保证了明确的每日风险。交易者和投资者
        都能从这个规则中受益,因为账户价值不会跌破限额。这也是为什么最大日亏损限额包含了您可能的浮动亏损。

        您可以在本文中了解更多关于这条规则设置的原因。`
    },
    maxTotalLoss: {
      title: '最大总亏损',
      message: `这条规则也可以称为"账户止损"。在账户期限内的任何时刻,交易账户的净值都不得低于初始账户余额的90%。对于余额为$100,000的VEBSON挑战赛,这意味着账户最低可能净值为$90,000。同样,这是已平仓和未平仓头寸的总和(账户净值,而不是余额)。计算逻辑与最大日亏损相同;唯一的区别是它不限于一天而是整个测试期。这个限额包含了佣金和掉期费用。初始账户余额的10%给予交易者足够的空间来证明他/她的账户适合投资。这是一个缓冲,即使有一些初始亏损也能让交易者继续参与。投资者可以确信交易者的账户在任何情况下都不会低于其价值的90%。`
    },
    minTradingDays: {
      title: '最少交易天数',
      message: `要达到这个目标,您必须在当前周期内至少交易4天。每天必须至少开设一个头寸。交易日被定义为至少执行一笔交易的日子。如果一笔交易持续多天,只有执行交易的那天才被视为交易日。`
    },
    tradingPeriod: {
      title: '总交易周期',
      message: `心态平和对于能够完全专注于交易表现至关重要。我们不想给交易者带来不必要的压力,因此交易期限是完全不限制的。在VENSON,您可以花任意所需时间来达到您的利润目标。`
    }
  },
  ADD_CHALLENGE: {
    TITLE: '添加挑战',
    TRADING_ACCOUNT_CURRENCY: '交易账户币种',
    TRADING_ACCOUNT_CURRENCY_INFO: {
      title: '交易账户币种',
      message: '账户币种设置后无法更改。提现时可以转换为任何可用的Prop交易员挑战账户支持的币种。'
    },
    ACCOUNT_BALANCE: '账户余额',
    ACCOUNT_BALANCE_INFO: {
      title: '账户余额',
      message: '选择您偏好的账户余额。更高的余额提供更多交易机会,但也需要更大的初始投资。'
    },
    CHOOSE_ACCOUNT_SIZE: {
      TITLE: '选择账户规模:',
      TWO_PHASE: '二阶段挑战'
    },
    ACCOUNT_TYPE: '账户类型',
    ACCOUNT_TYPE_INFO: {
      title: '账户类型',
      message:
        '在VBS Basic(1:100杠杆)和VBS Pro(1:30杠杆)之间选择。Pro账户允许隔夜交易和新闻交易,采用更保守的杠杆。'
    },
    CURRENCY: {
      USD: 'USD',
      KR: 'KR',
      GBP: 'GBP'
    },
    ACCOUNT_TYPES: {
      BASIC: {
        NAME: 'VBS Basic',
        DETAIL: '(杠杆 1:100)'
      },
      PRO: {
        NAME: 'VBS Pro',
        DETAIL: '(杠杆 1:30)'
      }
    },
    PRO_INFO:
      '使用VBS Pro账户类型,您可以进行隔夜和周末交易。您也可以在新闻发布期间交易。Pro账户类型的杠杆为1:30。',
    TERMS_TITLE: 'PROP交易员条款和条件(PTC)',
    CONFIRM_BUTTON: '确认并继续支付',
    BUY_ONE_GET_ONE_FREE: '买一赠一',
    PROMOTION_INFO: `{balance} USD VBS挑战赛售价\${price}。此优惠仅适用于尚未拥有{balance2} USD VBS挑战赛账户的客户`,
    BUTTON: {
      CONFIRM: '确认并继续支付'
    },
    ESTIMATED_PRICE: {
      LABEL: '预估价格'
    },
    PAYMENT_METHOD: '支付方式',
    COUPON: '优惠券',
    NO_COUPONS_AVAILABLE: '暂无可用优惠券',
    PLATFORM: '平台',
    TERMS_AND_CONDITIONS: '条款和条件',
    BUY_ONE_GET_ONE_TITLE: '买一赠一',
    BUY_ONE_GET_ONE_INFO:
      '成功购买 ${amount} 美元挑战的用户将有资格获得免费的 ${giftAmount} 美元专业交易员挑战。'
  },
  PAY_ORDER: {
    TITLE: '支付订单',
    STATUS: {
      TITLE: '订单已收到',
      DESCRIPTION:
        '我们将在收到付款后立即开始处理您的Prop交易员挑战赛。您的登录凭证将在收到付款后24小时内通过邮件发送给您。'
    },
    LABELS: {
      ORDER_NUMBER: '订单号',
      ACCOUNT_SIZE: '账户规模',
      ACCOUNT_TYPE: '账户类型',
      COUPON: '优惠券',
      TRADING_ACCOUNT_CURRENCY: '交易账户币种',
      PLATFORM: '平台',
      PAYMENT_METHOD: '支付方式'
    },
    VALUES: {
      WALLET: '钱包',
      CHOOSE: '选择',
      PLATFORM: 'MT5',
      ACCOUNT_TYPE: 'VBS Basic',
      CURRENCY: 'USD'
    },
    BUTTON: {
      PAY: '支付订单'
    },
    SHEETS: {
      WALLET: {
        TITLE: '钱包',
        OPTIONS: [
          { label: '钱包', value: 'Wallet' },
          { label: 'USDT', value: 'USDT' }
        ]
      },
      COUPON: {
        TITLE: '选择可用优惠券',
        EMPTY_TEXT: '暂无可用优惠券'
      }
    }
  },
  ACCOUNT_LIST: {
    TITLE: '已购账户',
    LABELS: {
      LOGIN: '登录账号:',
      BALANCE: '余额:',
      RESULT: '结果:'
    },
    BUTTONS: {
      CREDENTIALS: '登录凭证',
      DETAIL: '详情'
    },
    FILTER: {
      ALL: '全部',
      FAILED: '失败',
      ONGOING: '进行中',
      UNCHALLENGED: '未挑战'
    },
    CREDENTIALS_DIALOG: {
      TITLE: '登录凭证',
      LABELS: {
        LOGIN: '登录账号:',
        MASTER_PASSWORD: '主密码:',
        READ_ONLY_PASSWORD: '只读密码:',
        SERVER: '服务器:'
      },
      BUTTONS: {
        CHANGE: '修改',
        ANDROID: '安卓版',
        IOS: '苹果版',
        WEB_TRADING: '网页交易'
      },
      SERVER_NAME: 'Vebson-服务器',
      PLATFORM: 'MT5',
      CHANGE_PASSWORD_DIALOG: {
        TITLE: '修改密码',
        NEW_PASSWORD: '新密码',
        CONFIRM_PASSWORD: '确认密码',
        PLACEHOLDERS: {
          PASSWORD: '请输入'
        },
        PASSWORD_RULES: '密码长度至少8位,必须包含大小写字母、数字和特殊字符的组合',
        CANCEL: '取消',
        CONFIRM: '确定',
        SUCCESS: '密码修改成功',
        ERROR: '密码修改失败',
        EMPTY_PASSWORD: '请输入密码',
        PASSWORD_MISMATCH: '两次输入的密码不一致',
        INVALID_PASSWORD: '密码不符合要求'
      }
    },
    ACTIONS: {
      CREDENTIALS: '查看凭证',
      DETAIL: '查看详情'
    }
  },
  ACCOUNT_INTRO: {
    TITLE: '账户介绍',
    CHALLENGE: {
      TITLE: 'Prop交易员挑战',
      DESCRIPTION: '展示您的交易技能。通过评估课程并获得Prop交易员账户！',
      AMOUNT: '交易高达$200,000的Prop交易员账户',
      FEATURES: {
        FEATURE1: '我们为您提供高达$200,000的Prop交易员账户',
        FEATURE2: '证明您的交易技能',
        FEATURE3: '完整账户分析',
        FEATURE4: '高级应用'
      },
      BUTTON: '开始Prop交易员挑战'
    },
    FREE_TRIAL: {
      TITLE: '免费试用',
      DESCRIPTION: '掌握您的技能',
      AMOUNT: '无风险练习交易',
      FEATURES: {
        FEATURE1: '不具备获得Prop交易员账户的资格',
        FEATURE2: '14天',
        FEATURE3: '基础账户分析',
        FEATURE4: '有限应用'
      },
      BUTTON: '免费试用',
      TIPS: '利用这个机会无风险地体验我们的交易目标。保持纪律并谨慎管理风险。我们的14天免费试用是Prop交易员挑战的简化版本,让您可以与我们一起练习交易。在账户中监控您的表现。'
    }
  },
  COMMON: {
    COPY_SUCCESS: '复制成功',
    COPY_FAILED: '复制失败',
    NO_CONTENT: '没有内容可复制',
    NO_DATA: '暂无数据'
  },
  ERRORS: {
    FETCH_PASSWORDS_ERROR: '获取密码失败: {message}',
    FETCH_DOWNLOAD_LINKS: '获取下载链接失败',
    OPEN_DOWNLOAD_LINK: '打开下载链接失败',
    DOWNLOAD_LINK_NOT_AVAILABLE: '下载链接不可用',
    DOWNLOAD: {
      FETCH_FAILED: '获取下载链接失败',
      LINK_NOT_AVAILABLE: '下载链接不可用',
      HANDLE_FAILED: '处理下载失败'
    },
    // 认证相关错误
    AUTH: {
      FAILED: '认证失败,请重新登录',
      EXPIRED: '认证已过期,请重新登录',
      UNAUTHORIZED: '未授权访问,请使用适当的凭证登录'
    },
    // 登录相关错误
    LOGIN: {
      FAILED: '登录失败,请重试',
      INVALID_CREDENTIALS: '无效的WhatsApp/邮箱/手机号或密码',
      COMMON: '登录过程中发生错误'
    },
    // 注册相关错误
    REGISTER: {
      FAILED: '注册失败',
      COMMON: '注册过程中发生错误'
    },
    // 验证码相关错误
    VERIFICATION: {
      SEND_FAILED: '发送验证码失败',
      VERIFY_FAILED: '验证码验证失败'
    },
    // 密码相关错误
    PASSWORD: {
      RESET_FAILED: '重置密码失败',
      CHANGE_FAILED: '修改密码失败'
    },
    // 账户相关错误
    ACCOUNT: {
      CREATE_FAILED: '创建账户失败',
      FETCH_FAILED: '获取账户信息失败'
    },
    // 支付相关错误
    PAYMENT: {
      FAILED: '支付失败',
      PROCESS_FAILED: '处理支付失败'
    },
    // 国家/地区相关错误
    COUNTRY: {
      FETCH_FAILED: '获取国家列表失败'
    },
    // 复制相关错误
    COPY: {
      FAILED: '复制失败',
      LINK_FAILED: '复制链接失败'
    },
    // 通用错误
    COMMON: {
      NETWORK_ERROR: '发生网络错误',
      SERVER_ERROR: '发生服务器错误',
      UNKNOWN_ERROR: '发生未知错误'
    },
    USER: {
      GET_INFO_FAILED: '获取用户信息失败',
      UPDATE_INFO_FAILED: '更新用户信息失败',
      LOGOUT_FAILED: '退出登录失败'
    },
    PERSONAL_INFO: {
      GET_INFO_FAILED: '获取个人信息失败',
      UPDATE_INFO_FAILED: '更新个人信息失败'
    },
    BALANCE: {
      GET_BALANCE_FAILED: '获取余额信息失败'
    },
    NEXT_LEVEL: {
      FAILED: '进入下一级失败',
      NO_LOGIN_ID: '未获取到下一阶段账号信息'
    }
  },
  // 添加账户详情相关的文本
  ACCOUNT_DETAIL: {
    TITLE: '账户详情',
    TRADER_CHALLENGE: {
      TITLE: '挑战',
      LABELS: {
        STATUS: '状态',
        START: '开始',
        ACCOUNT_SIZE: '账户规模',
        ACCOUNT_TYPE: '账户类型',
        CURRENT_PHASE: '当前阶段',
        PLATFORM: '平台 (MT5)',
        LAST_UPDATED: '最后更新'
      },
      VALUES: {
        DOWNLOAD: '下载',
        CANCELED: '已取消',
        VBS_BASIC: 'VBS Basic',
        CHALLENGE_PHASE: '挑战阶段'
      }
    },
    CURRENT_RESULTS: {
      TITLE: '当前结果',
      LABELS: {
        TODAY_PERMITTED_LOSS: '今日允许亏损',
        MAX_PERMITTED_LOSS: '最大允许亏损',
        TODAY_PROFIT: '今日盈利'
      },
      INFO_MESSAGES: {
        TODAY_PERMITTED_LOSS: '此数值表示您在任何给定日期相对于当前账户净值的允许亏损缓冲金额。',
        MAX_PERMITTED_LOSS: '此数值表示您相对于当前账户净值的总允许亏损缓冲金额。',
        TODAY_PROFIT: '此数值显示从CE(S)T午夜开始计算的已平仓和浮动盈亏。'
      }
    },
    CURRENT_RESULTS_CHART: {
      TITLE: '当前结果',
      INFO_MESSAGE: '交易结果图表信息',
      NO_DATA_MESSAGE: '图表和其他MetriX值将在首次平仓交易后更新'
    },
    CONSISTENCY_SCORE: {
      TITLE: '一致性得分',
      INFO_MESSAGE: '交易一致性得分信息',
      SEGMENTS: {
        LOW: '0-30%',
        MEDIUM: '30%-80%',
        HIGH: '80%-100%'
      }
    },
    OBJECTIVES: {
      TITLE: '目标',
      INFO_MESSAGE: '交易目标信息',
      TABLE_HEADERS: {
        TRADING: '交易\n目标',
        RESULTS: '结果',
        SUMMARY: '总结'
      },
      ITEMS: {
        TRADING_DAYS: {
          LABEL: '最少 {days}\n交易天数',
          PASS: '通过',
          NOT_PASS: '未通过'
        },
        MAX_DAILY_LOSS: {
          LABEL: '最大日\n亏损 ${amount}',
          PASS: '通过',
          NOT_PASS: '未通过'
        },
        MAX_LOSS: {
          LABEL: '最大亏损\n${amount}',
          PASS: '通过',
          NOT_PASS: '未通过'
        },
        PROFIT_TARGET: {
          LABEL: '利润目标\n${amount}',
          PASS: '通过',
          NOT_PASS: '未通过'
        }
      },
      BUTTONS: {
        START_PHASE_EVALUATION: '开始阶段评估',
        START_PROP_TRADER_ACCOUNT: '开始您的Prop交易员账户'
      },
      NEXT_LEVEL: {
        PHASE_1: '开始阶段评估',
        PHASE_2: '开始资金账户'
      }
    },
    STATISTICS: {
      TITLE: '统计',
      INFO_MESSAGE: '交易统计信息',
      LABELS: {
        EQUITY: '净值',
        BALANCE: '余额',
        TRADES: '交易笔数',
        LOTS: '手数',
        WIN_RATE: '胜率',
        AVG_PROFIT: '平均盈利',
        AVG_LOSS: '平均亏损',
        AVG_RRR: '平均风险回报比',
        EXPECTANCY: '期望值',
        PROFIT_FACTOR: '盈利因子',
        SHARPE_RATIO: '夏普比率'
      },
      INFO_MESSAGES: {
        AVG_RRR:
          'RRR(风险回报比)是您账户头寸的平均盈利与平均亏损之比。如果不与胜率一起考虑,单独的RRR并不一定表示交易系统的盈利能力。',
        EXPECTANCY: '期望值根据您的账户胜率、亏损率和RRR的比率,预测任何未来单笔交易的假设价值。',
        PROFIT_FACTOR:
          '盈利因子是总盈利除以总亏损的比率。如果盈利因子大于1,表示交易系统具有盈利能力。盈利因子越高越好。',
        SHARPE_RATIO: '基于每日结果的风险调整后收益。'
      }
    },
    TRADING_JOURNAL: {
      TITLE: '交易日志',
      INFO_MESSAGE: '交易时间以平台时间为准,可能与CE(S)T有所不同',
      SEARCH: {
        PLACEHOLDER: '输入搜索'
      },
      SORT: {
        PLACEHOLDER: '按开仓时间排序',
        TITLE: '排序',
        OPTIONS: {
          OPEN_TIME: '按开仓时间排序',
          CLOSE_TIME: '按平仓时间排序',
          PROFIT: '按盈利排序'
        }
      },
      LABELS: {
        TICKET: '订单号',
        OPEN: '开仓',
        CLOSE: '平仓'
      },
      TABLE_HEADERS: {
        VOLUME: '交易量',
        SYMBOL: '交易品种',
        OPEN_PRICE: '开仓价格',
        TP: 'TP',
        SL: 'SL',
        CLOSE_PRICE: '平仓价格',
        PROFIT: '盈亏',
        DURATION: '持仓时间'
      }
    },
    DAILY_SUMMARY: {
      TITLE: '每日总结',
      INFO_MESSAGE: '每日结果总结以CE(S)T时间计算',
      TABLE_HEADERS: {
        DATE: '日期',
        TRADES: '交易',
        LOTS: '手数',
        RESULTS: '结果'
      }
    }
  },
  LOAD_MORE: {
    LOADING: '加载中...',
    NO_MORE: '没有更多数据',
    SWIPE_MORE: '下拉查看更多'
  },
  FREE_TRIAL: {
    TITLE: '免费试用',
    TRADING_ACCOUNT_CURRENCY: '交易账户币种',
    TIPS: '利用这个机会无风险地体验我们的交易目标。保持纪律并谨慎管理风险。我们的14天免费试用是Prop交易员挑战的简化版本,让您可以与我们一起练习交易。在账户中监控您的表现。',
    TRADING_ACCOUNT_CURRENCY_INFO: {
      title: '交易账户币种',
      message: '账户币种设置后无法更改。提现时可以转换为任何可用的免费试用账户支持的币种。'
    },
    ACCOUNT_BALANCE: '账户余额',
    ACCOUNT_BALANCE_INFO: {
      title: '账户余额',
      message: '选择您偏好的免费试用账户余额。'
    },
    ACCOUNT_TYPE: '账户类型',
    ACCOUNT_TYPE_INFO: {
      title: '账户类型',
      message:
        '在VBS Basic(1:100杠杆)和VBS Pro(1:30杠杆)之间选择。Pro账户允许隔夜交易和新闻交易,采用更保守的杠杆。'
    },
    CURRENCY: {
      USD: 'USD',
      KR: 'KR',
      GBP: 'GBP'
    },
    ACCOUNT_TYPES: {
      BASIC: {
        NAME: 'VBS Basic',
        DETAIL: '(杠杆 1:100)'
      },
      PRO: {
        NAME: 'VBS Pro',
        DETAIL: '(杠杆 1:30)'
      }
    },
    PRO_INFO:
      '使用VBS Pro账户类型,您可以进行隔夜和周末交易。您也可以在新闻发布期间交易。Pro账户类型的杠杆为1:30。',
    BUTTON: {
      CONFIRM: '开始免费试用'
    },
    ESTIMATED_PRICE: {
      LABEL: '预估价格'
    },
    BUY_ONE_GET_ONE_FREE: '免费试用',
    PROMOTION_INFO: `{balance} USD VBS免费试用售价\${price}。此优惠仅适用于尚未拥有{balance2} USD VBS免费试用账户的客户`
  },
  ME: {
    WALLET_CARD: {
      TITLE: '钱包余额',
      BUTTONS: {
        WITHDRAW: '提现',
        DEPOSIT: '充值'
      }
    },
    QUICK_ACTIONS: {
      COUPONS: {
        TITLE: '我的优惠券'
      },
      BILLING: {
        TITLE: '我的账单'
      }
    },
    PAYOUT_SECTION: {
      TITLE: '提现',
      SUBTITLE: '准备申请提现？',
      DESCRIPTION: '请点击申请提现按钮并填写所需信息,我们的团队将与您联系以进行后续处理。',
      BUTTON: '申请提现'
    },
    TRANSACTION_LIST: {
      LABELS: {
        LOGIN: '登录账号:',
        TYPE: '类型',
        AMOUNT: '金额',
        STATE: '状态',
        CREATE_TIME: '创建时间:'
      },
      NO_DATA: '暂无数据'
    },
    BUTTONS: {
      CHECK: '查看',
      EDIT: '编辑',
      LOGOUT: '退出登录',
      DETAILS: '详情'
    },
    LOGOUT_DIALOG: {
      TITLE: '退出登录',
      MESSAGE: '确定要退出登录吗？',
      CANCEL: '取消',
      CONFIRM: '确定'
    },
    PERSONAL_CENTER: {
      TITLE: '个人中心',
      INFORMATION: '个人信息',
      SECURITY: '安全管理',
      BANK: '银行卡',
      CONTACT: '联系我们',
      CONTACT_DESCRIPTION: 'Vebson的全球多语言团队随时为您提供帮助和服务,带来无与伦比的交易体验',
      IB_PROGRAM: 'IB项目',
      SUPPORT_EMAIL: 'support@vebson.com',
      IB_PROGRAME: {
        TITLE: 'IB项目',
        COMMISSION_TITLE: 'Prop交易员合作伙伴',
        COMMISSION_SUBTITLE: '佣金结构',
        COMMISSION_CONTENT: '每次推荐可获得高达20%的佣金回报！',
        JOIN_TITLE: '加入我们的推广计划',
        JOIN_SUBTITLE: '充分发挥您的潜力！',
        JOIN_DESCRIPTION: `通过我们的推广计划帮助缺乏资金或面临心理障碍的交易者释放他们的交易潜力！传播我们的项目帮助他们成长,您也将获得应得的回报。我们的推广计划包含不同等级和福利,您可以逐步达到。只需填写注册表即可开始,我们会联系您讨论后续步骤。`,
        NOVEMBER_TITLE: `VEBSON推广计划2024年11月 - 提升收益！`,
        NOVEMBER_DESCRIPTION: `为了开启活动,我们将在11月期间为所有等级提升25%的佣金。\n不要错过这个提高收益的限时机会！`,
        COMMISSION_LEVELS: {
          BRONZE: 'Bronze: 8% → Bronze +: 10%',
          SILVER: 'Silver: 10% → Silver +: 12.5%',
          GOLD: 'Gold: 15% → Gold +: 18.75%',
          PLATINUM: 'Platinum: 20% → Platinum +: 25%'
        },
        COMPETITION_TITLE: '业绩竞赛',
        COMPETITION_SUBTITLE: '每个等级前3名推广者的奖励:',
        COMPETITION_REWARDS: {
          FIRST: '第1名: 1,080 FTMO积分',
          SECOND: '第2名: 540 FTMO积分',
          THIRD: '第3名: 345 FTMO积分'
        },
        COMMISSION_CARDS: {
          BRONZE: {
            TITLE: 'BRONZE+',
            COMMISSION: '8%',
            MONTHLY: '要求月度佣金',
            AMOUNT: '€0',
            CHALLENGE: '免费FTMO挑战',
            CHALLENGE_VALUE: '—'
          },
          SILVER: {
            TITLE: 'SILVER+',
            COMMISSION: '10%',
            MONTHLY: '要求月度佣金',
            AMOUNT: '€1,000',
            CHALLENGE: '免费FTMO挑战',
            CHALLENGE_VALUE: '—'
          },
          GOLD: {
            TITLE: 'GOLD+',
            COMMISSION: '15%',
            MONTHLY: '要求月度佣金',
            AMOUNT: '€2,000',
            CHALLENGE: '免费FTMO挑战',
            CHALLENGE_VALUE: '$50,000'
          },
          PLATINUM: {
            TITLE: 'PLATINUM+',
            COMMISSION: '20%',
            MONTHLY: '要求月度佣金',
            AMOUNT: '€5,000',
            CHALLENGE: '免费FTMO挑战',
            CHALLENGE_VALUE: '$100,000'
          }
        },
        REWARD_TITLE: '推荐新交易者的奖励',
        REWARD_DESCRIPTION:
          '我们将为每一位通过您专属链接加入的新交易者提供奖励。\n\n每位通过您推荐链接加入的新客户,都将为您带来其首次支付VEBSON挑战赛价格8%至20%的丰厚佣金。',
        LEVELS_TITLE: '不同的合作伙伴等级',
        LEVELS_DESCRIPTION:
          '我们的推广计划现在包含4个等级,可以通过每月推荐新交易者来达到。每个奖励等级都有其特定条件。您每月推荐的客户越多,可以达到的等级就越高。每个等级都带来不同的佣金比例,范围从8%到20%。',
        GET_STARTED_TITLE: '准备开始了吗？',
        GET_STARTED_DESCRIPTION:
          '准备好后,填写注册表即可找到我们推广计划的注册表单。填写表单并发送给我们。我们会立即联系您,讨论作为我们尊贵合作伙伴的具体步骤和机会。',
        REGISTER_BUTTON: '注册',
        REGISTER_DIALOG: {
          TITLE: '注册',
          FIRST_NAME: {
            LABEL: '名字',
            PLACEHOLDER: '请输入名字'
          },
          LAST_NAME: {
            LABEL: '姓氏',
            PLACEHOLDER: '请输入姓氏'
          },
          BUTTONS: {
            CONFIRM: '确定',
            CANCEL: '取消'
          },
          MESSAGES: {
            REQUIRED_FIELDS: '请填写所有必填字段',
            SUBMIT_SUCCESS: '注册提交成功',
            SUBMIT_FAILED: '注册失败'
          }
        }
      },
      MY_TICKETS: {
        TITLE: '我的工单',
        REQUEST_NUMBER: '请求编号',
        DESCRIPTION: '描述',
        REPLY_CONTENT: '回复内容',
        CREATE_TIME: '创建时间',
        ADD: '添加',
        ADD_TICKET: '添加工单',
        ADD_TICKET_DESCRIPTION: '请输入您的描述',
        ADD_TICKET_CONFIRM: '确定',
        MESSAGES: {
          REQUIRED: {
            DESCRIPTION: '请输入描述'
          },
          SUCCESS: {
            CREATED: '工单创建成功'
          }
        }
      }
    },
    SECURITY_MANAGEMENT: {
      TITLE: '安全管理',
      OLD_PASSWORD: '旧密码',
      NEW_PASSWORD: '新密码',
      CONFIRM_PASSWORD: '确认密码',
      SAVE: '保存',
      MESSAGES: {
        SUCCESS: {
          PASSWORD_CHANGED: '密码修改成功'
        },
        ERROR: {
          REQUIRED: {
            PASSWORD: '请输入密码'
          },
          INVALID: {
            PASSWORD: '密码长度至少为8个字符'
          },
          PASSWORD_MISMATCH: '两次输入的密码不一致',
          CHANGE_FAILED: '密码修改失败'
        }
      }
    },
    INFORMATION: {
      TITLE: '个人信息',
      BASIC_INFORMATION: '基本信息',
      ID_INFORMATION: '证件信息',
      FIRST_NAME: '名字',
      LAST_NAME: '姓氏',
      GENDER: '性别',
      BIRTH_DAY: '出生日期',
      NATIONALITY: '国籍',
      AREA_CODE: '区号',
      PHONE_NUMBER: '手机号码',
      CARD_TYPE: '证件类型',
      ID_NUMBER: '证件号码',
      FRONT_IMAGE: '证件正面照',
      REVERSE_IMAGE: '证件反面照',
      SAVE: '保存',
      MESSAGES: {
        SUCCESS: {
          INFO_SAVED: '信息保存成功'
        },
        ERROR: {
          REQUIRED: {
            FIRST_NAME: '请输入名字',
            LAST_NAME: '请输入姓氏',
            GENDER: '请选择性别',
            BIRTH_DAY: '请选择出生日期',
            NATIONALITY: '请选择国籍',
            AREA_CODE: '请选择区号',
            PHONE_NUMBER: '请输入手机号码',
            CARD_TYPE: '请选择证件类型',
            ID_NUMBER: '请输入证件号码',
            FRONT_IMAGE: '请上传证件正面照',
            REVERSE_IMAGE: '请上传证件反面照'
          },
          SAVE_FAILED: '保存信息失败'
        },
        NATIONALITY_RESTRICTION:
          '我们不向某些司法管辖区的居民提供服务,如加拿大、马来西亚、罗马尼亚、新加坡、美国以及FATF和欧盟/联合国制裁名单上的司法管辖区。'
      }
    },
    BANK: {
      TITLE: '银行卡',
      ACCOUNT_TYPE: '账户类型',
      BANK_NAME: '银行名称',
      ACCOUNT_NUMBER: '账号',
      ACCOUNT_NAME: '账户名',
      DIGITAL_CURRENCY_ADDRESS: '数字货币地址',
      STATUS: '状态',
      ADD_BANK_BTN: '添加银行卡',
      MESSAGES: {
        SUCCESS: {
          BANK_ADDED: '银行卡添加成功',
          BANK_UPDATED: '银行卡更新成功'
        },
        ERROR: {
          ADD_FAILED: '添加银行卡失败',
          UPDATE_FAILED: '更新银行卡失败',
          UPDATE_STATE_FAILED: '更新银行卡状态失败'
        }
      },
      STATUS_TEXT: {
        ENABLED: '启用',
        DISABLED: '禁用'
      },
      DISABLE_CONFIRM: '确定要禁用此银行账户吗？',
      DIALOG: {
        TITLE: '说明',
        CONFIRM: '确定',
        CANCEL: '取消'
      },
      ADD_BANK: {
        TITLE: '添加银行卡',
        ACCOUNT_TYPE: {
          LABEL: '账户类型',
          PLACEHOLDER: '请选择'
        },
        CURRENCY: {
          LABEL: '币种',
          PLACEHOLDER: '请选择'
        },
        BANK_NAME: {
          LABEL: '银行名称',
          PLACEHOLDER: '请输入银行名称'
        },
        BANK_CODE: {
          LABEL: '银行代码',
          PLACEHOLDER: '请输入'
        },
        ACCOUNT_NUMBER: {
          LABEL: '账号',
          PLACEHOLDER: '请输入'
        },
        ACCOUNT_NAME: {
          LABEL: '账户名',
          PLACEHOLDER: '请输入'
        },
        DIGITAL_CURRENCY_ADDRESS: {
          LABEL: '数字货币地址',
          PLACEHOLDER: '请输入数字货币地址'
        },
        IFSC: {
          LABEL: 'IFSC',
          PLACEHOLDER: '请输入IFSC'
        },
        SAVE: '保存',
        ACCOUNT_TYPES: {
          DIGITAL_CURRENCY: '数字货币',
          BANK_CARD: '银行卡',
          PERFECT_MONEY: 'PerfectMoney'
        }
      }
    },
    PAY_OUT: {
      TITLE: '提现',
      DESCRIPTION: '使用此表单申请新的提现,我们将进行验证并与您联系以进行后续处理',
      NOTE_TITLE: '交易账户',
      NOTE: '注意',
      NOTE_1: '所有交易必须平仓,包括挂单。',
      NOTE_2: '请在关闭最后一笔交易后等待至少15分钟再申请提现。',
      NOTE_3: '最低提现金额为50。',
      NOTE_4: '提现过程中无法交易。提现完成后可以继续交易。',
      TRADING_ACCOUNT: '交易账户',
      PROP_TRADER_ACCOUNT: 'Prop交易员账户',
      SELECT_ACCOUNT: 'Prop交易员账户',
      AVAILABLE_CASH: '可用现金金额:',
      SUBMIT: '提交',
      MESSAGES: {
        SELECT_ACCOUNT: '请选择账户',
        SUCCESS: '请求提交成功',
        ERROR: '提交请求失败'
      }
    }
  },
  PROMOTIONS: {
    TITLE: '优惠活动',
    PROMOTION: {
      TIME_LABEL: '活动时间:',
      DETAIL_TITLE: '详情'
    },
    DETAIL: {
      PARTICIPATE_BTN: '立即参与'
    }
  },
  MY_BILLING: {
    TITLE: '我的账单',
    TABS: {
      ALL: '全部',
      WAITING: '等待中',
      SUCCESS: '成功',
      FAIL: '失败'
    },
    LABELS: {
      PAY: '支付',
      PROP_TRADER_CHALLENGE: 'Prop交易员挑战',
      ACCOUNT_SIZE: '账户规模',
      PROFORMA_NO: '形式发票号:',
      DATES: '日期:',
      AMOUNT_TO_PAY: '应付金额',
      ORDER: '订单',
      ACCOUNT: '账户'
    },
    BUTTONS: {
      PAY: '$',
      ADD_CHALLENGE: '添加挑战'
    }
  },
  MY_COUPONS: {
    TITLE: '我的优惠券',
    TABS: {
      REFERRAL: '推荐优惠券',
      LOYALTY: '忠诚优惠券',
      VIP: 'VIP优惠券'
    },
    STATUS: {
      VALID: '有效',
      USED: '已使用',
      EXPIRED: '已过期'
    },
    LABELS: {
      INVITE_LINK: '邀请链接:',
      ACCOUNT_SIZE: '账户规模:',
      EXPIRE_TIME: '过期时间:',
      COUPON: '优惠券'
    },
    DESCRIPTION: {
      REFERRAL: '好友优惠券,您可以邀请好友,当好友成功购买后,您和好友都将获得好友优惠券。',
      LOYALTY:
        '忠诚奖励优惠券。VEBSON将评估用户忠诚度并向平台的忠实用户提供优惠券。您可能在以下情况获得优惠券：挑战失败、在社交媒体上给予VEBSON优秀评价或其他平台推广活动。',
      VIP: 'VIP专属优惠券。VEBSON与广泛的社区进行战略合作。通过VEBSON战略合作伙伴推荐的客户将获得VIP专属优惠券。'
    }
  },
  NOTICE_BAR: {
    NO_MESSAGES: '暂无推送消息'
  },
  // 入金记录相关文本
  DEPOSIT_RECORD: {
    TITLE: '充值记录',
    DATE_RANGE: {
      START_TIME: '开始时间',
      DEADLINE: '截止时间'
    },
    TABLE: {
      DATE: '日期',
      CURRENCY: '币种',
      AMOUNT: '金额',
      STATUS: '状态'
    },
    BUTTONS: {
      ADD: '添加'
    }
  },
  ADD_DEPOSIT_FUNDS: {
    TITLE: '添加充值',
    OPTIONS: {
      USDT: 'USDT-TRC20',
      LOCAL_TRANSFER: '本地转账'
    },
    BUTTONS: {
      SHOW_ALL: '显示全部'
    },
    LOCAL_TRANSFER: {
      TITLE: '本地转账',
      NOTICE:
        '完成转账后,请填写下方表单并附上转账凭证的截图或照片。请确保转账凭证上清晰显示您的全名、账号和转账金额,以便我们处理您的转账。',
      BANK_NAME: '银行名称',
      ACCOUNT_TITLE: '账户名称',
      ACCOUNT_NUMBER: '账号',
      TRANSFER_SCREENSHOT: '转账截图',
      UPLOAD_MORE: '上传更多',
      AMOUNT: '请输入金额',
      AMOUNT_PLACEHOLDER: '请输入',
      EXCHANGE_RATE: '当前汇率为',
      ACTUAL_AMOUNT: '转账成功后,您将收到',
      MINIMUM_AMOUNT: '最低转账金额为',
      SUBMIT: '提交',
      SUCCESS: '提交成功',
      CONFIRM:
        '一旦您成功完成挑战并获得利润,您可以获得80%的交易利润以及挑战费用的全额退款。\n您确定要放弃这个机会吗？',
      ERRORS: {
        SCREENSHOT_REQUIRED: '请上传转账截图',
        AMOUNT_REQUIRED: '请输入金额',
        MINIMUM_AMOUNT: '最低转账金额为{minAmount}',
        MAX_SCREENSHOTS: '最多只能上传3张截图',
        SUBMIT_FAILED: '提交失败'
      }
    },
    VARIOUS_TRANSFER: {
      TITLE: '多种转账方式',
      HOW_TO_DEPOSIT: '如何充值',
      NOTICE_ITEMS: {
        STEP_1: '1. 填写下方表单并点击"提交"',
        STEP_2: '2. 您将被重定向到新窗口',
        STEP_3: '3. 按照新窗口中的说明完成支付'
      },
      AMOUNT: {
        LABEL: '请输入金额',
        PLACEHOLDER: '最低充值金额为{minAmount} USD'
      },
      EXCHANGE_RATE: '汇率',
      REAL_AMOUNT: '实际金额',
      REAL_AMOUNT_SUFFIX: 'USDT-TRC20',
      SUBMIT: '提交',
      ERRORS: {
        AMOUNT_REQUIRED: '请输入金额',
        MINIMUM_AMOUNT: '最低充值金额为{minAmount} USD'
      },
      SUCCESS: '提交成功',
      FAILED: '提交失败'
    }
  },
  // 出金记录相关文本
  WITHDRAW_RECORD: {
    TITLE: '提现记录',
    DATE_RANGE: {
      START_TIME: '开始时间',
      DEADLINE: '截止时间'
    },
    TABLE: {
      DATE: '日期',
      ACCOUNT_NO: '账号',
      AMOUNT: '金额',
      STATUS: '状态',
      USDT_ADDRESS: 'USDT地址'
    },
    BUTTONS: {
      ADD: '添加'
    }
  },
  ADD_WITHDRAW_FUNDS: {
    TITLE: '添加提现',
    ACCOUNT: {
      LABEL: '账户',
      PLACEHOLDER: '请选择账户'
    },
    AMOUNT: {
      LABEL: '请输入金额',
      PLACEHOLDER: '请输入提现金额'
    },
    EXCHANGE_RATE: '汇率',
    REAL_AMOUNT: '实际金额',
    REAL_AMOUNT_SUFFIX: 'USDT-TRC20',
    SUBMIT: '提交',
    SUCCESS: '提现请求提交成功',
    FAILED: '提现请求失败',
    ERRORS: {
      AMOUNT_REQUIRED: '请输入金额',
      MINIMUM_AMOUNT: `最低提现金额为 {minAmount} USD`,
      PLEASE_SELECT_CURRENCY: '请选择币种'
    }
  },
  FAQ: {
    TITLE: '常见问题',
    SEARCH_PLACEHOLDER: '请输入您的问题'
  },
  // 网络状态相关文本
  NETWORK: {
    MESSAGE: {
      ONLINE: '网络连接已恢复',
      OFFLINE: '网络连接已断开,部分功能可能不可用',
      OFFLINE_LIMITED: '您当前处于离线状态,部分功能受限',
      REDIRECT_HOME: '网络连接已断开,正在重定向到首页',
      OPERATION_FAILED: '网络连接已断开,无法完成操作',
      CHECK_SETTINGS: '网络连接错误,请检查网络设置',
      REQUEST_FAILED: '网络连接错误,请求失败',
      SLOW: '网络较慢,请稍候...',
      TIMEOUT: '网络超时,请重试',
      CHUNK_LOAD_FAILED: '资源加载失败,请检查网络',
      RETRY: '重试'
    }
  },
  AD: {
    DOWNLOAD_APP_CONTENT: '使用我们的移动应用获得最佳交易体验。立即下载,享受增强功能和无缝交易。',
    ERRORS: {
      FETCH_FAILED: '获取下载链接失败',
      LINK_NOT_AVAILABLE: '下载链接不可用',
      HANDLE_FAILED: '处理下载失败'
    }
  },
  PRIVACY_POLICY: {
    TITLE: '隐私政策',
    CONTENT: {
      LOADING_ERROR: '加载隐私政策内容失败'
    }
  },
  GUIDE: {
    STEP01: {
      TITLE: 'Prop交易员',
      DESC: 'Prop交易员是一个外汇交易评估平台,拥有[[highlight]]全球最低的参与资金[[/highlight]],通过评估挑战帮助交易者获得资金账户。',
      NEXT_BTN: '下一步',
      LI01: '模拟利润最高可获得80%的奖励',
      LI02: '可退还费用',
      LI03: '绩效辅导课程',
      LI04: '所有交易工具和服务'
    },
    STEP02: {
      TITLE: '轻松参与',
      DESC: '用户只需支付最低挑战费用[[highlight]]$19.8,门槛低于其他交易平台且无需承担任何资金损失[[/highlight]]',
      NEXT_BTN: '下一步',
      DESC1: '这些包括 – 利润目标、最大日亏损、最大亏损、最少交易天数',
      CARD_STEP_01: '第1步',
      CARD_STEP_01_TITLE: '挑战阶段',
      CARD_STEP_LI_01: '利润目标10%',
      CARD_STEP_LI_02: '最大亏损10%',
      CARD_STEP_LI_03: '最大日亏损5%',
      CARD_STEP_LI_04: '最少交易天数4天',
      CARD_STEP_02: '第2步',
      CARD_STEP_02_TITLE: '评估阶段',
      CARD_STEP_02_LI_01: '利润目标5%'
    },
    STEP03: {
      TITLE: '高通过率',
      DESC: '[[highlight]]80%[[/highlight]]的交易者通过第二阶段挑战获得[[highlight]]高达$200,000[[/highlight]]的资金。',
      NEXT_BTN: '下一步',
      BTN: '开始',
      CARD_STEP_03: '第3步',
      CARD_TITLE: '成为Prop交易员',
      CARD_LI_01: '无利润目标',
      CARD_LI_02: '最大亏损10%',
      CARD_LI_03: '最大日亏损5%',
      CARD_LI_04: '获得退款'
    },
    STEP04: {
      TITLE: '便捷的支付选项',
      DESC: '所有支付都可以通过Rise请求,支持多达4种支付方式,[[highlight]]Easypaisa、JazzCash、USDT、本地银行转账[[/highlight]]',
      NEXT_BTN: '下一步'
    },
    STEP05: {
      TITLE: '用户高度认可',
      DESC: '加入全球超过[[highlight]]100,000名交易者[[/highlight]]的选择。',
      APPLY_BTN: '立即申请'
    }
  },
  MENU: {
    HOME: '首页',
    LANGUAGE: '语言',
    ACCOUNT: '账户总览',
    PERSONAL: '个人中心',
    ACADEMY: '学院',
    LEADERBOARD: '排行榜',
    FAQ: '常见问题',
    LOGOUT: '退出登录',
    PROMOTIONS: '优惠活动',
    BILLING: '账单'
  },
  HOME: {
    BANNER: {
      TITLE: '您的技能.丰厚利润',
      DESC: '掌握您的交易技能,获得高达$200,000的账户和高达80%的模拟利润。无需本金,使用我们的资金交易。',
      TRADERS: '交易者',
      REVIEWS: '评价',
      ACHIEVABLE: '可实现',
      PROFIT_TARGET: '利润目标',
      HIGH_SUCCESS: '高成功率',
      UP_TO: '高达',
      SIMULATED_FUNDS: '模拟资金',
      START_FROM: '仅需起投',
      START_FROM_ONLY: '仅需起投$19.8',
      VEBSON_LTD: 'Vebson有限公司',
      REVIEWS70_GREAT: '70个优秀评价'
    },
    ACCOUNTSIZE: {
      TITLE: '选择您的账户规模',
      CHALLENGE2: '两阶段挑战',
      CHALLENGE2_TITLE: '两步评估流程',
      CHALLENGE1: '单阶段挑战',
      CHALLENGE1_TITLE: '单步评估流程',
      FREE: '免费试用',
      FREE_TITLE: '挑战的简化版本',
      DESC2:
        '我们基于特定交易目标设计了两步评估流程。这些包括 – 利润目标、最大日亏损、最大亏损、最少交易天数',
      DESC1:
        '单阶段挑战是一个直接的模式,旨在通过明确的规则和最少的障碍帮助交易者获得资金账户资格。该计划强调纪律性和一致性,为交易者提供成功的工具。',
      DESC_FREE:
        '我们提供免费试用账户,这是挑战的简化版本。免费试用的目的是让新客户了解其运作方式,并评估他们的交易技能,看看他们是否具备通过挑战和验证的能力。',
      START: '开始',
      CHALLENGE_NOW: '立即挑战',
      STEP: '步骤',
      TRADING_CONDITION: '交易条件',
      CHALLENGE: '挑战',
      TOAST: '功能仍在完善中',
      CHAT: '在线客服'
    }
  },
  TRADING_CONDITION: {
    VEBSON_PROP_CHALLENGE: 'Prop交易员挑战',
    TRADING_CONDITION: '交易条件',
    ACCOUNT_BALANCE: '账户余额（USD）',
    STEP_01: '第1步',
    STEP_02: '第2步',
    STEP_03: '第3步',
    FEES: '费用',
    PROFIT_TARGET: '利润目标',
    MAX_DAILY_LOSS: '最大日亏损',
    MAX_TOTAL_LOSS: '最大总亏损',
    MIN_TRADING_DAYS: '最少交易天数',
    TOTAL_TRADING_PERIOD: '总交易周期',
    CHALLENGE: '挑战'
  },
  STEP: {
    TITLE: 'Prop交易员挑战如何运作',
    DESC: '成功通过挑战阶段和评估阶段,成为Prop交易员。',
    STEP: '第0步',
    CHALLENGE_PHASE: '挑战阶段',
    CHALLENGE_PHASE_DESC:
      'Vebson挑战旨在教育交易者并帮助他们掌握有效的交易习惯。参与者通过遵守我们基于基本风险管理原则的交易目标来展示他们的技能。成功完成Vebson挑战后,交易者将进入评估阶段。',
    EVALUATION_PHASE: '评估阶段',
    EVALUATION_PHASE_DESC:
      '评估阶段确认交易者在Vebson挑战期间展示的技能。在此阶段,交易目标得到简化,利润目标减半,而最大亏损规则保持不变。成功完成后,交易者将被认可为Prop交易员。',
    BECOME_PROP_TRADER: '成为Prop交易员',
    BECOME_PROP_TRADER_DESC:
      '通过成功完成两个阶段,交易者展示了他们对交易的掌握。作为Prop交易员,他们获得资金交易账户的访问权限,允许他们交易并获得利润。此外,Prop交易员有资格获得挑战阶段支付的费用退款。',
    CHALLENGE: '挑战'
  },
  // 正尝试唤起app，请稍等
  LOADINGSTR: '正在尝试激活应用程序,请稍等片刻。',
  ORIGIN_IFRAME: {
    PAY: '支付',
    DEPOSIT: '充值',
    CANCEL: '取消',
    CONFIRM_BTN: '确定',
    CONFIRM: {
      [BACK_ORIGIN_IFRAME_KEYS.PAY]:
        '一旦您成功完成挑战并获得利润,您可以获得80%的交易利润以及挑战费用的全额退款。\n您确定要放弃这个机会吗?'
    }
  },
  MESSAGES: {
    SUCCESS: {
      LANGUAGE_CHANGED: '语言切换成功',
      UPDATE_SUCCESSFUL: '更新成功！'
    },
    LOADING: {
      CHANGING_LANGUAGE: '正在切换语言...',
      UPDATING: '正在更新...'
    },
    UPDATE: {
      TITLE: '更新可用',
      MESSAGE: '发现新版本，是否立即更新？',
      UPDATE_NOW: '立即更新',
      LATER: '稍后再说',
      LATER_HINT: '您可以随时重启应用进行更新'
    }
  },
  HOME_BANNER: {
    COMPANY_NAME: 'Prop Trader',
    RATING: '4.7',
    PLATFORM: 'Trustpilot',
    TRADERS_COUNT: '100,000+ 交易员',
    PROFIT_TARGETS: {
      VALUE: '5-10%',
      LABEL: '盈利目标'
    },
    SUCCESS_RATE: {
      VALUE: '80%',
      LABEL: '高成功率'
    },
    SIMULATED_FUNDS: {
      PREFIX: '高达',
      VALUE: '$200,000',
      LABEL: '模拟资金'
    },
    EASY_ACCESS: {
      VALUE_LINE1: '轻松',
      VALUE_LINE2: '访问',
      LABEL_LINE1: '起价',
      LABEL_LINE2: '仅需 $19.80'
    }
  },
  ACCOUNT_PRICE: {
    STEP: {
      STEP_01: '第 01 步',
      STEP_02: '第 02 步',
      STEP_03: '第 03 步'
    },
    PHASES: {
      CHALLENGE: '挑战阶段',
      EVALUATION: '评估阶段',
      BECOME_TRADER: '成为专业交易员'
    },
    VALUES: {
      FREE: '免费',
      REFUNDABLE: '可退款',
      UNLIMITED: '无限制',
      NOT_APPLICABLE: '-'
    },
    TITLES: {
      FEES: '费用',
      PROFIT_TARGET: '盈利目标',
      MAX_DAILY_LOSS: '最大日亏损',
      MAX_TOTAL_LOSS: '最大总亏损',
      MIN_TRADING_DAYS: '最少交易天数',
      TRADING_PERIOD: '交易周期',
      // 首页版本的标题
      MAXIMUM_DAILY_LOSS: '最大日亏损',
      MAXIMUM_TOTAL_LOSS: '最大总亏损',
      MINIMUM_TRADING_DAYS: '最少交易天数'
    },
    TAGS: {
      BUY_ONE_GET_ONE_FREE: '买一赠一'
    }
  },
  AD_DIALOG: {
    FIRST1000: {
      TITLE: '仅限新用户！',
      DESC: '$1,000美元资金账户现在仅需',
      CURRENT_PRICE: '$ 2.99',
      ORIGINAL_PRICE: '$28.00',
      BUTTON: '立即挑战',
      NOTE: '仅限使用一次'
    },
    FIRST2000: {
      DESC: '$2,000美元挑战现在仅需$19.8',
      NOTE: '仅限首次购买Vebson的$2000挑战',
      BUTTON: '立即开始'
    },
    FREE_TRIAL: {
      TITLE: '享受您的免费试用账户',
      SUBTITLE: '获取优惠券',
      DISCOUNT: '20%折扣',
      COUPON_OFF: '折',
      BUTTON: '立即开始'
    },
    BUY_ONE_GET_ONE: {
      TITLE: '买一赠一',
      SUBTITLE_1: '免费Prop挑战',
      SUBTITLE_UP_TO: '高达',
      SUBTITLE_2: '即将送出',
      AMOUNT: '$10,000',
      BUTTON: '立即开始'
    },
    FREE_1000: {
      BUTTON: '立即挑战'
    },
    RETRY_20_OFF: {
      TITLE: '嗨！',
      SUBTITLE_1: '不要气馁！',
      SUBTITLE_2: '我们给您一张',
      DISCOUNT: '20%折扣',
      SUBTITLE_3: '优惠券',
      SUBTITLE_4: '再试一次',
      COUPON_NUMBER: '20',
      COUPON_PERCENT: '%',
      COUPON_OFF: '折',
      COUPON_TIP: '*有效期为7天。仅适用于500美元及以上产品。',
      BUTTON: '立即使用'
    },
    WIN_20_OFF: {
      TITLE: '恭喜！',
      SUBTITLE: '您获得了20%折扣优惠券',
      COUPON_NUMBER: '20%',
      COUPON_OFF: '折',
      BUTTON: '立即使用'
    },
    FREE_CHALLENGE: {
      TITLE: '恭喜！',
      BUTTON: '立即开始'
    }
  },
  // TabBar相关文本
  TABBAR: {
    HOME: '首页',
    ACCOUNT: '账户',
    CHAT: '聊天',
    PROMOTIONS: '活动'
  },
  PAYOUT_RESULT: {
    PROCESSING: {
      STATUS: '处理中',
      DESCRIPTION: '付款正在处理中，预计等待时间为[[highlight]]{{count}}秒[[/highlight]]',
      TIP: '您也可以在订单页面查看付款状态。',
      PROCEED_BTN: '立即前往'
    },
    COMPLETED: {
      STATUS: '付款完成',
      DESCRIPTION: '恭喜！付款成功。您将在[[highlight]]{{count}}秒[[/highlight]]后自动跳转',
      PROCEED_BTN: '立即前往'
    },
    FAILED: {
      STATUS: '付款失败',
      DESCRIPTION: '很抱歉，您的付款失败。您将在[[highlight]]{{count}}秒[[/highlight]]后自动跳转',
      PROCEED_BTN: '立即前往'
    }
  }
}

// 枚举文本映射
export const ENUMS = {
  ACCOUNT_TYPE: {
    DIGITAL_CURRENCY: '数字货币',
    BANK_CARD: '银行卡',
    PERFECT_MONEY: 'PerfectMoney'
  },
  BANK_STATE: {
    ENABLED: '启用',
    DISABLED: '禁用'
  },
  CARD_TYPE: {
    ID_CARD: '身份证',
    PASSPORT: '护照'
  },
  GENDER: {
    MALE: '男',
    FEMALE: '女'
  },
  INFO_COMPLETE_PROGRESS: {
    PENDING_BASIC_INFO: '待完善基本信息',
    PENDING_KYC: '待完善KYC',
    REVIEWING: '审核中',
    COMPLETED: '已完成'
  },
  ACCOUNT_TASK_STATE: {
    ONGOING: '进行中',
    FAILED: '失败',
    CANCELED: '已取消'
  },
  WITHDRAW_TYPE: {
    REWARD: '奖励',
    COMMISSION: '佣金'
  }
}

export default {
  ...TEXTS,
  ENUMS,
  BACK_ORIGIN_IFRAME_KEYS
}
