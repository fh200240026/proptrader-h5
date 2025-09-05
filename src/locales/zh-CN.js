export const BACK_ORIGIN_IFRAME_KEYS = {
  PAY: 'pay',
  PAY_TITLE: '支付'
}

export const TEXTS = {
  // 标签页
  TABS: {
    EMAIL: '邮箱',
    PHONE: '电话',
    SIGN_IN: '登录',
    REGISTER: '注册'
  },
  // 输入框占位符
  PLACEHOLDERS: {
    LOGIN: 'WhatsApp/邮箱/电话',
    WHATSAPP: 'WhatsApp',
    EMAIL: '邮箱',
    PHONE: '电话号码',
    PASSWORD: '密码',
    NEW_PASSWORD: '新密码',
    COUNTRY: '国家',
    VERIFICATION_CODE: '发送验证码',
    REFERRER: '推荐人（可选）'
  },
  // 按钮文本
  BUTTONS: {
    LOGIN: '登录',
    REGISTER: '注册',
    HOME: '首页',
    SUBMIT: '提交',
    OK: '确定',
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
    INVITE_FRIENDS: '邀请好友',
    COPY: '复制',
    RESET: '重置',
    BACK: '返回',
    REFRESH: '刷新',
    CREDENTIALS: '凭证',
    LOGIN_INFO: '登录信息',
    CHALLENGE_PHASE_CERTIFICATE: '挑战阶段证书',
    EVALUATION_PHASE_CERTIFICATE: '评估阶段证书',
    CHALLENGE_PHASE_RESULT: '挑战阶段结果',
    EVALUATION_PHASE_RESULT: '评估阶段结果'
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
    LANGUAGE: '选择语言',
    REGISTER_TYPE: '选择注册方式'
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
    PHONE: '电话',
    PASSWORD: '密码'
  },
  // 同意条
  CONSENT: {
    TEXT: '我同意 V Prop Trader 使用数据用于产品/服务信息、优惠、活动和应用支持。您可以随时取消订阅。详情请参阅我们的'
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
      TITLE: '忠诚度优惠券',
      TO_BE_USED: '待使用'
    },
    VIP: {
      TITLE: 'VIP优惠券',
      TO_BE_USED: '待使用'
    }
  },
  ACCOUNT: {
    TITLE: 'Prop Trader 挑战赛',
    TRADING_CONDITIONS: '交易条件',
    ACCOUNT_BALANCE: '账户余额（USD）',
    FEES: '费用',
    PROFIT_TARGET: '盈利目标',
    MAX_DAILY_LOSS: '最大日亏损',
    MAX_TOTAL_LOSS: '最大总亏损',
    MIN_TRADING_DAYS: '最少交易天数',
    TOTAL_TRADING_PERIOD: '总交易周期',
    SHOW_ALL: '显示全部',
    SHOW_LESS: '显示更少',
    BUY_ONE_GET_ONE_FREE: '买一赠一'
  },
  // 排行榜相关文本
  LEADERBOARD: {
    TITLE: '排行榜',
    DESCRIPTION: '当前最盈利的活跃Prop Trader账户概览。',
    ALL: '全部',
    NAME: '姓名',
    PROFIT: '利润',
    EQUITY: '净值',
    ACCOUNT_SIZE: '账户规模',
    GAIN: '收益率 %',
    COUNTRY: '国家'
  },
  // Challenge Rules 相关文本
  CHALLENGE_RULES: {
    TITLE: '运作方式',
    HEADER: {
      TITLE: 'Prop Trader 挑战赛如何运作',
      DESCRIPTION: '成功通过挑战阶段和评估阶段，成为 Prop Trader。'
    },
    STEP_1: {
      NUMBER: '步骤 01',
      TITLE: '挑战阶段',
      DESCRIPTION:
        'V Prop Trader 挑战赛旨在教育交易者并帮助他们掌握有效的交易习惯。参与者通过遵守我们基于基本风险管理原则的交易目标来展示他们的技能。成功完成 V Prop Trader 挑战赛后，交易者将晋级到评估阶段。',
      RULES: {
        PROFIT: '盈利目标 10%',
        LOSS: '亏损限制 10%',
        TIME: '无时间限制'
      }
    },
    STEP_2: {
      NUMBER: '步骤 02',
      TITLE: '评估阶段',
      DESCRIPTION:
        '评估阶段确认交易者在 V Prop Trader 挑战赛中展示的技能。在这个阶段，交易目标被简化，盈利目标减半，而最大亏损规则保持不变。成功完成后，交易者将被认可为 Prop Trader。',
      RULES: {
        PROFIT: '盈利目标 5%',
        LOSS: '亏损限制 10%',
        TIME: '无时间限制'
      }
    },
    STEP_3: {
      NUMBER: '步骤 03',
      TITLE: '成为 Prop Trader',
      DESCRIPTION:
        '通过成功完成两个阶段，交易者展示了他们的交易技能。作为 Prop Trader，他们被授予资金交易账户的访问权限，允许他们进行交易并赚取利润。此外，Prop Traders 有资格获得挑战阶段支付的费用的退款。',
      RULES: {
        PROFIT: '无盈利目标',
        LOSS: '亏损限制 10%',
        REFUND: '获取退款'
      }
    }
  },
  TRADING_CONDITIONS_INFO: {
    fees: {
      title: '费用',
      message: '当您成为 V Prop 交易员时，费用将在您获得第一笔奖励时返还给您。',
      message_two: '当您成为 V Prop 交易员时，费用将在您获得第一笔奖励时返还给您。',
      message_instant: `评估费用不退还。`,
      message_climber: `Climber 项目的所有费用均不可退还。只有在达到资助阶段时，您才能获得挑战费用退款。`
    },
    profitTarget: {
      title: '盈利目标',
      message:
        'V Prop Trader 挑战中的盈利目标设定为初始余额的 10%。这意味着交易员需要在无限的交易周期内通过已平仓的交易实现该利润。所有仓位必须平仓才能进入下一阶段。例如：若您参与 $100,000 的挑战账户，盈利目标为 $10,000。',
      message_two:
        'V Prop Trader 挑战的盈利目标为初始余额的 10%，评估阶段为 5%。这意味着交易员需要在无限的交易周期内通过已平仓的交易实现该利润。所有仓位必须平仓才能进入下一阶段。例如：若您参与 $100,000 的挑战账户，挑战阶段盈利目标为 $10,000，验证阶段为 $5,000。',
      message_instant:
        'V Prop Trader 挑战的盈利目标为初始余额的 10%。这意味着交易员需要在无限的交易周期内通过已平仓的交易实现该利润。所有仓位必须平仓才能进入下一阶段。例如：若您参与 $100,000 的挑战账户，盈利目标为 $10,000。',
      message_climber: `V Prop Trader 挑战的盈利目标设定为初始余额的 5%，评估阶段为 5%。盈利目标意味着交易员需要在无限的交易周期内通过已平仓的交易实现该利润。同时，请注意，为了进入下一阶段，所有仓位必须平仓。例如：若您参与余额为 $10,000 的 V Prop Trader 挑战，您的盈利目标在挑战阶段为 $500，验证阶段为 $500。`,
      message_dynamic:
        'V Prop Trader 挑战的盈利目标为初始余额的 {targetRate}%，评估阶段为 {targetRate}。这意味着交易员需要在无限的交易周期内通过已平仓的交易实现该利润。所有仓位必须平仓才能进入下一阶段。例如：若您参与 $100,000 的挑战账户，挑战阶段盈利目标为 ${targetAmount}，验证阶段为 ${targetAmount}。'
    },
    maxDailyLoss: {
      title: '每日最大亏损',
      message:
        '该规则也被称为"交易者的每日止损"。根据我们的规则，该止损被设定为初始账户余额的4%。规则指出，在一天中的任何时刻 [CE(S)T = 中欧（夏令）时间]，所有已平仓交易的结果加上当前浮动盈亏（利润/亏损）之和，不得触及设定的每日亏损限额。计算公式如下：<br/><br/>当前每日亏损 = 当天已平仓交易的结果 + 当前持仓的盈亏。<br/><br/>例如，在一次 V Prop Trader 挑战中，初始账户余额为$200,000，每日最大亏损限额为$8,000。如果你在已平仓交易中亏损了$6,000，那么当日账户最多只能再亏损$2,000。同时，浮动亏损也不得超过-$2,000。该限额包含佣金和掉期费用。<br/><br/>反之，如果你当天盈利$5,000，那么你最多可亏损$13,000，但不能超过此限额。再次提醒，每日最大亏损也包含你的持仓。例如，如果你某天已平仓亏损$6,000，之后开了一个新仓位，该仓位一度浮亏$3,700，最终转盈，但此时已为时已晚。因为在某一时刻，你的股权每日亏损达到了-$9,700，超过了$8,000的限额。<br/><br/>请注意，每日最大亏损会在中欧时间午夜重置！假设你某天盈利$4,000，并且当日有一个持仓浮亏$11,000。当天你并未违反最大亏损限额。当前亏损为$7,000（$4,000已平仓利润 - $11,000浮动亏损）。但若你在午夜后仍持有该仓位，浮亏$11,000，那么就会违反每日亏损限制。因为前一天的盈利不计入新的一天，而该$11,000的亏损已超出$8,000限额。<br/><br/>每日最大亏损的设定为交易者提供了充足的交易空间，同时也为投资者明确了每日的风险。该规则对交易者与投资者均有利，因为账户不会跌破该限制。这也是为何最大亏损限额包括潜在的浮动亏损。',
      message_two:
        '该规则也被称为"交易者的每日止损"。根据我们的规则，该止损被设定为初始账户余额的5%。规则指出，在一天中的任何时刻 [CE(S)T = 中欧（夏令）时间]，所有已平仓交易的结果加上当前浮动盈亏（利润/亏损）之和，不得触及设定的每日亏损限额。计算公式如下：<br/><br/>当前每日亏损 = 当天已平仓交易的结果 + 当前持仓的盈亏。<br/><br/>例如，在一次 V Prop Trader 挑战中，初始账户余额为$200,000，每日最大亏损限额为$10,000。如果你在已平仓交易中亏损了$8,000，那么当日账户最多只能再亏损$2,000。同时，浮动亏损也不得超过-$2,000。该限额包含佣金和掉期费用。<br/><br/>反之，如果你当天盈利$5,000，那么你最多可亏损$15,000，但不能超过此限额。再次提醒，每日最大亏损也包含你的持仓。例如，如果你某天已平仓亏损$6,000，之后开了一个新仓位，该仓位一度浮亏$5,700，最终转盈，但此时已为时已晚。因为在某一时刻，你的股权每日亏损达到了-$11,700，超过了$10,000的限额。<br/><br/>请注意，每日最大亏损会在中欧时间午夜重置！假设你某天盈利$4,000，并且当日有一个持仓浮亏$13,000。当天你并未违反最大亏损限额。当前亏损为$9,000（$4,000已平仓利润 - $13,000浮动亏损）。但若你在午夜后仍持有该仓位，浮亏$13,000，那么就会违反每日亏损限制。因为前一天的盈利不计入新的一天，而该$13,000的亏损已超出$10,000限额。<br/><br/>每日最大亏损的设定为交易者提供了充足的交易空间，同时也为投资者明确了每日的风险。该规则对交易者与投资者均有利，因为账户不会跌破该限制。这也是为何最大亏损限额包括潜在的浮动亏损。',
      message_instant: `该规则也被称为"交易者的每日止损"。根据我们的规则，该止损被设定为初始账户余额的3%。规则指出，在一天中的任何时刻 [CE(S)T = 中欧（夏令）时间]，所有已平仓交易的结果加上当前浮动盈亏（利润/亏损）之和，不得触及设定的每日亏损限额。计算公式如下：
        <br/><br/>
        当前每日亏损 = 当天已平仓交易的结果 + 当前持仓的盈亏。
        <br/><br/>
        例如，在一次 V Prop Trader 挑战中，初始账户余额为$200,000，每日最大亏损限额为$6,000。如果你在已平仓交易中亏损了$4,000，那么当日账户最多只能再亏损$2,000。同时，浮动亏损也不得超过-$2,000。该限额包含佣金和掉期费用。
        <br/><br/>
        反之，如果你当天盈利$5,000，那么你最多可亏损$11,000，但不能超过此限额。再次提醒，每日最大亏损也包含你的持仓。例如，如果你某天已平仓亏损$4,000，之后开了一个新仓位，该仓位一度浮亏$3,700，最终转盈，但此时已为时已晚。因为在某一时刻，你的股权每日亏损达到了-$7,700，超过了$6,000的限额。
        <br/><br/>
        请注意，每日最大亏损会在中欧时间午夜重置！假设你某天盈利$4,000，并且当日有一个持仓浮亏$7,000。当天你并未违反最大亏损限额。当前亏损为$3,000（$4,000已平仓利润 - $7,000浮动亏损）。但若你在午夜后仍持有该仓位，浮亏$7,000，那么就会违反每日亏损限制。因为前一天的盈利不计入新的一天，而该$7,000的亏损已超出$6,000限额。
        <br/><br/>
        每日最大亏损的设定为交易者提供了充足的交易空间，同时也为投资者明确了每日的风险。该规则对交易者与投资者均有利，因为账户不会跌破该限制。这也是为何最大亏损限额包括潜在的浮动亏损。`,
      message_climber: `该规则也被称为"交易者的每日止损"。根据我们的规则，该止损被设定为初始账户余额的{dailyLossRate}%。规则指出，在一天中的任何时刻，所有已平仓交易的结果加上当前浮动盈亏（利润/亏损）之和，不得触及设定的每日亏损限额。计算公式如下：
<br/><br/>
当前每日亏损 = 当天已平仓交易的结果 + 当前持仓的盈亏。
<br/><br/>
例如，在一次 V Prop Trader 挑战中，初始账户余额为\${balance}，每日最大亏损限额为\${maxDailyLoss}。如果你在已平仓交易中亏损了\${lossExample1}，那么当日账户最多只能再亏损$100。同时，浮动亏损也不得超过-\${lossExample2}。该限额包含佣金和掉期费用。
<br/><br/>
反之，如果你当天盈利\${profitExample1}，那么你最多可亏损\${lossAffordable}，但不能超过此限额。再次提醒，每日最大亏损也包含你的持仓。例如，如果你某天已平仓亏损\${lossExample3}，之后开了一个新仓位，该仓位一度浮亏\${floatingLoss}，最终转盈，但此时已为时已晚。因为在某一时刻，你的股权每日亏损达到了-\${totalLoss}，超过了\${maxDailyLoss}的限额。
<br/><br/>
请注意，每日最大亏损会在午夜重置！假设你某天盈利\${dayProfit}，并且当日有一个持仓浮亏\${openLoss}。当天你并未违反最大亏损限额。当前亏损为\${currentLoss}（\${dayProfit}已平仓利润 - \${openLoss}浮动亏损）。但若你在午夜后仍持有该仓位，浮亏\${midnightLoss}，那么就会违反每日亏损限制。因为前一天的盈利不计入新的一天，而该\${midnightLoss}的亏损已超出\${maxDailyLoss}限额。
<br/><br/>
每日最大亏损的设定为交易者提供了充足的交易空间，同时也为投资者明确了每日的风险。该规则对交易者与投资者均有利，因为账户不会跌破该限制。这也是为何最大亏损限额包括潜在的浮动亏损。`,
      message_dynamic: `该规则也被称为"交易者的每日止损"。根据我们的规则，该止损被设定为初始账户余额的{maxDailyLossRate}%。规则指出，在一天中的任何时刻 [CE(S)T = 中欧（夏令）时间]，所有已平仓交易的结果加上当前浮动盈亏（利润/亏损）之和，不得触及设定的每日亏损限额。计算公式如下：
      <br/><br/>
      当前每日亏损 = 当天已平仓交易的结果 + 当前持仓的盈亏。
      <br/><br/>
      该限额包含佣金和掉期费用。`
    },
    maxTotalLoss: {
      title: '最大总亏损',
      message:
        '此规则也被称为"账户止损"。在整个账户期间内，交易账户的净值在任何时候都不得低于初始账户余额的90%。例如，在一个初始余额为 $100,000 的 V Prop Trader 挑战中，最低允许净值为 $90,000。这是所有已平仓和未平仓头寸的总和（即账户净值，而非余额）。其计算逻辑与最大日亏损相同，唯一的区别在于它适用于整个测试期间，而不是一天。该限制包含佣金和掉期费。初始账户余额的10%作为亏损缓冲区，给予交易者足够的空间来证明其账户适合投资。这也是给投资者的一种保障，确保账户价值在任何情况下都不会低于90%。',
      message_two:
        '此规则也被称为"账户止损"。在整个账户期间内，交易账户的净值在任何时候都不得低于初始账户余额的90%。例如，在一个初始余额为 $100,000 的 V Prop Trader 挑战中，最低允许净值为 $90,000。这是所有已平仓和未平仓头寸的总和（即账户净值，而非余额）。其计算逻辑与最大日亏损相同，唯一的区别在于它适用于整个测试期间，而不是一天。该限制包含佣金和掉期费。初始账户余额的10%作为亏损缓冲区，给予交易者足够的空间来证明其账户适合投资。这也是给投资者的一种保障，确保账户价值在任何情况下都不会低于90%。',
      message_instant: `此规则也被称为"账户止损"。在整个账户期间内，交易账户的净值在任何时候都不得低于初始账户余额的95%。例如，在一个初始余额为 $100,000 的 V Prop Trader 挑战中，最低允许净值为 $95,000。这是所有已平仓和未平仓头寸的总和（即账户净值，而非余额）。其计算逻辑与最大日亏损相同，唯一的区别在于它适用于整个测试期间，而不是一天。该限制包含佣金和掉期费。初始账户余额的5%作为亏损缓冲区，给予交易者足够的空间来证明其账户适合投资。这也是给投资者的一种保障，确保账户价值在任何情况下都不会低于95%。`,
      message_climber: `此规则也被称为"账户止损"。在整个账户期间内，交易账户的净值在任何时候都不得低于初始账户余额的{remainPercent}%。对于余额为\${balance}的V Prop Trader挑战，这意味着账户的最低可能净值为\${remainAmount}。这同样是所有已平仓和未平仓头寸的总和（即账户净值，而非余额）。其计算逻辑与最大日亏损相同，唯一的区别在于它适用于整个测试期间，而不是一天。该限制包含佣金和掉期费。初始账户余额的{maxLossRate}%给予交易者足够的空间来证明其账户适合投资。这是一个缓冲区，即使有一些初始亏损，也应该让交易者继续参与。投资者可以确信，在任何情况下，交易者的账户都不会跌破其价值的{remainPercent}%。`,
      message_dynamic: `此规则也被称为"账户止损"。在整个账户期间内，交易账户的净值在任何时候都不得低于初始账户余额的{remainPercent}%。例如，在一个初始余额为 $100,000 的 V Prop Trader 挑战中，最低允许净值为 $90,000。这是所有已平仓和未平仓头寸的总和（即账户净值，而非余额）。其计算逻辑与最大日亏损相同，唯一的区别在于它适用于整个测试期间，而不是一天。该限制包含佣金和掉期费。初始账户余额的{maxLossRate}%作为亏损缓冲区，给予交易者足够的空间来证明其账户适合投资。这也是给投资者的一种保障，确保账户价值在任何情况下都不会低于{remainPercent}%。`
    },
    minTradingDays: {
      title: '最少交易日',
      message:
        '为满足此要求，您必须在当前周期内至少进行4个不同交易日的交易。每个交易日必须至少开设一个头寸。交易日被定义为至少执行一笔交易的那一天。如果一个头寸持仓跨越多日，则只有下单当天才算作交易日。',
      message_two:
        '为满足此要求，您必须在当前周期内至少进行4个不同交易日的交易。每个交易日必须至少开设一个头寸。交易日被定义为至少执行一笔交易的那一天。如果一个头寸持仓跨越多日，则只有下单当天才算作交易日。',
      message_instant: `您必须在每个30天周期结束时至少实现7个最小盈利日。第一个30天周期从您进行第一笔交易的那天开始。只有当日的利润至少达到账户余额的0.25%时，该日才会被计为最小盈利日。30天周期会在每个周期结束时或处理奖励时重置。如果在任何30天周期结束时未能满足此要求，将导致违反规则。`,
      message_climber: `为满足此目标，您必须在当前持续周期内至少交易{tradingDays}天。在这些天中，每天必须至少开设一个头寸。交易日被定义为至少执行一笔交易的那一天。如果交易持续多天，只有执行交易的那一天才被视为交易日。`,
      message_dynamic: `为满足此要求，您必须在当前周期内至少进行{minTradingDays}个不同交易日的交易。每个交易日必须至少开设一个头寸。交易日被定义为至少执行一笔交易的那一天。如果一个头寸持仓跨越多日，则只有下单当天才算作交易日。`
    },
    tradingPeriod: {
      title: '总交易周期',
      message:
        '内心的平静对专注于交易表现至关重要。我们不希望对交易者施加不必要的压力，因此在 V Prop Trader，交易周期是完全不限时的。您可以根据需要花费任意时间来达成利润目标。',
      message_two:
        '内心的平静对专注于交易表现至关重要。我们不希望对交易者施加不必要的压力，因此在 V Prop Trader，交易周期是完全不限时的。您可以根据需要花费任意时间来达成利润目标。',
      message_instant: `内心的平静对专注于交易表现至关重要。我们不希望对交易者施加不必要的压力，因此在 V Prop Trader，交易周期是完全不限时的。您可以根据需要花费任意时间来达成利润目标。`
    },
    consistencyRewards: {
      title: '一致性评分',
      message_instant: `V Prop Trader 推出了一个名为"一致性评分"的指标，以帮助交易者追踪其交易一致性。该指标衡量每个交易者的交易一致性，数值越高表示交易一致性越高，这可以帮助我们的交易者取得更好的结果，这也是任何想要在交易行业长期发展的人应该追求的目标。
<br/><br/>
一致性评分的计算公式很简单：(1 - (最大盈利或亏损日的绝对值 / 所有交易日结果的绝对值)) x 100%。
<br/><br/>
示例：<br/>
交易者结果：<br/>
第1天：+100<br/>
第2天：-500<br/>
第3天：+800
<br/><br/>
最大日盈利为800。
所有交易日的绝对值总和为100 + 500 + 800 = 1400。
一致性评分 = (1-(800/1400))x100 = 43%。`
    }
  },
  ADD_CHALLENGE: {
    TITLE: '添加挑战',
    TITLE_PC: '配置您的需求并开始 Prop Trader 挑战',
    CALCULATING_PRICE: '计算价格...',
    TRADING_ACCOUNT_CURRENCY: '交易账户货币',
    TRADING_ACCOUNT_CURRENCY_INFO: {
      title: '交易账户货币',
      message: '账户货币稍后无法更改。提款可以转换为 Prop Trader 挑战赛账户可用的任何货币。'
    },
    COUPON_TEXT: {
      SELECTED_COUPONS: '已选择优惠券 ({count})',
      AVAILABLE_COUPONS: '{count} 张可用优惠券',
      CHOOSE: '选择'
    },
    ACCOUNT_BALANCE: '账户余额',
    ACCOUNT_BALANCE_INFO: {
      title: '账户余额',
      message: '选择您首选的账户余额。更高的余额提供更大的交易机会，但也需要更大的初始投资。'
    },
    CHALLENGE_TYPE: {
      TITLE: '挑战类型',
      TWO_PHASE: '2阶段挑战',
      ONE_PHASE: '1阶段挑战',
      INSTANT: '即时',
      ONE_STEP: '1步',
      TWO_STEP: '2步',
      CLIMBER: '攀登者'
    },
    ACCOUNT_TYPE: '账户类型',
    ACCOUNT_TYPE_INFO: {
      title: '账户类型',
      message:
        '在 VBS Basic（1:100杠杆）和 VBS Pro（1:30杠杆）之间选择。Pro账户允许隔夜交易和新闻交易，杠杆更为保守。'
    },
    CURRENCY: {
      USD: 'USD',
      KR: 'KR',
      GBP: 'GBP'
    },
    ACCOUNT_TYPES: {
      BASIC: {
        NAME: 'V Basic',
        DETAIL: '(杠杆 1:100)'
      },
      PRO: {
        NAME: 'V Pro',
        DETAIL: '(杠杆 1:30)'
      }
    },
    PRO_INFO:
      '使用 VBS Pro 账户类型，您可以隔夜和周末持有交易。您还可以在新闻发布期间进行交易。Pro账户类型的杠杆为1:30。',
    INSTANT_PRO_INFO: '使用 VBS Pro 账户类型。Pro账户类型的杠杆为1:30。',
    TERMS_TITLE: 'PROP TRADER 条款和条件 (PTC)',
    CONFIRM_BUTTON: '确认并继续支付',
    BUY_ONE_GET_ONE_FREE: '买一赠一',
    PROMOTION_INFO: `{balance} USD VBS 免费试用版售价为 \${price}。此促销仅适用于尚未拥有活跃的 {balance2} USD VBS 免费试用版的客户`,
    BUTTON: {
      CONFIRM: '确认并继续支付',
      FREE_CHALLENGE: '免费挑战'
    },
    ESTIMATED_PRICE: {
      LABEL: '估计价格'
    },
    PAYMENT_METHOD: '支付方式',
    COUPON: '优惠券',
    NO_COUPONS_AVAILABLE: '暂无可用优惠券',
    PLATFORM: '平台',
    TERMS_AND_CONDITIONS: '条款和条件',
    I_AGREE_WITH_ALL_TERMS: '我同意以下所有条款',
    I_HAVE_READ_TERMS: '我已阅读并同意',
    TERMS_OF_USE: '使用条款',
    ALL_INFO_CORRECT: '提供的所有信息均正确并与政府签发的身份证件相符',
    I_HAVE_READ_TERMS_CONDITIONS: '我已阅读并同意',
    CONFIRM_NOT_US_CITIZEN: '我确认我不是美国公民或居民',
    TRADING_RULES: '交易规则',
    I_UNDERSTAND: '我理解',
    BUY_ONE_GET_ONE_TITLE: '买一赠一',
    BUY_ONE_GET_ONE_INFO:
      '成功购买 ${amount} 挑战的用户将有权获得免费的 ${giftAmount} prop trader 挑战。',
    CONTINUE_DIALOG: {
      TITLE: '确定要放弃吗？',
      DESCRIPTION:
        '您已经完成了挑战的第一步。购买后，您只需完成一个步骤即可从您的[[highlight]]{amount}[[/highlight]]挑战账户中获得奖励并获得[[highlight]]100%退款[[/highlight]]。',
      CONTINUE: '继续',
      LEAVE: '离开'
    }
  },
  PAY_ORDER: {
    TITLE: '支付订单',
    STATUS: {
      TITLE: '订单已收到',
      DESCRIPTION:
        '我们将在收到付款后立即开始处理您的 Prop Trader 挑战赛。您的登录凭证将在收到付款后<b>24小时内</b>通过电子邮件发送给您。'
    },
    LABELS: {
      ORDER_NUMBER: '订单号',
      ACCOUNT_SIZE: '账户规模',
      ACCOUNT_TYPE: '账户类型',
      COUPON: '优惠券',
      TRADING_ACCOUNT_CURRENCY: '交易账户货币',
      PLATFORM: '平台',
      PAYMENT_METHOD: '支付方式',
      TO_BE_PAID: '应付金额'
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
      LOGIN: '登录:',
      BALANCE: '余额:',
      RESULT: '结果:',
      METHOD: '产品类型:',
      CHALLENGE_TYPE: '挑战类型:',
      STAGE: '阶段:'
    },
    METHOD_TYPES: {
      NORMAL: '正常账户',
      FREE: '免费账户',
      PAY_LATER: '攀登者账户'
    },
    STEPS: {
      STEP_1: '步骤 1',
      STEP_2: '步骤 2',
      STEP_3: '步骤 3'
    },
    STATUS: {
      SUCCESS: '成功',
      FAILED: '失败',
      ONGOING: '进行中',
      NOT_STARTED: '未开始'
    },
    BUTTONS: {
      CREDENTIALS: '登录凭证',
      LOGIN_INFO: '登录信息',
      DETAIL: '详情',
      CERTIFICATE: '证书',
      TRADING: '交易'
    },
    FILTER: {
      ALL: '全部',
      FAILED: '失败',
      ONGOING: '进行中',
      UNCHALLENGED: '未挑战'
    },
    CREDENTIALS_DIALOG: {
      TITLE: '登录信息',
      SECTIONS: {
        PLATFORM: '平台',
        ACCOUNT_INFORMATION: '账户信息'
      },
      LABELS: {
        LOGIN: '登录账号：',
        MASTER_PASSWORD: '主密码',
        READ_ONLY_PASSWORD: '只读密码',
        SERVER: '服务器：',
        HOST: '主机：'
      },
      BUTTONS: {
        CHANGE: '修改',
        ANDROID: '安卓',
        IOS: '苹果',
        WEB_TRADING: '网页交易',
        WINDOWS: 'Windows',
        MAC_OS: 'Mac OS',
        IPHONE_IPAD: 'iPhone/iPad',
        ANDROID_TABLET: '安卓/平板',
        START_TRADING_NOW: '立即开始交易 (浏览器)',
        BUY_NOW: '立即购买'
      },
      BADGES: {
        NEED: '需要？'
      },
      MT5_PLATFORM: {
        FREE_ACCOUNT_RESTRICTION_MESSAGE:
          '免费挑战账户无法在MT5平台使用。如需使用MT5，建议购买以下挑战产品：',
        NON_FREE_ACCOUNT_RESTRICTION_MESSAGE: '如需使用MT5，建议购买以下挑战产品：'
      },
      PRODUCTS: {
        INSTANT_ACCOUNT: {
          TITLE: '极速账户',
          BALANCE: '余额：500美元',
          TYPE: '类型：V Pro',
          PRICE_TAG: '仅需 $9.99'
        },
        TWO_STEP_ACCOUNT: {
          TITLE: '两步账户',
          BALANCE: '余额：2000美元',
          TYPE: '类型：V Pro',
          PRICE_TAG: '仅需 $9.99'
        },
        CLIMBER_ACCOUNT: {
          TITLE: '攀登者账户',
          BALANCE: '余额：2000美元',
          TYPE: '类型：V Pro',
          PRICE_TAG: '第一步 $2.99'
        }
      },
      TOOLTIPS: {
        MASTER_PASSWORD: '使用此密码登录您的账户以执行和管理交易。',
        READ_ONLY_PASSWORD:
          '使用此密码登录您的账户仅查看结果。投资者密码是只读的，不允许执行或管理交易。'
      },
      SERVER_NAME: 'V Prop Trader-Server',
      PLATFORM: 'MT5',
      FORTEX_LOGIN_GUIDE: '如何登录 Fortex?',
      CHANGE_PASSWORD_DIALOG: {
        TITLE: '修改密码',
        NEW_PASSWORD: '新密码',
        CONFIRM_PASSWORD: '确认密码',
        PLACEHOLDERS: {
          PASSWORD: '请输入'
        },
        PASSWORD_RULES: '密码必须至少8个字符长，并包含大小写字母、数字和特殊字符的组合。',
        CANCEL: '取消',
        CONFIRM: '确定',
        SUCCESS: '密码修改成功',
        ERROR: '密码修改失败',
        EMPTY_PASSWORD: '请输入密码',
        PASSWORD_MISMATCH: '密码不匹配',
        INVALID_PASSWORD: '密码不符合要求'
      }
    },
    ACTIONS: {
      CREDENTIALS: '查看凭证',
      DETAIL: '查看详情'
    },
    TABS: {
      ALL: '全部',
      STEP_1: '步骤 1',
      STEP_2: '步骤 2',
      FINAL: '最终'
    },
    PROGRESS: {
      STEP_1: '步骤 1',
      STEP_2: '步骤 2',
      FINAL: '最终'
    },
    GOALS: {
      PROFIT: '盈利目标',
      MAX_DAILY_LOSS: '最大日亏损',
      MAX_LOSS: '最大总亏损',
      MIN_TRADING_DAYS: '最少交易天数'
    },
    APPEND_TEXT: {
      CHALLENGE: '挑战',
      EVALUATION: '评估',
      PROP_TRADER: '交易员'
    }
  },
  // ACCOUNT_INTRO: {
  //   TITLE: '账户介绍',
  //   CHALLENGE: {
  //     TITLE: 'Prop Trader 挑战赛',
  //     DESCRIPTION: '展示您的交易技能。通过评估课程并获得 Prop Trader 账户！',
  //     AMOUNT: '交易高达 $200,000 的 Prop Trader 账户',
  //     FEATURES: {
  //       FEATURE1: '我们为您提供高达 $200,000 的 Prop Trader 账户',
  //       FEATURE2: '证明您的交易技能',
  //       FEATURE3: '完整账户分析',
  //       FEATURE4: '高级应用'
  //     },
  //     BUTTON: '开始 Prop Trader 挑战赛'
  //   },
  //   FREE_TRIAL: {
  //     TITLE: '免费试用',
  //     DESCRIPTION: '掌握您的技能',
  //     AMOUNT: '无风险练习您的交易',
  //     FEATURES: {
  //       FEATURE1: '不符合 Prop Trader 账户资格',
  //       FEATURE2: '14天',
  //       FEATURE3: '基础账户分析',
  //       FEATURE4: '有限应用'
  //     },
  //     BUTTON: '免费试用',
  //     TIPS: '利用这个机会体验我们的交易目标，无需承担任何风险。保持纪律并谨慎管理您的风险。我们的14天免费试用是 Prop Trader 挑战赛的缩短版本，让您可以与我们一起练习交易。在账户中监控您的表现。'
  //   }
  // },
  ACCOUNT_INTRO: {
    FREE_CHALLENGE: {
      RIBBON: '零费用！',
      TITLE: '免费挑战',
      DESCRIPTION: '30天内完成挑战赚取收益！',
      BUTTON: '开始免费挑战',
      FEATURES: {
        FEATURE1: '领取您的免费 $1,000 挑战账户',
        FEATURE2: '完成所有挑战步骤',
        FEATURE3: '申请提现'
      }
    },
    PROP_TRADER_CHALLENGE: {
      RIBBON: '交易高达 $200,000 的 Prop Trader 账户！',
      TITLE: 'Prop Trader 挑战赛',
      DESCRIPTION: '展示您的交易技能。通过评估课程并获得 Prop Trader 账户！',
      BUTTON: '开始 Prop Trader 挑战赛',
      FEATURES: {
        FEATURE1: '我们为您提供高达 $200,000 的 Prop Trader 账户',
        FEATURE2: '证明您的交易能力',
        FEATURE3: '完整账户分析',
        FEATURE4: '高级应用'
      }
    }
  },
  COMMON: {
    COPY: '复制',
    COPY_SUCCESS: '复制成功',
    COPY_FAILED: '复制失败',
    NO_CONTENT: '没有内容可复制',
    NO_DATA: '无数据',
    VERIFY: '认证',
    VERIFIED: '已认证',
    SAVE_THIS_PICTURE: '保存图片',
    SAVE_SUCCESS: '保存成功',
    SAVE_FAILED: '保存失败',
    PASSWORD_UPDATED: '密码更新成功',
    STATUS: '状态',
    PLACEHOLDER: '请输入'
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
      FAILED: '认证失败，请重新登录',
      EXPIRED: '认证已过期，请重新登录',
      UNAUTHORIZED: '未授权访问，请使用适当的凭证登录'
    },
    // 登录相关错误
    LOGIN: {
      FAILED: '登录失败，请重试',
      INVALID_CREDENTIALS: '无效的WhatsApp/邮箱/电话或密码',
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
      FAILED: '进入下一级别失败',
      NO_LOGIN_ID: '获取下一阶段账户信息失败'
    },
    RESET: {
      FAILED: '复活失败，请重试'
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
        PLATFORM: '平台',
        LAST_UPDATED: '最后更新'
      },
      VALUES: {
        DOWNLOAD: '下载',
        CANCELED: '已取消',
        VBS_BASIC: 'V Basic',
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
        TODAY_PERMITTED_LOSS: '此值表示您在任何给定日期相对于账户当前权益的允许亏损缓冲金额。',
        MAX_PERMITTED_LOSS: '此值表示您相对于账户当前权益的总允许亏损缓冲金额。',
        TODAY_PROFIT: '此值显示您的关闭和浮动 P/L 作为从午夜 CE(S)T 测量的。'
      }
    },
    CURRENT_RESULTS_CHART: {
      TITLE: '当前结果',
      INFO_MESSAGE: '交易结果图表信息',
      NO_DATA_MESSAGE: '图表和其他 MetriX 值将在第一个关闭交易后更新'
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
        SUMMARY: '摘要'
      },
      ITEMS: {
        TRADING_DAYS: {
          LABEL: '最小 {days}\n交易天数',
          PASS: 'PASS',
          NOT_PASS: 'NOT PASS'
        },
        MAX_DAILY_LOSS: {
          LABEL: '最大每日\n亏损 ${amount}',
          PASS: 'PASS',
          NOT_PASS: 'NOT PASS'
        },
        MAX_LOSS: {
          LABEL: '最大损失\n${amount}',
          PASS: 'PASS',
          NOT_PASS: 'NOT PASS'
        },
        PROFIT_TARGET: {
          LABEL: '盈利目标\n${amount}',
          PASS: 'PASS',
          NOT_PASS: 'NOT PASS'
        },
        FLOATING_PNL: {
          LABEL: '浮动 P/L\n${amount}',
          PASS: 'PASS',
          NOT_PASS: 'NOT PASS'
        }
      },
      BUTTONS: {
        START_PHASE_EVALUATION: '开始评估阶段',
        START_PROP_TRADER_ACCOUNT: '开始实盘账户',
        REFRESH: '刷新'
      },
      REFRESH_MESSAGES: {
        LOGIN_REQUIRED: '您需要登录才能刷新',
        REFRESH_SUCCESS: '刷新成功',
        REFRESH_FAILED: '刷新失败'
      }
    },
    FEATURES: {
      TITLE: '特性',
      TABLE_HEADERS: {
        FEATURE: '特性',
        ALLOWED: '是否允许',
        RESULT: '结果'
      },
      NEWS_TRADING: '新闻时间交易',
      WEEKEND_HOLDING: '周末持仓',
      OVERNIGHT_HOLDING: '隔夜持仓'
    },
    PAYOUT_CONDITIONS: {
      TITLE: '支付条件',
      TABLE_HEADERS: {
        CONDITION: '支付条件',
        RESULTS: '结果',
        SUMMARY: '摘要'
      },
      PASS: 'PASS',
      NOT_PASS: 'NOT PASS',
      CONSISTENCY_SCORE: '{percent}% 一致性评分',
      SAFETY_CUSHION: '{percent}% 安全缓冲',
      MAX_LOSS_OVER_MAX_PROFIT: '最大亏损不能超过最大盈利',
      YES: '是',
      NO: '否',
      INFO_MESSAGES: {
        CONSISTENCY_SCORE:
          '您需要满足即时账户上的{percent}%一致性评分才能请求奖励。如果您不满足{percent}%一致性评分，您可以继续交易直到满足一致性评分。这意味着最大获利日不能超过利润的{percent}%。',
        SAFETY_CUSHION:
          '即时账户上产生的前{percent}%利润不能作为奖励请求，而是作为安全缓冲，通过请求奖励来保护您的账户，避免触及{percent}%每日损失限制。',
        MAX_LOSS_OVER_MAX_PROFIT:
          '账户上的最大亏损不得超过最大盈利。如果不满足此条件，您必须继续交易，直到最大亏损不再超过最大盈利。'
      }
    },
    STATISTICS: {
      TITLE: '统计',
      INFO_MESSAGE: '交易统计信息',
      LABELS: {
        EQUITY: '权益',
        BALANCE: '余额',
        TRADES: '交易次数',
        LOTS: '手数',
        WIN_RATE: '胜率',
        AVG_PROFIT: '平均盈利',
        AVG_LOSS: '平均亏损',
        AVG_RRR: '平均 RRR',
        EXPECTANCY: '期望值',
        PROFIT_FACTOR: '盈利因子',
        SHARPE_RATIO: '夏普比率'
      },
      INFO_MESSAGES: {
        AVG_RRR:
          'RRR（奖励-风险-比率）是账户持仓平均盈利与平均亏损的比率。RRR 本身并不一定意味着盈利交易系统，除非与胜率一起考虑。',
        EXPECTANCY:
          '期望值预测任何未来单笔交易的未来假设价值，基于您的账户胜率、亏损率和 RRR 的比例。',
        PROFIT_FACTOR:
          '盈利因子是毛利润除以毛亏损。如果盈利因子大于 1，则表明交易系统具有盈利能力。盈利因子越高，越好。',
        SHARPE_RATIO: '基于每日结果的风险调整回报。'
      }
    },
    TRADING_JOURNAL: {
      TITLE: '交易日记',
      INFO_MESSAGE: '交易在平台时间中可能与 CE(S)T 不同',
      SEARCH: {
        PLACEHOLDER: '输入搜索'
      },
      SORT: {
        PLACEHOLDER: '按开盘时间排序',
        TITLE: '排序',
        OPTIONS: {
          OPEN_TIME: '按开盘时间排序',
          CLOSE_TIME: '按收盘时间排序',
          PROFIT: '按盈利排序'
        }
      },
      LABELS: {
        TICKET: '票',
        OPEN: '开盘',
        CLOSE: '收盘'
      },
      TABLE_HEADERS: {
        VOLUME: '成交量',
        SYMBOL: '符号',
        OPEN_PRICE: '开盘价',
        TP: 'TP',
        SL: 'SL',
        CLOSE_PRICE: '收盘价',
        PROFIT: '盈利',
        DURATION: '持续时间',
        SERIAL_NUMBER: '序号',
        TYPE: '类型',
        TICKET: '票',
        OPEN: '开盘',
        CLOSE: '收盘',
        VOLUME: '成交量',
        SYMBOL: '符号',
        OPEN_PRICE: '开盘价'
      }
    },
    DAILY_SUMMARY: {
      TITLE: '每日摘要',
      INFO_MESSAGE: '每日结果摘要按 CE(S)T 时间计算',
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
    SWIPE_MORE: '向下轻扫以查看更多'
  },
  FREE_TRIAL: {
    TITLE: '免费试用',
    TRADING_ACCOUNT_CURRENCY: '交易账户货币',
    TIPS: '使用这个机会感受我们的交易目标，无需承担任何风险。保持纪律并谨慎管理您的风险。我们的14天免费试用是Prop Trader Challenge的缩短版本，让您可以与我们一起练习交易。在账户中监控您的表现。',
    TRADING_ACCOUNT_CURRENCY_INFO: {
      title: '交易账户货币',
      message: '账户货币不能稍后更改。提款可以转换为任何货币，其中免费试用账户可用。'
    },
    ACCOUNT_BALANCE: '账户余额',
    ACCOUNT_BALANCE_INFO: {
      title: '账户余额',
      message: '为您的免费试用账户选择您首选的账户余额。'
    },
    ACCOUNT_TYPE: '账户类型',
    ACCOUNT_TYPE_INFO: {
      title: '账户类型',
      message:
        '在 VBS Basic（1:100 杠杆）和 VBS Pro（1:30 杠杆）之间选择。Pro 账户允许隔夜交易和新闻交易，杠杆更为保守。'
    },
    CURRENCY: {
      USD: 'USD',
      KR: 'KR',
      GBP: 'GBP'
    },
    ACCOUNT_TYPES: {
      BASIC: {
        NAME: 'V Basic',
        DETAIL: '(杠杆 1:100)'
      },
      PRO: {
        NAME: 'V Pro',
        DETAIL: '(杠杆 1:30)'
      }
    },
    PRO_INFO:
      '使用 VBS Pro 账户类型，您可以隔夜和周末持有交易。您还可以在新闻发布期间进行交易。Pro 账户类型的杠杆为 1:30。',
    INSTANT_PRO_INFO: '使用 VBS Pro 账户类型。Pro 账户类型的杠杆为 1:30。',
    BUTTON: {
      CONFIRM: '开始免费试用'
    },
    ESTIMATED_PRICE: {
      LABEL: '估计价格'
    },
    BUY_ONE_GET_ONE_FREE: '免费试用',
    PROMOTION_INFO: `{balance} USD VBS 免费试用版售价为 \${price}。此促销仅适用于尚未拥有活跃的 {balance2} USD VBS 免费试用版的客户`
  },
  ME: {
    WALLET_CARD: {
      TITLE: '钱包余额',
      BUTTONS: {
        WITHDRAW: '提取资金',
        DEPOSIT: '存款'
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
      TITLE: '支付',
      SUBTITLE: '准备请求您的支付？',
      DESCRIPTION: '请点击请求支付按钮，然后继续填写所需信息，我们的团队将联系您以进一步发展。',
      BUTTON: '请求支付'
    },
    TRANSACTION_LIST: {
      LABELS: {
        LOGIN: '登录:',
        TYPE: '类型',
        AMOUNT: '金额',
        STATE: '状态',
        CREATE_TIME: '创建时间:',
        BUTTONS: '证书',
        CERTIFICATE: {
          REWARD: '奖励',
          PRESENTED_TO: '授予给',
          YOUR_REWARD: '您的奖励',
          DATE: '日期'
        }
      },
      NO_DATA: '无数据'
    },
    BUTTONS: {
      CHECK: '检查',
      EDIT: '编辑',
      LOGOUT: '退出登录',
      DETAILS: '详情',
      MY_INFORMATION: '我的信息'
    },
    LOGOUT_DIALOG: {
      TITLE: '退出登录',
      MESSAGE: '您确定要退出吗？',
      CANCEL: '取消',
      CONFIRM: '确定'
    },
    PERSONAL_CENTER: {
      TITLE: '个人中心',
      INFORMATION: '信息',
      SECURITY: '安全管理',
      BANK: '银行',
      CONTACT: '联系我们',
      CONTACT_DESCRIPTION:
        'V Prop Trader 的全球多语言团队随时为您提供帮助和服务，以获得无与伦比的交易体验',
      IB_PROGRAM: 'IB 程序',
      SUPPORT_EMAIL: 'support@vproptrader.com',
      IB_PROGRAME: {
        TITLE: 'IB 程序',
        COMMISSION_TITLE: 'Prop Trader 合作伙伴',
        COMMISSION_SUBTITLE: '佣金结构',
        COMMISSION_CONTENT: '赚取高达 20% 的佣金，用于每次推荐努力！',
        JOIN_TITLE: '加入我们的联盟计划',
        JOIN_SUBTITLE: '实现您的潜力！',
        JOIN_DESCRIPTION: `通过我们的联盟计划帮助交易者缺乏资本或面临心理障碍，以释放他们的交易潜力！向他们传播我们的项目，并因他们而获得奖励。我们的联盟计划包含不同的级别和好处，您可以逐步达到。只需填写注册表单以开始，我们将联系讨论下一步和等待您作为我们的宝贵合作伙伴的机会。`,
        NOVEMBER_TITLE: `VEBSON 联盟 2024年11月 – 提高赌注！`,
        NOVEMBER_DESCRIPTION: `为了开始，我们正在将您的佣金提高 25% 用于 11月。不要错过这个有限的时机，以最大化您的收益！`,
        COMMISSION_LEVELS: {
          BRONZE: 'Bronze: 8% → Bronze +: 10%',
          SILVER: 'Silver: 10% → Silver +: 12.5%',
          GOLD: 'Gold: 15% → Gold +: 18.75%',
          PLATINUM: 'Platinum: 20% → Platinum +: 25%'
        },
        COMPETITION_TITLE: '性能竞赛',
        COMPETITION_SUBTITLE: '每个级别的前 3 名联盟成员奖励：',
        COMPETITION_REWARDS: {
          FIRST: '第1名: 1,080 FTMO 积分',
          SECOND: '第2名: 540 FTMO 积分',
          THIRD: '第3名: 345 FTMO 积分'
        },
        COMMISSION_CARDS: {
          BRONZE: {
            TITLE: 'BRONZE+',
            COMMISSION: '8%',
            MONTHLY: '每月所需佣金',
            AMOUNT: '€0',
            CHALLENGE: '免费 FTMO 挑战',
            CHALLENGE_VALUE: '—'
          },
          SILVER: {
            TITLE: 'SILVER+',
            COMMISSION: '10%',
            MONTHLY: '每月所需佣金',
            AMOUNT: '€1,000',
            CHALLENGE: '免费 FTMO 挑战',
            CHALLENGE_VALUE: '—'
          },
          GOLD: {
            TITLE: 'GOLD+',
            COMMISSION: '15%',
            MONTHLY: '每月所需佣金',
            AMOUNT: '€2,000',
            CHALLENGE: '免费 FTMO 挑战',
            CHALLENGE_VALUE: '$50,000'
          },
          PLATINUM: {
            TITLE: 'PLATINUM+',
            COMMISSION: '20%',
            MONTHLY: '每月所需佣金',
            AMOUNT: '€5,000',
            CHALLENGE: '免费 FTMO 挑战',
            CHALLENGE_VALUE: '$100,000'
          }
        },
        COMMISSIONS_LABEL: '佣金',
        REWARD_TITLE: '每推荐新交易者您将获得奖励',
        REWARD_DESCRIPTION:
          '我们将奖励您每推荐新和有机交易者通过您的独特链接。\n\n每次新和有机客户加入我们通过您的推荐链接将为您赚取非常慷慨的佣金从 8% 到 20% 他的/她的第一次付费V Prop Trader挑战价格。',
        LEVELS_TITLE: '不同的合作伙伴级别',
        LEVELS_DESCRIPTION:
          '我们的联盟计划现在包含 4 个级别，可以在每月基础上通过推荐新交易者来实现。每个奖励级别都有其特定条件。您推荐的交易者越多，您可以达到的级别越高。每个级别然后带来不同的佣金百分比范围从 8% 到 20%。',
        GET_STARTED_TITLE: '准备开始？',
        GET_STARTED_DESCRIPTION:
          '一旦您准备好了，填写注册表单以找到我们的联盟计划的注册表单。填写表格并将其发送给我们。我们将尽快联系讨论具体步骤和等待您作为我们的宝贵合作伙伴的机会。',
        REGISTER_BUTTON: '注册',
        REGISTER_DIALOG: {
          TITLE: '注册',
          FIRST_NAME: {
            LABEL: '名字',
            PLACEHOLDER: '名字'
          },
          LAST_NAME: {
            LABEL: '姓氏',
            PLACEHOLDER: '姓氏'
          },
          BUTTONS: {
            CONFIRM: '确定',
            CANCEL: '取消'
          },
          MESSAGES: {
            REQUIRED_FIELDS: '请填写所有必需的字段',
            SUBMIT_SUCCESS: '注册成功提交',
            SUBMIT_FAILED: '注册失败'
          }
        }
      },
      MY_TICKETS: {
        TITLE: '我的票',
        REQUEST_NUMBER: '请求编号',
        DESCRIPTION: '描述',
        REPLY_CONTENT: '回复内容',
        CREATE_TIME: '创建时间',
        ADD: '添加',
        ADD_TICKET: '添加票',
        ADD_TICKET_DESCRIPTION: '请输入您的描述',
        ADD_TICKET_CONFIRM: '确定',
        MESSAGES: {
          REQUIRED: {
            DESCRIPTION: '请输入描述'
          },
          SUCCESS: {
            CREATED: '票创建成功'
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
          PASSWORD_CHANGED: '密码更改成功'
        },
        ERROR: {
          REQUIRED: {
            PASSWORD: '请输入密码'
          },
          INVALID: {
            PASSWORD: '密码必须至少8个字符'
          },
          PASSWORD_MISMATCH: '密码不匹配',
          CHANGE_FAILED: '密码更改失败'
        }
      }
    },
    INFORMATION: {
      TITLE: '信息',
      BASIC_INFORMATION: '基本信息',
      ID_INFORMATION: 'ID信息',
      FIRST_NAME: '名字',
      LAST_NAME: '姓氏',
      GENDER: '性别',
      BIRTH_DAY: '生日',
      NATIONALITY: '国籍',
      AREA_CODE: '区域代码',
      PHONE_NUMBER: '电话号码',
      CARD_TYPE: '卡类型',
      ID_NUMBER: 'ID号',
      FRONT_IMAGE: '正面图像',
      REVERSE_IMAGE: '反面图像',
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
            BIRTH_DAY: '请选择生日',
            NATIONALITY: '请选择国籍',
            AREA_CODE: '请选择区域代码',
            PHONE_NUMBER: '请输入电话号码',
            CARD_TYPE: '请选择卡类型',
            ID_NUMBER: '请输入ID号',
            FRONT_IMAGE: '请上传正面图像',
            REVERSE_IMAGE: '请上传反面图像'
          },
          SAVE_FAILED: '信息保存失败'
        },
        NATIONALITY_RESTRICTION:
          '我们不向某些司法管辖区（如加拿大、马来西亚、罗马尼亚、新加坡、美国）和 FATF 和 EU/UN 制裁名单上的司法管辖区提供我们的服务。'
      }
    },
    BANK: {
      TITLE: '银行',
      ACCOUNT_TYPE: '账户类型',
      BANK_NAME: '银行名称',
      ACCOUNT_NUMBER: '账户号',
      ACCOUNT_NAME: '账户名称',
      DIGITAL_CURRENCY_ADDRESS: '数字货币地址',
      STATUS: '状态',
      ADD_BANK_BTN: '添加银行',
      MESSAGES: {
        SUCCESS: {
          BANK_ADDED: '银行添加成功',
          BANK_UPDATED: '银行更新成功'
        },
        ERROR: {
          ADD_FAILED: '银行添加失败',
          UPDATE_FAILED: '银行更新失败',
          UPDATE_STATE_FAILED: '银行状态更新失败',
          REQUIRED_FIELD: '请输入{field}'
        }
      },
      STATUS_TEXT: {
        ENABLE: '启用',
        DISABLE: '禁用'
      },
      DISABLE_CONFIRM: '您确定要禁用此银行账户吗？',
      DIALOG: {
        TITLE: '说明',
        CONFIRM: '确定',
        CANCEL: '取消'
      },
      ADD_BANK: {
        TITLE: '添加银行',
        ACCOUNT_TYPE: {
          LABEL: '账户类型',
          PLACEHOLDER: '请选择'
        },
        CURRENCY: {
          LABEL: '货币',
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
          LABEL: '账户号',
          PLACEHOLDER: '请输入'
        },
        ACCOUNT_NAME: {
          LABEL: '账户名称',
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
        CITY: {
          LABEL: '城市',
          PLACEHOLDER: '请输入城市'
        },
        MOBILE: {
          LABEL: '手机号',
          PLACEHOLDER: '请输入',
          HINT: '12位数字，以2541或2547开头',
          HINT_KES: '12位数字，以2541或2547开头',
          HINT_EGP: '11位数字，以01开头'
        },
        BANK_ACCOUNT_TYPE: {
          LABEL: '银行账户类型',
          PLACEHOLDER: '请选择'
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
      TITLE: '支付',
      DESCRIPTION: '使用此表格请求新的支付，我们将验证并与您联系以进一步发展',
      NOTE_TITLE: '交易账户',
      NOTE: '注意',
      NOTE_1: '所有交易必须关闭，包括待处理订单。',
      NOTE_2: '请等待至少 15 分钟，在关闭您最新的交易后请求支付。',
      NOTE_3: '最低金额用于可支付金额为 50。',
      NOTE_4: '在提款过程中无法交易。您可以在提款完成后继续交易。',
      TRADING_ACCOUNT: '交易账户',
      PROP_TRADER_ACCOUNT: 'Prop Trader 账户',
      CHOOSE_FUNDED_ACCOUNT_LOGIN_ID: '选择已入金账户登录ID',
      SELECT_ACCOUNT: '选择账户',
      AVAILABLE_CASH: '可用现金金额：',
      SUBMIT: '提交',
      MESSAGES: {
        SELECT_ACCOUNT: '请选择账户',
        SUCCESS: '请求提交成功',
        ERROR: '请求提交失败'
      },
      ACCOUNT_NOT_AVAILABLE: '此账户暂时不可用于支付',
      REASON: '原因',
      ACCOUNT_AVAILABLE: '此账户可用于支付',
      PAYOUT_NOT_AVAILABLE: {
        TITLE: '支付不可用',
        DESCRIPTION:
          '您尚未完成任何挑战，因此无法请求支付。<br/>立即开始挑战 — 一旦通过，您将解锁对真实利润支付的完整访问权限。',
        PRIMARY_BUTTON_TEXT: '开始挑战'
      }
    }
  },
  PROMOTIONS: {
    TITLE: '促销',
    PROMOTION: {
      TIME_LABEL: '活动时间:',
      DETAIL_TITLE: '详细信息',
      MONDAY: '周一',
      TUESDAY: '周二',
      WEDNESDAY: '周三',
      THURSDAY: '周四',
      FRIDAY: '周五',
      SATURDAY: '周六',
      SUNDAY: '周日'
    },
    DETAIL: {
      PARTICIPATE_BTN: '立即参与',
      RECEIVE_BTN: '领取',
      RECEIVE_SUCCESS: '领取成功',
      RECEIVE_SUCCESS_WITH_COUNTDOWN: '领取成功，{seconds}秒后将跳转至挑战页面',
      RECEIVE_FAILED: '领取失败，所有优惠券已领取或领取时间已过期'
    }
  },
  MY_BILLING: {
    TITLE: '我的账单',
    TABS: {
      ALL: '全部',
      WAITING: '等待',
      SUCCESS: '成功',
      FAIL: '失败'
    },
    LABELS: {
      PAY: '支付',
      PROP_TRADER_CHALLENGE: 'Prop Trader 挑战',
      ACCOUNT_SIZE: '账户规模',
      PROFORMA_NO: '形式编号',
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
      LOYALTY: '忠诚度优惠券',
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
      COUPON: '优惠券',
      NO_DATA: '无数据'
    },
    DESCRIPTION: {
      REFERRAL:
        '朋友优惠券，您可以邀请朋友，并且当您的朋友成功购买时，您和您的朋友将获得朋友优惠券。',
      LOYALTY:
        'V Prop Trader 将评估用户忠诚度并提供优惠券给平台忠诚用户。您可能会在以下情况下获得优惠券：挑战失败、在社交媒体或其他平台促销中给V Prop Trader好评。',
      VIP: 'VIP V Prop Trader V Prop Trader 战略合作伙伴推荐的客户将获得 VIP 独家优惠券。'
    },
    INVITE_QR_CODE: {
      INVITE_TEXT: '朋友，加入[[highlight]]V Prop Trader[[/highlight]]并购买即可获得2个免费账户',
      SCAN_QR_CODE: '1. 扫描二维码',
      REGISTER_AND_GET: '2. 注册并开始您的挑战',
      SAVE_THIS_PICTURE: '保存图片'
    }
  },
  NOTICE_BAR: {
    NO_MESSAGES: '没有推送消息',
    SUCCESS_WITHDRAW: '{userName} 成功提现 ${payoutAmount}'
  },
  // 入金记录相关文本
  DEPOSIT_RECORD: {
    TITLE: '入金记录',
    DATE_RANGE: {
      START_TIME: '开始时间',
      DEADLINE: '截止时间'
    },
    TABLE: {
      DATE: '日期',
      CURRENCY: '货币',
      AMOUNT: '金额',
      STATUS: '状态'
    },
    BUTTONS: {
      ADD: '添加'
    }
  },
  ADD_DEPOSIT_FUNDS: {
    TITLE: '添加存款资金',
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
        '一旦您完成转账，请完成以下表格并附上转账收据的屏幕截图或照片。请确保您的全名、账户号和转账金额在转账收据上清晰显示，以便我们处理您的转账。',
      BANK_NAME: '银行名称',
      ACCOUNT_TITLE: '账户标题',
      ACCOUNT_NUMBER: '账户号',
      TRANSFER_SCREENSHOT: '转账屏幕截图',
      UPLOAD_MORE: '上传更多',
      AMOUNT: '请输入金额',
      AMOUNT_PLACEHOLDER: '请输入',
      EXCHANGE_RATE: '当前汇率是',
      ACTUAL_AMOUNT: '转账成功后，您将收到',
      MINIMUM_AMOUNT: '最低转账金额是',
      SUBMIT: '提交',
      SUCCESS: '提交成功',
      CONFIRM:
        '一旦您成功完成挑战并赚取利润，您可以获得 80% 的交易利润以及挑战费用的全额退款。\n您确定要放弃这个机会吗？',
      ERRORS: {
        SCREENSHOT_REQUIRED: '请上传转账屏幕截图',
        AMOUNT_REQUIRED: '请输入金额',
        MINIMUM_AMOUNT: '{minAmount} 是最低转账金额',
        MAX_SCREENSHOTS: '您最多可以上传 3 个屏幕截图',
        SUBMIT_FAILED: '提交失败'
      }
    },
    VARIOUS_TRANSFER: {
      TITLE: '存款',
      HOW_TO_DEPOSIT: '如何存款',
      NOTICE_ITEMS: {
        STEP_1: '1. 完成以下表格并点击"提交"',
        STEP_2: '2. 您将重定向到新窗口',
        STEP_3: '3. 按照新窗口中的说明完成付款'
      },
      AMOUNT: {
        LABEL: '请输入金额',
        PLACEHOLDER: '最低存款金额为 {minAmount} USD'
      },
      EXCHANGE_RATE: '汇率',
      REAL_AMOUNT: '实际金额',
      REAL_AMOUNT_SUFFIX: 'USDT-TRC20',
      SUBMIT: '提交',
      ERRORS: {
        AMOUNT_REQUIRED: '请输入金额',
        MINIMUM_AMOUNT: '最低存款金额为 {minAmount} USD'
      },
      SUCCESS: '提交成功',
      FAILED: '提交失败'
    }
  },
  // 出金记录相关文本
  WITHDRAW_RECORD: {
    TITLE: '出金记录',
    DATE_RANGE: {
      START_TIME: '开始时间',
      DEADLINE: '截止时间'
    },
    TABLE: {
      DATE: '日期',
      ACCOUNT_NO: '账户号',
      AMOUNT: '金额',
      STATUS: '状态',
      USDT_ADDRESS: 'USDT地址'
    },
    BUTTONS: {
      ADD: '添加'
    }
  },
  ADD_WITHDRAW_FUNDS: {
    TITLE: '添加出金资金',
    ACCOUNT: {
      LABEL: '账户',
      PLACEHOLDER: '请选择账户'
    },
    AMOUNT: {
      LABEL: '请输入金额',
      PLACEHOLDER: '请输入出金金额'
    },
    EXCHANGE_RATE: '汇率',
    REAL_AMOUNT: '实际金额',
    REAL_AMOUNT_SUFFIX: 'USDT-TRC20',
    WITHDRAW_FEE: '固定提现费用 ${withdrawFee} 将适用于每次提现交易。请在发送前确认提现金额。',
    SUBMIT: '提交',
    SUCCESS: '出金请求提交成功',
    FAILED: '出金请求失败',
    ERRORS: {
      AMOUNT_REQUIRED: '请输入金额',
      MINIMUM_AMOUNT: `最低出金金额为 {minAmount} USD`,
      PLEASE_SELECT_CURRENCY: '请选择货币'
    }
  },
  FAQ: {
    TITLE: '常见问题',
    SEARCH_PLACEHOLDER: '请输入您的问题',
    CHAT: '在线聊天',
    MY_TICKET: '我的工单'
  },
  // 网络状态相关文本
  NETWORK: {
    MESSAGE: {
      ONLINE: '网络连接已恢复',
      OFFLINE: '网络连接丢失，一些功能可能不可用',
      OFFLINE_LIMITED: '您当前处于离线状态，一些功能受限',
      REDIRECT_HOME: '网络连接丢失，重定向到主页',
      OPERATION_FAILED: '网络连接丢失，操作无法完成',
      CHECK_SETTINGS: '网络连接错误，请检查您的网络设置',
      REQUEST_FAILED: '网络连接错误，请求失败',
      SLOW: '网络缓慢，请等待...',
      TIMEOUT: '网络超时，请重试',
      CHUNK_LOAD_FAILED: '加载资源失败，请检查您的网络',
      RETRY: '重试',
      TIMEOUT: '网络超时，请重试'
    }
  },
  AD: {
    DOWNLOAD_APP_CONTENT:
      '使用我们的移动应用程序获得最佳交易体验。立即下载以获得增强的功能和无缝交易。',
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
      TITLE: 'Prop Trader',
      DESC: 'Prop Trader 是一个外汇交易评估平台，具有 [[highlight]] 最低参与资金在世界 [[/highlight]]，帮助交易者通过评估挑战获得资金账户。',
      NEXT_BTN: '下一步',
      LI01: '奖励高达 80% 的模拟利润',
      LI02: '可退款费用',
      LI03: '性能教练课程',
      LI04: '所有 - 交易工具和服务'
    },
    STEP02: {
      TITLE: '轻松参与',
      DESC: '用户只需支付最低挑战费用 [[highlight]]$19.8, 这比其他交易平台具有更低门槛，不需要任何资本损失[[/highlight]]',
      NEXT_BTN: '下一步',
      DESC1: '这些包括 – 利润目标，最大每日损失，最大损失，最小交易天数',
      CARD_STEP_01: '步骤 01',
      CARD_STEP_01_TITLE: '挑战阶段',
      CARD_STEP_LI_01: '利润目标 10%',
      CARD_STEP_LI_02: '最大损失 10%',
      CARD_STEP_LI_03: '最大每日损失 5%',
      CARD_STEP_LI_04: '最小交易天数 4',
      CARD_STEP_02: '步骤 02',
      CARD_STEP_02_TITLE: '评估阶段',
      CARD_STEP_02_LI_01: '利润目标 5%'
    },
    STEP03: {
      TITLE: '高通过率',
      DESC: '[[highlight]]80%[[/highlight]] 的交易者通过第二阶段挑战获得 [[highlight]]高达 $200,000[[/highlight]] 的资金。',
      NEXT_BTN: '下一步',
      BTN: '开始',
      CARD_STEP_03: '步骤 03',
      CARD_TITLE: '成为 Prop Trader',
      CARD_LI_01: '无利润目标',
      CARD_LI_02: '最大损失 10%',
      CARD_LI_03: '最大每日损失 5%',
      CARD_LI_04: '获取退款'
    },
    STEP04: {
      TITLE: '便捷支付选项',
      DESC: '所有支付可以通过 Rise 进行，支持多达 4 种支付方式，[[highlight]]Easypaisa, JazzCash, USDT, 本地银行转账[[/highlight]]',
      NEXT_BTN: '下一步'
    },
    STEP05: {
      TITLE: '用户高度认可',
      DESC: '加入超过 [[highlight]]100,000[[/highlight]] 名交易者的选择。',
      APPLY_BTN: '立即申请'
    }
  },
  MENU: {
    HOME: '首页',
    LANGUAGE: '语言',
    BILLING: '账单',
    ACCOUNT: '账户',
    PERSONAL: '个人中心',
    ACADEMY: '学院',
    LEADERBOARD: '排行榜',
    FAQ: '常见问题',
    CHAT: '聊天',
    PROMOTIONS: '促销活动',
    LOGOUT: '退出登录',
    FREE_TRIAL: '免费试用',
    AFFILIATE: '合作伙伴',
    ABOUT_US: '关于我们',
    DOWNLOAD: '下载'
  },
  HOME: {
    BANNER: {
      TITLE: '您的技能.大利润',
      DESC: '掌握您的交易技能以获得高达 $200,000 的账户和高达 80% 的模拟利润。无需本金。使用我们的资金进行交易。',
      TRADERS: '交易者',
      REVIEWS: '评论',
      ACHIEVABLE: '可实现',
      PROFIT_TARGET: '利润目标',
      HIGH_SUCCESS: '高成功率',
      UP_TO: '高达',
      SIMULATED_FUNDS: '模拟资金',
      START_FROM: '从只有',
      START_FROM_ONLY: '从只有 $19.8',
      VEBSON_LTD: 'V Prop Trader Ltd',
      REVIEWS70_GREAT: '评论70 Great',
      JOIN_TRADERS_COUNT: '加入100,000+交易者',
      NORMAL_TEXT: '您的技能',
      BOLD_TEXT: ',大利润',
      SUBTITLE: '我们资助您这样的交易者，利用您的技能赚取大利润',
      AFFILIATE: {
        TITLE: '加入合作伙伴计划',
        SUBTITLE: '赚取高达20%',
        LEARN_MORE_BTN: '了解更多'
      },
      FREE_2000: {
        TITLE_LINE1: '获取一个免费的$2000',
        TITLE_LINE2: '挑战账户',
        SUBTITLE: '仅在您成功时支付',
        CLAIM_NOW_BTN: '立即领取'
      },
      BUY1GET1: {
        TITLE_PART1: '买1',
        TITLE_PART2: '送1',
        SUBTITLE_LINE1: '适用于$2K至$50K的挑战',
        SUBTITLE_LINE2: '5月12日 - 6月15日',
        GET_IT_BTN: '立即获取'
      },
      SERVICE: {
        TITLE: '联系您的客户经理获取$1K免费账户',
        BUTTON: '联系客户经理'
      },
      FREE_1000: {
        TITLE_LINE1: '免费$1000',
        TITLE_LINE2: '资金账户',
        SUBTITLE: '仅限新客户',
        CHALLENGE_NOW: '立即挑战'
      },
      FUNDED2000: {
        TITLE_LINE1: '仅需$9.99',
        TITLE_LINE2: '获取$2000',
        TITLE_LINE3: '资金账户!',
        SUBTITLE: '仅限一次性使用',
        CHALLENGE_NOW: '立即挑战'
      },
      SERVICE: {
        TITLE: '联系您的客户经理获取$1K免费账户',
        BUTTON: '联系客户经理',
        PROMOTION_MAIN_TITLE: '兑换免费<br /><span class="highlight">$ 1K</span> 挑战',
        PROMOTION_SUBTITLE: '立即联系您的客户经理！',
        PROMOTION_BUTTON: '开始吧！'
      },
      FREE_1000: {
        TITLE_LINE1: '免费$1000',
        TITLE_LINE2: '资金账户',
        SUBTITLE: '仅限新客户',
        CHALLENGE_NOW: '立即挑战',
        PROMOTION_TITLE: '免费 <span class="highlight">$1000</span><br />资金账户<br />为所有人',
        PROMOTION_BUTTON: '开始吧！'
      },
      STAR_FROM: {
        TITLE_LINE1: '从$9.99起',
        TITLE_LINE2: '全球最低价!',
        CHALLENGE_NOW: '立即挑战',
        PROMOTION_GLOBAL_DEAL: '全球优惠',
        PROMOTION_CHALLENGE_TITLE: '挑战',
        PROMOTION_PRICE_TAG: '仅需 <span class="price-tag-number">$ 9.99 !</span>',
        PROMOTION_BUTTON: '开始吧！'
      },
      PROMOTIONS_OFF: {
        TITLE: '[[large]]最大促销[[/large]]</br>所有挑战赛</br>高达[[large]]50%折扣[[/large]]',
        DESC: '仅限100个名额',
        BUTTON: '立即加入'
      },
      EXTRA_OFF50: {
        TITLE: '高达 <span class="highlight">50%</span> 折扣 +<br />额外优惠<br />使用优惠券',
        BUTTON: '开始吧！'
      }
    },
    ACCOUNTSIZE: {
      TITLE: '选择您的账户规模',
      CHALLENGE2: '2 阶段挑战',
      CHALLENGE2_TITLE: '2-步评估流程',
      CHALLENGE1: '1 阶段挑战',
      CHALLENGE1_TITLE: '1-步评估流程',
      FREE: '免费试用',
      FREE_TITLE: '挑战的缩短版本',
      DESC2:
        '我们根据某些交易目标设计了 2 步评估流程。这些包括 – 利润目标，最大每日损失，最大损失，最小交易天数',
      DESC1:
        '1 阶段挑战是一个简单的模型，旨在帮助交易者通过清晰的规则和最小的障碍实现资金账户状态。该程序强调纪律和一致性，为交易者提供成功工具。',
      DESC_FREE:
        '我们提供免费试用账户，这是挑战的缩短版本。免费试用的目的是为我们的新客户服务，看看它是如何工作的，并评估他们的交易技能，看看他们是否有能力通过挑战和验证。',
      START: '开始',
      CHALLENGE_NOW: '立即挑战',
      STEP: '步骤',
      FINAL: '最终阶段',
      TRADING_CONDITION: '交易条件',
      CHALLENGE: '挑战',
      TOAST: '功能仍在改进中',
      CHAT: '实时聊天',
      // 新增的翻译
      CHOOSE_YOUR_ACCOUNT_SIZE: '选择您的账户规模',
      INSTANT: '即时',
      ONE_STEP: '1 步',
      TWO_STEP: '2 步',
      CLIMBER: '攀登者',
      ONE_PHASE: '1阶段挑战',
      TWO_PHASE: '2阶段挑战',
      VBS_BASIC: 'V 基础版',
      VBS_PRO: 'V 专业版',
      LEVERAGE_1_100: '杠杆 1:100',
      LEVERAGE_1_30: '杠杆 1:30',
      OVERNIGHT_WEEKEND: '隔夜和周末',
      DURING_NEWS_RELEASES: '新闻发布期间',
      CHALLENGE_PHASE: '挑战阶段',
      EVALUATION_PHASE: '评估阶段',
      PROP_TRADER: 'Prop交易员',
      FEES: '费用',
      PROFIT_TARGET: '利润目标',
      MAX_DAILY_LOSS: '最大每日损失',
      MAX_TOTAL_LOSS: '最大总损失',
      MIN_TRADING_DAYS: '最小交易天数',
      CONSISTENCY_REWARDS: '一致性奖励',
      REWARD_CYCLES: '奖励周期',
      TOTAL_PERIOD: '总交易周期',
      START_CHALLENGE: '开始挑战',
      BUY_CHALLENGE: '购买挑战',
      FOR_ACCOUNT: '{balance} 账户',
      BUY_ONE_GET_ONE_FREE: '买1送1',
      AVAILABLE_COUPON: '可用优惠券',
      PRICE_DESCRIPTION: '价格说明',
      PAY_FIRST_CHALLENGE: '仅需支付 {price} 即可参加第一阶段挑战。',
      PAY_AFTER_PASSING_STEP1: '通过第一阶段后再付款',
      PAY_ONLY_AFTER_PASSING_STEP1_SHORT: '通过第一阶段后再付款',
      PAY_AFTER_PASSING_STEP1_DETAIL: '通过第一阶段后，您可以支付 {price} 参加第二阶段挑战。'
    },
    GLOBAL_EARNINGS: {
      TITLE: '全球交易者收益',
      PAYOUT_CERTIFICATE: '支付证书',
      TRADER_INFO: '交易者信息',
      TRADER_NAME: '交易者姓名',
      TRADER_COUNTRY: '交易者国家'
    },
    WHY_CHOOSE_US: {
      TITLE: '为什么选择V Prop Trader？',
      TRUSTPILOT: 'Trustpilot',
      CUMULATIVE_REVENUE: '累计收入',
      TOP_EARNING_TRADER: '顶级盈利交易者',
      VEBSON_USERS: 'V Prop Trader用户',
      COUNTRIES_WORLDWIDE: '全球国家',
      HIGH_SUCCESS_RATE: '高成功率',
      RESET_ACCOUNT_RATE: '重置账户'
    },
    TRADER_TESTIMONIALS: {
      TITLE: '我们的交易者怎么说',
      PAYOUT: '支付: ${amount}'
    },
    COMMUNITY_REVIEWS: {
      TITLE: '听听我们社区的声音',
      TRUSTPILOT: 'Trustpilot',
      RATING_SCORE: '{score}/5 {count}条评论',
      RATING: '评分 { rating } / 5 基于',
      READ_MORE: '阅读更多',
      READ_LESS: '阅读更少'
    },
    TRADING_PLATFORMS: {
      TITLE: '最佳交易平台',
      SUBTITLE: '在所有主流交易平台上助力您的成功'
    },
    TRADING_PLATFORMS: {
      TITLE: '最佳交易平台',
      SUBTITLE: '在所有主要交易平台上助力您的成功'
    },
    CONTACT: {
      TITLE: '联系我们',
      REGISTERED_ADDRESS: '注册地址',
      COMPANY_NAME: '公司名称'
    },
    TERMS: {
      PLEASE_CHECK: '请查看',
      TERMS_OF_USE: '使用条款',
      FOR_DETAILED_INFO: '获取详细信息',
      TITLE: '完全模拟环境中的使用条款',
      instantMessageTitle1: '1. 纪律与一致性',
      instantMessageContent1:
        '1.1 一切都与纪律和一致性有关<br/>无需匆忙 - 罗马不是一天建成的。您有充足的时间稳步交易和成长。动态且一致的交易是长期成功的关键<br/>',
      instantMessageTitle2: '2. 交易行为与规则',
      instantMessageContent2:
        '2.1 我们提供即时账户，让您直接成为专业交易员。若违反本节任何规则，所有未平仓头寸将被关闭，账户终止，且丧失所有奖励权利<br/><br/>2.2 最大单日亏损限制(3%)<br/>您的单日亏损不得超过起始资金的3%。包括已平仓交易和当前浮动亏损。计算公式为：<br/>当日亏损 = 当日已平仓头寸结果 + 未平仓头寸结果<br/><br/>2.3 最大累计亏损限制(5%)<br/>账户净值任何时候都不得低于初始资金的95%。此限制包含佣金和隔夜利息。触及将自动取消资格<br/><br/>2.4 周末持仓与新闻交易限制<br/>在Zero Master账户上，您不得在周末或重大新闻期间持有头寸。受影响货币对在预定高影响新闻前后10分钟(共20分钟窗口期)内不得开仓或持仓。新闻来源：FXStreet日历<br/><br/>2.5 交易策略限制<br/>您可以在合理范围内自由交易。但以下行为严格禁止：<br/><br/>• 缺口交易<br/>• 高频交易<br/>• 服务器轰炸<br/>• 延迟套利<br/>• 对冲与套利策略<br/>• 点差剥头皮<br/>• 跟单交易<br/>• 第三方管理服务<br/><br/>仅允许使用第三方EA进行交易或风险管理。其他用途将导致奖励取消和账户终止<br/><br/>2.6 一致性分数要求(15%)<br/>单日最高盈利不得超过总利润的15%。若超过此限制，<br/>您可继续交易直至达到一致性要求。<br/><br/>2.7 单笔交易最大风险限制(1%)<br/>浮动亏损任何时候都不得超过账户规模的1%。违反此规则<br/>将导致账户终止。<br/><br/>2.8 每30天周期至少7个盈利日<br/>每个30天周期(从首笔交易算起)须包含至少7个盈利日，<br/>且每个盈利日至少实现0.25%收益。若未达标，<br/>您的账户将被视为违规。',
      instantMessageTitle3: '3. 账户凭证',
      instantMessageContent3:
        '3.1 购买评估后您将立即收到登录凭证。请勿修改凭证，否则将导致账户暂停<br/><br/>3.2 交易者必须独立交易。禁止使用信号提供者、跟单系统或管理服务。我们密切监控所有账户并保留对违规账户的暂停权利',
      instantMessageTitle4: '4. 奖励',
      instantMessageContent4:
        '4.1 双周支付95%利润分成<br/>在满足以下所有条件后，您可在首笔交易14天后申请奖励：<br/><br/>• 4.1.1 达到15%一致性分数(见规则2.6)<br/>• 4.1.2 前3%利润留作安全垫<br/>• 4.1.3 最大亏损不超过最大盈利。若超过需继续交易直至调整达标<br/><br/>',
      instantMessageTitle5: '5. 退款政策',
      instantMessageContent5: '5.1 所有评估费用不予退还<br/>',
      instantMessageTitle6: '6. IP地址监控',
      instantMessageContent6:
        '6.1 您可以在全球任何地方交易。但我们会监控IP活动以确保使用模式正常合理<br/>6.2 若检测到可疑IP变更，我们可能要求位置验证，包括：<br/><br/>• 登机牌/机票<br/>• 护照盖章<br/>• 当前位置实时视频验证<br/><br/>此举为保护账户安全<br/>需要帮助？<br/>请联系：',
      step1MessageTitle1: "1. It's All About Discipline And Consistency.",
      step1MessageContent1:
        "No need to rush, you don't build a life in a day. There is plenty of time to pass the evaluation successfully, being dynamic is crucial.<br/>",

      step1MessageTitle2: '2. Trading Behaviour and Rules',
      step1MessageContent2: `We offer a 1-Step Evaluation course which is based on Challenge Phase, which you need to pass to become a Prop trader aka funded trader. It's crucial that you have a dynamic trading system & risk management profile to pass the evaluation course.<br/><br/>In the event of a breach of any of the rules referred to in this section, all positions on the platform shall be closed immediately, the Customer's Account will be closed and the right to any reward will be revoked.<br/><br/>
        2.1. The Challenge Phase (Phase I)<br/>
        The Challenge phase is to test your trading skills while defining yourself as a trader. During the student phase, you must achieve a profit target of 10% without breaching any other rule and have 4 minimum trading days.
        <br/><br/>
        2.2. 4% Maximum Daily Loss Limit<br/>
        This rule can also be called "trader's daily stop-loss". According to our rules, this is set as 4% from the initial account balance. The rule says that at any moment of the day [CE(S)T = Central European (Summer) Time], the result of all closed positions in sum with the currently open floating P/Ls (profits/losses) must not hit the determined daily loss limit. The counting formula:
        <br/>
        Current daily loss = results of closed positions of this day + result of open positions.<br/>
        <br/><br/>
        2.3. 6% Maximum Loss Limit<br/>
        The Maximum Loss Limit is the amount the equity or balance can't go below. This rule is set to 6% of the initial account size. For example, if the trader has a $100.000 account and the Maximum Loss Limit is 6%, the equity or balance can't go below $94.000 at any moment.
        <br/><br/>
        2.4. The Pro Account allows trading during high-impact news events and supports overnight and weekend holding — perfect for experienced traders who need greater flexibility.
        <br/>
        In contrast, the Basic Account restricts news-time trading and does not permit overnight or weekend positions, offering a more conservative risk framework for beginners.
        <br/><br/>
        2.4.1. During the Evaluation<br/>
        You are allowed to hold trades over the weekend and trade during the news in the evaluation stage.
        <br/><br/>
        2.4.2. During the Funded<br/>
        The Pro Account allows news-time trading, overnight, and weekend holding.<br/>
        The Basic Account does not support these features
        <br/><br/>
        2.5. Trading Strategy<br/>
        Trade the way you want. Use an "EA", hold during news, hold trades over the weekend and trade lot sizes as big as the leverage allows for as long as it is not: Gap trading, high frequency trading, server spamming, latency arbitrage, toxic trading flow, hedging, long short arbitrage, reverse arbitrage, tick scalping, server execution, opposite account trading, which are all prohibited. Also, copy trading or account management by a third-party vendor is prohibited. Such activities with V Prop Trader will result in account termination. This will lead to a denial of the evaluation or reward and closure of the account.
        <br/><br/>
        Remember! YOUR IDEAS, OUR RISK. YOU CANNOT CHEAT YOUR WAY IN.`,

      step1MessageTitle3: '3. Account Credentials',
      step1MessageContent3:
        'Once the evaluation program is purchased the trader will receive the login credentials immediately, changing the account credentials is prohibited under any circumstances, if a trader changes the credentials the account will be suspended. V Prop Trader is constantly looking for skillful traders to grow with over the long run, it is crucial to be the trader, YOUR IDEAS OUR RISK. A trader cannot use signal bots, trade management services, or trade copiers. V Prop Trader is constantly monitoring the activities of traders, and a breach of any rule will result in account suspension.<br/>',

      step1MessageTitle4: '4. Rewards',
      step1MessageContent4:
        '4.1. Bi-Weekly Reward + 80% Reward Split<br/><br/>A trader is eligible to request a reward after 14 days from the first executed trade on the Prop Trader Account, with a 80% reward split<br/>',

      step1MessageTitle5: '5. Refunds',
      step1MessageContent5:
        'your fee will be reimbursed to you when you successfully pass the Prop Trader Challenge with the first Reward withdrawal on your Prop Trader Account.<br/>',

      step1MessageTitle6: '6. IP Address',
      step1MessageContent6:
        'You are free to travel and access your Prop Trader account from anywhere. Using the same IP address is not a necessity. However, for the integrity of our platform, we do monitor IP activity to ensure that any changes follow a consistent and realistic pattern.<br/><br/>If our Team detects an unrealistic change in your IP activity, they may reach out to you for verification purposes. In such cases, you may be asked to provide supporting documentation to confirm your location. Acceptable forms of proof may include<br/><br/>A plane ticket or boarding pass indicating your travel details.<br/>A passport stamp showing entry into the new region.<br/>A live video demonstrating your presence at the new location.<br/>This verification process is designed to safeguard your account and ensure that only authorized individuals have access.',
      step2MessageTitle1: "1. It's All About Discipline And Consistency.",
      step2MessageContent1:
        "No need to rush, you don't build a life in a day. There is plenty of time to pass the evaluation successfully, being dynamic is crucial.<br/>",

      step2MessageTitle2: '2. Trading Behaviour and Rules',
      step2MessageContent2: `We offer a 2-Step Evaluation course which is based on two phases, Challenge and Evaluation, which you need to pass to become a prop trader aka funded trader. It's crucial that you have a dynamic trading system & risk management profile to pass the evaluation phase.<br/><br/>In the event of a breach of any of the rules referred to in this section, all positions on the platform shall be closed immediately, the Customer's Account will be closed and the right to any reward will be revoked.<br/><br/>
              2.1. The Challenge Phase (Phase I)<br/>
      The challenge phase is to test your trading skills while defining yourself as a trader. During the student phase, you must achieve a profit target of 10% without breaching any other rule and have 4 minimum trading days.
      <br/><br/>
      2.2. The Evaluation Phase (Phase II)<br/>
      The practitioner phase is just to confirm the results and outcomes of the student phase. During the practitioner phase, you must achieve a profit target of 5% without breaching any other rule and have 4 minimum trading days.
      <br/><br/>
      2.3. 5% Maximum Daily Loss Limit<br/>
      This rule can also be called "trader's daily stop-loss". According to our rules, this is set as 5% from the initial account balance. The rule says that at any moment of the day [CE(S)T = Central European (Summer) Time], the result of all closed positions in sum with the currently open floating P/Ls (profits/losses) must not hit the determined daily loss limit. The counting formula:
      <br/> 
      Current daily loss = results of closed positions of this day + result of open positions.
      <br/><br/>
      2.4. 10% Maximum Loss Limit<br/>
      The Maximum Loss Limit is the amount the equity or balance can't go below. This rule is set to 10% of the initial account size. For example, if the trader has a $100.000 account and the Maximum Loss Limit is 10%, the equity or balance can't go below $90.000 at any moment.
      <br/><br/>
      2.5.The Pro Account allows trading during high-impact news events and supports overnight and weekend holding — perfect for experienced traders who need greater flexibility.
            <br/>
      In contrast, the Basic Account restricts news-time trading and does not permit overnight or weekend positions, offering a more conservative risk framework for beginners.
      <br/><br/>
      2.5.1. During the Challenge and Evaluation Phase<br/>
      You are allowed to hold trades over the weekend and trade during the news in the evaluation stage.
      <br/><br/>
      2.5.2. During the Funded<br/>
      The Pro Account allows news-time trading, overnight, and weekend holding.<br/>
      The Basic Account does not support these features.<br/>
      We do not support purposely trading news and it will lead to a termination.
      <br/><br/>
      2.6. Trading Strategy<br/>
      Trade the way you want. Use an "EA", hold during news, hold trades over the weekend and trade lot sizes as big as the leverage allows for as long as it is not: Gap trading, high frequency trading, server spamming, latency arbitrage, toxic trading flow, hedging, long short arbitrage, reverse arbitrage, tick scalping, server execution, opposite account trading, which are all prohibited. Also, copy trading or account management by a third-party vendor is prohibited. Such activities with V Prop Trader will result in account termination. This will lead to a denial of the evaluation or reward and closure of the account.
      <br/><br/>
      Remember! YOUR IDEAS, OUR RISK. YOU CANNOT CHEAT YOUR WAY IN.
        `,

      step2MessageTitle3: '3. Account Credentials',
      step2MessageContent3:
        'Once the evaluation program is purchased the trader will receive the login credentials immediately, changing the account credentials is prohibited under any circumstances, if a trader changes the credentials the account will be suspended. V Prop Trader is constantly looking for skillful traders to grow with over the long run, it is crucial to be the trader, YOUR IDEAS OUR RISK. A trader cannot use signal bots, trade management services, or trade copiers. V Prop Trader is constantly monitoring the activities of traders, and a breach of any rule will result in account suspension.<br/>',

      step2MessageTitle4: '4. Rewards',
      step2MessageContent4:
        '4.1. Bi-Weekly Reward + 80% Reward Split<br/><br/>A trader is eligible to request a reward after 14 days from the first executed trade on the Prop Trader Account, with a 80% reward split<br/>',

      step2MessageTitle5: '5. Refunds',
      step2MessageContent5:
        'your fee will be reimbursed to you when you successfully pass the Prop Trader Challenge with the first Reward withdrawal on your Prop Trader Account.<br/>',

      step2MessageTitle6: '6. IP Address',
      step2MessageContent6:
        'You are free to travel and access your Prop Trader account from anywhere. Using the same IP address is not a necessity. However, for the integrity of our platform, we do monitor IP activity to ensure that any changes follow a consistent and realistic pattern.<br/><br/>If our Team detects an unrealistic change in your IP activity, they may reach out to you for verification purposes. In such cases, you may be asked to provide supporting documentation to confirm your location. Acceptable forms of proof may include<br/><br/>A plane ticket or boarding pass indicating your travel details.<br/>A passport stamp showing entry into the new region.<br/>A live video demonstrating your presence at the new location.<br/>This verification process is designed to safeguard your account and ensure that only authorized individuals have access.'
    },
    FREE1K: {
      FREE1K: 'Terms & Conditions – $1000 Prop Trader Challenge',
      free1kMessageTitle1: '1. Promotion Overview',
      free1kMessageContent1: `VProp Trader is launching a special Prop Trader Challenge where eligible participants will 
receive a <b>$1,000 challenge account</b>. This is a <b>2-step challenge</b>, and the promotion is limited 
in availability. All participants must comply with the terms and conditions outlined below`,
      free1kMessageTitle2: '2. Eligibility',
      free1kMessageContent2: `• This promotion is available to new customers who have completed <b>KYC verification</b>.<br/>
• <b>Each person is allowed to participate only once</b>.<br/>
• KYC must be completed <b>before</b> account activation.<br/>
• Any attempt to bypass this using multiple accounts or devices will result in <b>disqualification</b>.`,
      free1kMessageTitle3: '3. Device and IP Policy',
      free1kMessageContent3: `To ensure fairness and platform integrity:<br/><br/>
• <b>Each device can register only one account</b>.<br/>
• The same device must not be linked to any other user.<br/>
• Login IP and MT5 server IP must be unique and not associated with other 
participants.<br/>
• The IP address used to claim the o2er must match the IP used to access MT5. If  there is a discrepancy, users may be required to provide valid travel  documentation or video proof of their current location for verification purposes.<br/>
• If a device or IP is detected to be shared, <b>the account will be disqualified</b> and 
<b>withdrawals will be denied</b>.`,
      free1kMessageTitle4: '4. Challenge Period',
      free1kMessageContent4: `• The account is valid for <b>30 calendar days</b> starting from the time it is issued.<br/>
• Within these 30 days, the user must <b>complete the challenge and initiate a 
withdrawal</b>.<br/>
• If no withdrawal is initiated within 30 days, the challenge <b>automatically fails</b>.<br/>`,
      free1kMessageTitle5: '5. Withdrawal Rules',
      free1kMessageContent5: `• <b>Withdrawals can only be made once</b>.<br/>
• The <b>maximum withdrawal amount is $20</b>.<br/>
• Withdrawal can be initiated only when profits exceed <b>$50</b>.<br/>
• Withdrawal method: <b>Bank transfer only</b>.<br/>
• Withdrawals via USDT or any other cryptocurrency are <b>not supported</b>.<br/>
• After a withdrawal is made, the challenge is considered <b>complete and closed</b>.<br/>
• Any withdrawal attempts that violate the terms will be <b>denied</b>.<br/>`,
      free1kMessageTitle6: '6. General Terms & Conditions',
      free1kMessageContent6: `• KYC is mandatory before receiving the challenge account.<br/>
• Account size for this promotion is <b>$1,000</b>.<br/>
• This is a <b>2-Step Evaluation Challenge</b>.<br/>
• VProp Trader reserves the right to <b>modify, suspend, or cancel</b> the promotion at any 
time.<br/>
• Any <b>fraudulent behavior or policy violation</b> will result in disqualification.<br/>
• All decisions made by VProp Trader are <b>final and binding</b>.`
    }
  },
  TRADING_CONDITION: {
    VEBSON_PROP_CHALLENGE: 'Prop Trader 挑战',
    TRADING_CONDITION: '交易条件',
    ACCOUNT_BALANCE: '账户余额（USD）',
    STEP_01: '步骤 01',
    STEP_02: '步骤 02',
    STEP_03: '步骤 03',
    FEES: '费用',
    PROFIT_TARGET: '利润目标',
    MAX_DAILY_LOSS: '最大每日损失',
    MAX_TOTAL_LOSS: '最大总损失',
    MIN_TRADING_DAYS: '最小交易天数',
    TOTAL_TRADING_PERIOD: '总交易周期',
    CHALLENGE: '挑战'
  },
  STEP: {
    TITLE: 'Prop Trader 挑战如何运作',
    DESC: '成功通过挑战阶段和评估阶段成为 Prop Trader。',
    DESC_PHASE_ONE: '成功通过挑战阶段成为 Prop Trader。',
    STEP: '步骤 0',
    STEP_01: {
      PROFIT_TARGET: '利润目标 {percent}',
      MAX_LOSS: '最大损失 {percent}',
      MAX_DAILY_LOSS: '最大每日损失 {percent}',
      MIN_TRADING_DAYS: '最小交易天数 {days}'
    },
    STEP_02: {
      PROFIT_TARGET: '利润目标 {percent}',
      MAX_LOSS: '最大损失 {percent}',
      MAX_DAILY_LOSS: '最大每日损失 {percent}',
      MIN_TRADING_DAYS: '最小交易天数 {days}'
    },
    STEP_03: {
      PROFIT_TARGET: '无利润目标',
      MAX_LOSS: '最大损失 {percent}',
      MAX_DAILY_LOSS: '最大每日损失 {percent}',
      MIN_TRADING_DAYS: '获取退款'
    },

    CHALLENGE_PHASE: '挑战阶段',
    CHALLENGE_PHASE_DESC:
      'V Prop Trader 挑战赛旨在教育交易者并帮助他们掌握有效的交易习惯。参与者通过遵守我们基于基本风险管理原则的交易目标来展示他们的技能。成功完成 V Prop Trader 挑战赛后，交易者晋级到评估阶段。',
    EVALUATION_PHASE: '评估阶段',
    EVALUATION_PHASE_DESC:
      '评估阶段确认交易者在 V Prop Trader 挑战赛中展示的技能。在这个阶段，交易目标被简化，盈利目标减半，而最大亏损规则保持不变。成功完成后，交易者将被认可为 Prop Traders。',
    BECOME_PROP_TRADER: '成为 Prop Trader',
    BECOME_PROP_TRADER_DESC:
      '通过成功完成两个阶段，交易者展示了他们的交易技能。作为 Prop Trader，他们被授予资金交易账户的访问权限，允许他们进行交易并赚取利润。此外，Prop Traders 有资格获得挑战阶段支付的费用的退款。',
    BECOME_PROP_TRADER_DESC_PHASE_ONE:
      '通过成功完成挑战阶段，交易者展示了他们的交易技能。作为 Prop Trader，他们被授予资金交易账户的访问权限，允许他们进行交易并赚取利润。此外，Prop Traders 有资格获得挑战阶段支付的费用的退款。',
    CHALLENGE: '挑战'
  },
  // 正尝试唤起app，请稍等
  LOADINGSTR: '我们正在尝试激活应用程序。请稍等片刻。',
  ORIGIN_IFRAME: {
    PAY: '支付',
    DEPOSIT: '存款',
    CANCEL: '取消',
    CONFIRM_BTN: '确定',
    CONFIRM: {
      [BACK_ORIGIN_IFRAME_KEYS.PAY]:
        '一旦您成功完成挑战并赚取利润，您可以获得 80% 的交易利润以及挑战费用的全额退款。\n您确定要放弃这个机会吗？'
    }
  },
  CONTINUE_DIALOG: {
    TITLE: '80% 的交易利润',
    MESSAGE: '一旦您成功完成挑战并赚取利润，您可以获得 80% 的交易利润以及挑战费用的全额退款。',
    QUESTION: '您确定要放弃这个机会吗？',
    CONTINUE: '继续',
    LEAVE: '离开'
  },
  MESSAGES: {
    SUCCESS: {
      LANGUAGE_CHANGED: '语言更改成功',
      UPDATE_SUCCESSFUL: '更新成功！'
    },
    LOADING: {
      CHANGING_LANGUAGE: '更改语言...',
      UPDATING: '正在更新...'
    },
    UPDATE: {
      TITLE: '更新可用',
      MESSAGE: '有新版本可用。您想立即更新吗？',
      UPDATE_NOW: '立即更新',
      LATER: '稍后',
      LATER_HINT: '您可以随时重启应用程序以进行更新'
    }
  },
  HOME_BANNER: {
    COMPANY_NAME: 'Prop Trader',
    RATING: '4.8',
    PLATFORM: 'Trustpilot',
    TRADERS_COUNT: '100,000+ 交易者',
    PROFIT_TARGETS: {
      VALUE: '5-10%',
      LABEL: '利润目标'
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
      LABEL_LINE1: '仅需$19.80',
      LABEL_LINE2: '开始'
    }
  },
  ACCOUNT_PRICE: {
    STEP: {
      STEP_01: '步骤 01',
      STEP_02: '步骤 02',
      STEP_03: '步骤 03'
    },
    PHASES: {
      CHALLENGE: '挑战阶段',
      EVALUATION: '评估阶段',
      BECOME_TRADER: '成为 Prop Trader'
    },
    VALUES: {
      FREE: '免费',
      REFUNDABLE: '可退款',
      UNLIMITED: '无限',
      NOT_APPLICABLE: '-',
      BI_WEEKLY: '每两周 {percent}'
    },
    TITLES: {
      FEES: '费用',
      PROFIT_TARGET: '利润目标',
      MAX_DAILY_LOSS: '最大每日损失',
      MAX_TOTAL_LOSS: '最大总损失',
      MIN_TRADING_DAYS: '最小交易天数',
      TRADING_PERIOD: '总交易周期',
      MAXIMUM_DAILY_LOSS: '最大每日损失',
      MAXIMUM_TOTAL_LOSS: '最大总损失',
      MINIMUM_TRADING_DAYS: '最小交易天数',
      CONSISTENCY_REWARDS: '一致性奖励',
      REWARD_CYCLES: '奖励周期'
    },
    TAGS: {
      BUY_ONE_GET_ONE_FREE: '买一赠一'
    }
  },
  AD_DIALOG: {
    FIRST1000: {
      TITLE: '仅限新用户！',
      LUCKY_TITLE: '你真幸运！',
      DESC: '现在可用 $1,000 资金账户只需',
      CURRENT_PRICE: '$ 2.99',
      ORIGINAL_PRICE: '$28.00',
      BUTTON: '立即挑战',
      NOTE: '仅限于一次性使用',
      FREE: '免费'
    },
    FIRST2000: {
      DESC: '现在可用 $19.8 的 $2,000 挑战',
      NOTE: '仅限 V Prop Trader 的 $2000 挑战的首次购买',
      BUTTON: '立即开始'
    },
    FREE_TRIAL: {
      TITLE: '享受您的免费试用账户',
      SUBTITLE: '获得优惠券',
      DISCOUNT: '20% 折扣',
      COUPON_OFF: 'off',
      BUTTON: '立即开始'
    },
    BUY_ONE_GET_ONE: {
      TITLE: '买一赠一',
      SUBTITLE_1: '免费 Prop 挑战',
      SUBTITLE_UP_TO: '高达',
      SUBTITLE_2: '被给予',
      AMOUNT: '$10,000',
      BUTTON: '立即开始'
    },
    FREE_1000: {
      BUTTON: '立即挑战'
    },
    RETRY_20_OFF: {
      TITLE: '嘿！',
      SUBTITLE_1: '不要气馁！',
      SUBTITLE_2: '我们给你一个',
      DISCOUNT: '20% 折扣',
      SUBTITLE_3: '优惠券',
      SUBTITLE_4: '再试一次',
      COUPON_NUMBER: '20',
      COUPON_PERCENT: '%',
      COUPON_OFF: 'off',
      COUPON_TIP: '*此有效期为 7 天。仅适用于产品 $500 及以上。',
      BUTTON: '立即使用'
    },
    WIN_20_OFF: {
      TITLE: '恭喜！',
      SUBTITLE: '您赢得了 20% 折扣优惠券',
      COUPON_NUMBER: '20%',
      COUPON_OFF: 'off',
      BUTTON: '立即使用'
    },
    FREE_CHALLENGE: {
      TITLE: '恭喜！',
      BUTTON: '立即开始'
    },
    PROMOTIONS_OFF: {
      TITLE: '最大优惠',
      PERCENT: '50%',
      OFF: 'Off',
      UP_TO: '高达',
      DESC: '仅限100个名额',
      BUTTON: '立即抢购',
      NOTE: '所有挑战均可参与'
    },
    COMBINED_COUPON: {
      TITLE: '高达50%优惠',
      NEW_USER_TAG: '仅限新用户',
      OFF: 'OFF',
      ACCOUNT_SIZE: '账户规模',
      USE_BTN: '使用',
      RECEIVE_BTN: '领取优惠券'
    },
    PAY_LATER_ACCOUNT_GIVE: {
      TITLE: '你被选中了！',
      DESC: '恭喜！你赢得了获得[[highlight]]免费{accountSize}挑战账户[[/highlight]]的机会。限时优惠！成功挑战后支付。',
      BUTTON: '立即领取'
    },
    PAY_LATER_ACCOUNT_PAY: {
      DESC: '你的{accountSize}挑战账户的第一步已经成功！[[highlight]]只需再一步即可获得奖励。[[/highlight]] 现在支付继续挑战！',
      BUTTON: '立即支付'
    },
    HOME_POPUPS_DIALOG: {
      PROMOTIONS_TITLE: '令人兴奋的促销活动进行中',
      PROMOTIONS_SUBTITLE:
        '我们一直在等您！查看下方所有正在进行的独家促销活动 - 不要错过，立即加入！',
      GET_IT: '立即获取!',
      FIRST_1000: {
        TITLE: '只需$6.99即可开始交易',
        DESC: '限时优惠！立即获取您的资金挑战账户！'
      },
      FIRST_2000: {
        TITLE: '$ 19.8 = $ 2,000',
        DESC: '2,000资金账户现在仅需$19.8'
      },
      PAY_LATER_ACCOUNT_GIVE: {
        TITLE: '先通过，后付费！',
        DESC_SIMPLE: '获取免费$2000挑战账户 - 仅在成功后付费！'
      },
      PAY_LATER_ACCOUNT_PAY: {
        TITLE: '第一步完成！',
        DESC_SIMPLE: '立即付款解锁第二步并继续您的${accountSize}挑战'
      },
      FREE_FUNDED_ACCOUNT: {
        TITLE: '免费资金账户在这里！',
        DESC: '每天3次，先到先得'
      },
      COMBINED_COUPON: {
        TITLE: '最高50%折扣',
        DESC: '新用户获得3张独家优惠券：50%、40%和30%折扣！'
      }
    },
    RETENTION_DIALOG: {
      TITLE: '当前的产品活动不满意？',
      SUBTITLE: '没关系，去看看其他正在进行的活动吧！',
      LEAVE: '离开'
    }
  },
  HOME_POPUPS_DIALOG: {
    FIRST_1000: {
      SUBTITLE: '挑战所有',
      TITLE: '免费${amount}',
      DESC: '限时优惠！立即获取您的资金挑战账户！',
      BUTTON: '免费挑战'
    }
  },
  TOP_TICKER_BAR: {
    GET_IT: '立即获取'
  },
  // TabBar相关文本
  TABBAR: {
    NAVIGATION: '导航',
    HOME: '主页',
    ACCOUNT: '账户',
    CHAT: '聊天',
    FAQ: 'FAQ',
    PROMOTIONS: '促销'
  },
  PAYOUT_RESULT: {
    PROCESSING: {
      STATUS: '处理中',
      DESCRIPTION: '付款正在处理中，预计等待时间为 [[highlight]]{count}s[[/highlight]]',
      TIP: '您还可以在订单页面查看付款状态。',
      PROCEED_BTN: '立即进行'
    },
    COMPLETED: {
      STATUS: '付款完成',
      DESCRIPTION: `恭喜！付款成功。您将在 [[highlight]]{count}s[[/highlight]] 自动重定向`,
      PROCEED_BTN: '立即进行'
    },
    FAILED: {
      STATUS: '付款失败',
      DESCRIPTION: `很遗憾，您的付款失败了。请再试一次。您将在 [[highlight]]{count}s[[/highlight]] 自动重定向`,
      PROCEED_BTN: '立即进行'
    }
  },
  PAYOUT_DETAIL: {
    TITLE: '详情',
    LOGIN: '登录',
    TYPE: '类型',
    AMOUNT: '金额',
    STATE: '状态',
    CREATE_TIME: '创建时间',
    action: '操作'
  },
  REGISTER: {
    INFO: '享受大折扣，低至5折！',
    COUNTRY_ANOTHER: '选择其他国家'
  },
  GUIDE: {
    STEP01_TITLE: '我们相信VEBSON'
  },
  FREE_ACCOUNT: {
    TITLE: '免费账户',
    ACCOUNT: '账户',
    TWO_STEP: '两步挑战',
    VALID_DAYS: '30天有效期',
    UP_TO: '最高提现$50',
    ONE_WITHDRAWAL: '一次提现',
    END_UP: '结束',
    COUNTDOWN: '倒计时',
    GET_NOW: '立即获取',
    REMAINING: '剩余',
    RADEEM_NOW: '好友助力无需等待',
    ACCOUNT_LABEL: '账户',
    NO_NEED_WAIT: '无需等待',
    NO_WAIT_NOTE: '好友助力无需等待',
    INVITE_FRIENDS: '邀请好友',
    FRIENDS_SUPPORT_LIST: '好友助力列表',
    TIMEZONE: '迪拜时间 (GMT+4)',
    LOG_TEXT:
      '[[user-name]]{username}[[/user-name]] 获得了 [[account-balance]]${balance}[[/account-balance]] 的账户 [[create-time]]{date}[[/create-time]]',
    RECEIVED: '已完成',
    NOT_STARTED: '未开始',
    CLOSED: '已关闭',
    SOLD_OUT: '已领光',
    ONGOING: '进行中',
    COMING: '即将开始',
    INVITE_TEXT: '我正在领取免费账户，邀请你一起领取！',
    SCAN_QR_CODE: '1. 扫描二维码',
    DOWNLOAD_AND_GET: '2. 下载并获取免费资金账户',
    SAVE_THIS_PICTURE: '保存图片',
    FREE_ACCOUNT_RECEIVED: '已领取免费账户',
    RESULT_DIALOG: {
      // 弹窗标题
      CONGRATULATIONS: '恭喜',
      PROMOT: '提示',
      SORRY: '抱歉',
      FAILED: '失败',

      // 弹窗描述文本
      SUCCESS_DESCRIPTION:
        '您已领取免费账户！立即查看！\n[[tip]]* 您必须在 7 天内核对账户信息，否则挑战机会将过期。[[/tip]] ',
      ALREADY_EXIST_DESCRIPTION: '您已有一个免费账户，请先使用该账户，然后再获取新账户',
      SOLD_OUT_DESCRIPTION: '免费账户已售罄。您可以通过好友帮助立即获取账户！',
      FAIL_DESCRIPTION: '领取免费账户失败。请稍后再试。',

      // 按钮文本
      CHECK_IT_NOW: '立即查看',
      CHALLENGE_NOW: '立即挑战',
      INVITE_FRIEND: '邀请好友',
      LATER: '稍后'
    },
    // 邀请用户状态枚举
    INVITE_USER_STATE: {
      WAITING_FOR_KYC: '等待KYC',
      SUPPORT_SUCCESSFULLY: '助力成功'
    },
    // 问答测验相关文本
    FREE_ACCOUNT_QUIZ: {
      VALID_DURATION: '1. 本账号有效期？',
      MAX_WITHDRAWALS: '2. 本账户可提现次数？',
      MAX_PAYOUT: '3. 本账户最大可提现金额？',
      DAYS: '{number} 天',
      TIMES: '{number} 次',
      ERROR_MESSAGE: '回答错误',
      VIEW_MT5_INFO: '查看MT5信息'
    }
  },
  PAY_LATER: {
    TITLE: '先挑战，后付费',
    ACCOUNT: '账户',
    TWO_STEP: '两步挑战',
    VALID_DAYS: '30天有效期',
    CLAIM_FOR_FREE: '免费领取',
    COMPLETE_STEP: '完成第一阶段，然后付费继续',
    COMPLETE_STEP_TIP: '购买后，只需完成第二阶段挑战即可获得{accountSize}挑战账户的奖励。',
    TIMEZONE: '迪拜时间 (GMT+4)',
    CLAIM_TIME: '领取时间',
    CLAIM_NOW: '立即领取',
    CLAIM: '领取',
    NOT_STARTED: '未开始',
    CLOSED: '已关闭',
    COMING_SOON: '即将开始',
    RECEIVED: '已完成',
    LIMITED_ACCOUNTS: '账户数量有限，马上领取！',
    EVENT_NOT_STARTED_YET: '活动尚未开始，暂时无法领取。',
    EVENT_EXISTS: '您已经领取了{accountSize}先挑战后付费账户，无法再次领取。',
    LOG_TEXT:
      '[[user-name]]{username}[[/user-name]] 获得了 [[account-balance]]{balance}[[/account-balance]] 的账户',
    RESULT_DIALOG: {
      SUCCESS_DESCRIPTION:
        '您已领取先挑战后付费账户！立即查看！\n[[tip]]* 您必须在 7 天内核对账户信息，否则挑战机会将过期。[[/tip]]',
      FAIL_DESCRIPTION: '领取账户失败。请稍后再试。',
      EXISTS_DESCRIPTION:
        '您已经 [[highlight]]拥有一个{accountSize}先挑战后付费账户[[/highlight]]。请在领取另一个账户之前完成挑战。',
      SOLD_OUT_DESCRIPTION: '所有账户已被领取完毕。请稍后再来。',
      TRY_AGAIN: '重试',
      CLOSE: '关闭',
      CONGRATULATIONS: '恭喜',
      SORRY: '抱歉',
      FAILED: '失败',
      CHECK_IT_NOW: '立即查看',
      CHALLENGE_NOW: '立即挑战',
      LATER: '稍后'
    },
    PAY_LATER_CONTINUE_DIALOG: {
      TITLE: '您确定要放弃吗？',
      DESCRIPTION:
        '您已经完成了挑战的第一步。购买后，您只需再完成一步即可从您的[[highlight]]{amount}挑战账户中获得奖励并获得100%退款[[/highlight]]。',
      CONTINUE: '继续',
      LEAVE: '离开'
    },
    PAY_NOW_DIALOG: {
      TITLE: '恭喜',
      DESCRIPTION:
        '恭喜您完成挑战的第一步！再完成一步即可从您的[[highlight]]{amount}挑战账户中获得奖励并获得100%退款[[/highlight]]。\n快点购买账户继续挑战吧！',
      BUY_NOW: '立即购买'
    }
  },
  // 证书相关文本
  CERTIFICATE: {
    DIALOG: {
      SAVE_THIS_PICTURE: '保存图片',
      PASSED: '通过',
      VERIFICATION: '认证',
      CEO: '首席执行官',
      PHASE: {
        STEP1: {
          PRESENTED_TO: '荣誉授予 :',
          DESCRIPTION: '已成功完成并通过V Prop交易挑战阶段',
          RECOGNITION:
            '在挑战期间表现出的卓越表现、纪律性和交易能力，{userName}已获得进入V Prop交易评估阶段的机会。',
          WELCOME: '欢迎您加入V Prop交易者社区，我们期待您持续取得成功。'
        },
        STEP2: {
          PRESENTED_TO: '荣誉授予 :',
          DESCRIPTION: '已成功完成并通过V Prop交易评估阶段',
          RECOGNITION:
            '在挑战期间表现出的卓越表现、纪律性和交易能力，{userName}已获得作为认证Prop交易者使用V Prop Trader资金进行交易的机会。',
          WELCOME: '欢迎您加入V Prop交易者社区，我们期待您持续取得成功。'
        }
      },
      LABELS: {
        ACCOUNT_AMOUNT: '授予账户规模',
        DATE: '日期'
      }
    },
    STEP1: {
      DESCRIPTION: '已成功完成并通过[[highlight]]V Prop交易挑战阶段[[/highlight]]',
      RECOGNITION:
        '在挑战期间表现出的卓越表现、纪律性和交易能力，{userName}已获得进入V Prop交易评估阶段的机会。',
      WELCOME: '欢迎您加入V Prop交易者社区，我们期待您持续取得成功。'
    },
    STEP2: {
      DESCRIPTION: '已成功完成并通过[[highlight]]V Prop交易评估阶段[[/highlight]]',
      RECOGNITION:
        '在挑战期间表现出的卓越表现、纪律性和交易能力，{userName}已获得作为认证Prop交易者使用V Prop Trader资金进行交易的机会。',
      WELCOME: '欢迎您加入V Prop交易者社区，我们期待您持续取得成功。'
    },
    LABELS: {
      ACCOUNT_AMOUNT: '授予账户规模',
      DATE: '日期'
    },
    ERRORS: {
      NOT_AVAILABLE: '您尚未获得此证书',
      LOGIN_REQUIRED: '登录信息是必需的',
      FETCH_FAILED: '获取证书数据失败'
    }
  },
  // Affiliate翻译
  AFFILIATE: {
    TITLE: '合作伙伴',
    PROMOT: {
      TITLE: '推广',
      FINISH_KYC_FIRST: '请先完成您的KYC认证！',
      GO_TO_KYC: '前往KYC认证',
      KYC_UNDER_REVIEW: '您的KYC正在审核中。\n请耐心等待或联系客服。',
      OK: '确定',
      WITHDRAW_SUCCESSFULLY: '转账成功！\n前往您的钱包提现！',
      GO_TO_MY_WALLET: '前往我的钱包'
    },
    COMMISSION_LEVEL: {
      PLATINUM: '白金',
      GOLD: '黄金',
      SILVER: '白银',
      BRONZE: '青铜'
    },
    UNAPPLIED: {
      TITLE: 'V Prop Trader合作伙伴',
      DESCRIPTION: '通过推荐朋友到我们的交易平台赚取佣金。他们交易越多，您赚取越多！',
      COMMISSION_STRUCTURE: '佣金结构',
      EARN_UP_TO: '为您的每次推荐努力赚取高达20%的佣金！',
      COMMISSION: '佣金',
      FIRST_PURCHASE: '首次购买',
      SECOND_PURCHASE: '二次购买',
      TEAM_BONUS: '团队奖金',
      REQUIRED_REVENUE: '所需销售额',
      BECOME_AFFILIATE: '成为合作伙伴',
      VERIFY_FIRST: '请先完成验证才能成为合作伙伴',
      APPLY_SUCCESS: '申请成功！'
    },
    APPLIED: {
      WITHDRAWABLE_COMMISSION: '可提现佣金',
      WITHDRAW_TO_WALLET: '提现到钱包',
      COMMISSION_LEVEL: '佣金等级',
      INVITE: '邀请',
      REFERRAL_LINKS: '推荐链接',
      QR_CODE: '二维码',
      POSTER: '海报',
      DATE: '日期',
      START_DATE: '开始日期',
      END_DATE: '结束日期',
      ACCOUNT: '账户',
      SEARCH: '搜索',
      SALES_QUANTITY: '销售数量',
      SALES_AMOUNT: '销售金额',
      INVITED_USERS: '邀请用户',
      COMMISSION_DETAILS: '佣金详情',
      DETAILS: '详情',
      BILL_PRODUCT: '账单产品',
      BILL_AMOUNT: '账单金额',
      COMMISSION_RATE: '佣金比率',
      COMMISSION: '佣金',
      COMMISSION_WITHDRAWAL_HISTORY: '佣金提现历史',
      WITHDRAW_AMOUNT: '提现金额',
      STATUS: '状态',
      SELECT_DATE: '选择日期',
      SEARCHING: '搜索中...',
      LINK_COPIED: '链接已复制到剪贴板',
      WITHDRAW_SUCCESS: '提现成功',
      STATUS_FAIL: '失败',
      STATUS_SUCCESS: '成功',
      STATUS_PAYING: '支付中',
      STATUS_REVIEW: '审核中',
      YOU_HAVE_REACHED_THIS_INCOME_LEVEL_THIS_MONTH:
        '您本月已达到此收入等级，下个月将升级到{level}',
      LEVEL_DETAIL: '详情',
      COMMISSION_TYPE: '佣金类型',
      COMMISSION_TYPE_DIRECT: '直属佣金',
      COMMISSION_TYPE_TEAM_BONUS: '团队奖金',
      COMMISSION_INFO_TOOLTIP: '我们根据您的销售金额给予您佣金'
    },
    TEAM_BONUS_INFO: {
      TITLE: '团队奖金说明',
      DESCRIPTION: `<b>根据您的级别不同，您将享有不同比例的团队管理奖金。</b>
      <br/>
      <br/>
      团队管理奖金的计算方法如下：
      </br>
      <b>您的下面一级代理本月获得的佣金 × 您的团队管理奖金比例。</b>
      <br/>
      <br/>
      例如，您本月的级别为<b>铂金级别</b>，那么您的团队管理奖金比例为50%， 同时您的下一级代理本月的销售佣金为<b>$1000美金</b>，那么您将获得<b>$1000 × 50% = $500</b>。
      <br/>
      <br/>
      本团队管理奖金<b>实时结算</b>，也就意味着您的下级代理每次获得销售佣金，您都将<b>自动</b>获得团队管理奖金。`
    },
    DIALOG: {
      POSTER_TITLE: '参与Prop Trader挑战赛并赚取更多利润！',
      SCAN_QR_CODE: '扫描二维码',
      DOWNLOAD_NOW: '立即下载！',
      DOWNLOAD: '下载',
      DOWNLOAD_SUCCESS: '下载成功'
    }
  },
  // 是否登录弹窗
  AUTH_LOGIN_DIALOG: {
    TIP: '<b>🎉 新用户专享高达50%优惠！</b><br/>立即创建账户或登录以解锁您的专属欢迎优惠。',
    LOGIN_BTN: '登录',
    SIGN_IN_BTN: '注册'
  },
  RESET_ACCOUNT: {
    RESET: '复活账户',
    RESET_DIALOG: {
      TITLE: '复活账户',
      MESSAGE: {
        STEP_1: '只需支付{rate}即可重置您的挑战并继续。',
        STEP_2: '只需支付{resetAmount}即可重置您的挑战并直接从第2步继续。'
      },
      PAY_TEXT: '支付 {resetAmount}'
    }
  },

  PC_SEARCH: {
    WRITE_HRER: '请输入内容'
  },
  TRADING: {
    BANNER: {
      TITLE: '交易平台',
      DESC: '选择一款适合您偏好的专业交易平台'
    },
    MT5: {
      TITLE: 'MetaTrader 5（MT5）交易平台',
      INFO: `什么是MetaTrader 5（MT5）？MetaTrader 5，简称MT5，是MetaQuotes推出的顶级交易技术平台，继前代MetaTrader 4（MT4）在CFD、外汇和期货交易领域取得巨大成功后推出。<br/><br/><br/> MT5作为多资产交易平台，其强大之处在于丰富的高级功能。通过在V Prop Trader上使用MT5，您可以体验最新版本的MT5，支持所有智能交易系统（EA）、信号交易，最重要的是具备对冲持仓的能力。<br/><br/><br/> 当您在V Prop Trader开启挑战时，即可使用MT5平台上的各种高级工具和交易指令，并灵活运用对冲功能。`,
      DOWNLOAD: '下载',
      GET_IT_ON: '获取',
      CARD_1: '低点差降低您的交易成本',
      CARD_2: '无缝使用MT5智能交易系统',
      CARD_3: '获取MQL5语言帮助指南',
      CARD_4: '依靠全面的数据备份与安全保障'
    },
    EMPOWER: {
      TITLE: '用MetaTrader 5（MT5）赋能您的交易',
      CARD1: {
        TITLE: '新一代交易平台：MetaTrader 5（MT5）',
        DESC: `MetaTrader 5（MT5）结合了现代多资产交易平台的强大功能与MT4用户熟悉的直观界面。它支持全套交易指令类型，使您能够灵活地进行多种资产类别的CFD交易。
<br/><br/>
通过V Prop Trader集成的MT5平台，交易者可即时获取市场深度，洞察大额订单在价格阶梯上的分布。配合MT5的双重持仓记账系统，为交易者带来更精准的风险管理和更高效的执行体验。`
      },
      CARD2: {
        TITLE: 'MT5上的交易机器人与外汇信号',
        DESC: `借助MT5内置的信号服务，V Prop Trader用户可自动复制经过筛选的专业交易员的交易——直接来自MetaTrader市场。每位信号提供者都经过业绩和可靠性评估，帮助您更轻松地找到符合您交易目标的策略。
<br/><br/>
此外，MetaTrader市场还提供超过2,000个交易机器人和技术指标，让您可根据自身策略，提升自动化交易体验。
<br/><br/>
在MT5平台内探索、测试并应用强大的工具。`
      },
      CARD3: {
        TITLE: 'MetaTrader 5（MT5）带来卓越交易体验',
        DESC: `使用V Prop Trader账户在MT5上交易，让您在当今市场中更具竞争力。享受更快的执行速度、更低的点差，以及超越MT4的高级图表功能。
<br/><br/>
MT5带来更高的灵活性，允许交易者在21种不同时间周期下监控多张图表——这是对MT4有限时间周期的重大升级。
<br/><br/>
MT5集成的提醒系统还能实时通知您关键市场事件，无需外部财经日历。它是为追求速度、精准与掌控的专业交易者打造的平台。`
      },
      CARD4: {
        TITLE: '随时随地用MT5交易',
        DESC: `在V Prop Trader上使用MT5，开户快速便捷。新用户几分钟即可开设账户，现有MT4用户也可通过客户门户轻松升级。
<br/><br/>
无论您使用MT5移动端应用实现全天候访问，还是通过MT5网页版直接在浏览器交易，都能享受随时随地自由交易，无需下载。
<br/><br/>
您只需稳定的网络连接，即可随时随地把握市场机会。`
      }
    }
  },
  SYMBOL: {
    BANNER: {
      TITLE: '交易品种',
      DESC: '您可以对比实时点差并探索每个品种的详细信息'
    },
    SYMBOLS: {
      TITLE: '品种',
      FOREX: '外汇',
      INDICES: '指数',
      CRYPTO: '加密货币',
      COMMODITIES: '大宗商品',
      CUSTOM: '自定义',
      SYMBOL: '品种',
      bidPrice: '买价',
      askPrice: '卖价',
      spread: '点差',
      commission: '手续费'
    },
    TRADING: {
      TITLE: '品种规格与交易时间',
      DESC: `<b>注意</b>：<b>加密货币</b>的周末交易时间因各平台每周维护时间不同而有所差异。请在您所用平台内查看该品种的交易时间，并参考我们的<b>交易更新</b>页面，获取最新的维护时间、计划停机及其他交易相关信息。下表中的标准市场收盘倒计时未考虑任何调整后的市场时间、平台维护或其他如<b>交易更新</b>页面所示的变更。`,
      SEARCH_PLACEHOLDER: '输入品种搜索（如EUR/USD）',
      OPEN: '开盘',
      CLOSE: '收盘',
      Information: '信息',
      Trading_Hours: '交易时间',
      CONTRACT_SIZE: '合约规模',
      MARGIN_PERCENT: '保证金比例',
      LEVERAGE_NORMAL: '常规杠杆',
      LEVERAGE_SWING: '隔夜杠杆',
      COMMISSION: '手续费',
      COMMISSION_TYPE: '手续费类型',
      LIST_DESC: '*或等值于您的交易货币',
      MONDAY: '星期一',
      TUESDAY: '星期二',
      WEDNESDAY: '星期三',
      THURSDAY: '星期四',
      FRIDAY: '星期五',
      SATURDAY: '星期六',
      SUNDAY: '星期日'
    }
  },
  ECONOMIC_CALENDAR: {
    economicCalendar: '财经日历',
    DESC: '掌握实时财经资讯，保障您的交易安全',
    DAY: '日期',
    IMPACT: '影响',
    RESTRICTIONS: '限制',
    TIME_ZONE: '时区',
    SOURCE: '来源：forexfactory.com'
  },
  DOWNLOAD: {
    TITLE: '下载',
    TABS: {
      V_PROP_TRADER_APP: 'V Prop Trader App',
      MT5: 'MT5',
      FORTEX: 'Fortex'
    },
    DESCRIPTIONS: {
      MT5: 'MetaTrader 5 (MT5) 是 MT4 的高级继承者。虽然 MT5 在主流采用方面曾经遇到困难，但它在算法交易者中获得了广泛认可。这个平台令人难以置信的地方在于它能够显示市场深度，这对特定的交易策略至关重要，同时提供 6 种挂单类型和多线程测试器。',
      FORTEX:
        '地球上最完整、最强大的多资产ECN交易解决方案。从聚合全球流动性池到用户应用程序和算法交易引擎——通过云端以光速执行。基于我们的实力进行交易。'
    },
    BUTTONS: {
      ANDROID: 'Android',
      IOS: 'IOS',
      WEB_TRADING: '网页交易'
    },
    VPROP: {
      DOWNLOAD_THE_APP: '下载应用程序',
      RUN_MORE_STABLY: '运行更稳定',
      DOWNLOAD: '下载',
      OPERATION_TIPS: '操作提示',
      FAQ_TITLE: '常见问题'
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
    ID_CARD: 'ID卡',
    PASSPORT: '护照'
  },
  GENDER: {
    MALE: '男',
    FEMALE: '女'
  },
  INFO_COMPLETE_PROGRESS: {
    PENDING_BASIC_INFO: '待处理基本信息',
    PENDING_KYC: '待处理KYC',
    REVIEWING: '审核中',
    COMPLETED: '完成'
  },
  ACCOUNT_TASK_STATE: {
    ONGOING: '进行中',
    FAILED: '失败',
    CANCELED: '已取消'
  },
  WITHDRAW_TYPE: {
    REWARD: '奖励',
    COMMISSION: '佣金'
  },
  TRADING_JOURNAL_SORT: {
    OPEN_TIME_ASC: '开仓时间 ↑',
    OPEN_TIME_DESC: '开仓时间 ↓',
    ORDER_TYPE_ASC: '订单类型 ↑',
    ORDER_TYPE_DESC: '订单类型 ↓',
    VOLUME_ASC: '交易量 ↑',
    VOLUME_DESC: '交易量 ↓',
    CLOSE_TIME_ASC: '平仓时间 ↑',
    CLOSE_TIME_DESC: '平仓时间 ↓',
    PROFIT_ASC: '盈利 ↑',
    PROFIT_DESC: '盈利 ↓',
    DURATION_ASC: '持续时间 ↑',
    DURATION_DESC: '持续时间 ↓'
  }
}

export const PC_MENU = {
  HOME: '首页',
  FAQ: '常见问题',
  TRADING: '交易',
  ABOUT_US: '关于我们',
  AFFILIATE: '联盟计划',
  ACCOUNT: '账户总览',
  PAY_OUT: '出金',
  BILLING: '账单',
  LEADERBOARD: '排行榜',
  PLATFORMS: '交易平台',
  COUPON: '我的优惠券',
  INFO: '信息',
  SUPPORT: '支持',
  CONTACT_US: '联系我们',
  MY_TICKETS: '我的工单',
  FUND: '资金',
  FUND_DEPOSIT: '入金',
  FUND_WITHDRAW: '出金',
  FUND_TRANSACTION: '交易历史'
}

export const PC_TEXT = {
  MENU: {
    ...PC_MENU
  },
  HOME: {
    BANNER: {
      TITLE: '让交易者成为专业人士的地方',
      BTN: '立即加入我们'
    },
    ACCOUNT_SIZE: {
      TITLE: '选择您偏好的账户规模，开启挑战！',
      DESCRIPTION: '当您达成交易目标后，将解锁实盘账户并开始赚取您的利润分成。'
    },
    GLOBAL_EARNINGS: {
      TITLE: '加入V Prop Trader全球交易员社区，共同盈利'
    }
  },
  FOOTER: {
    HEADER1: '胜利从这里开始！',
    HEADER2: 'V Prop Trader',
    HEADER_BTN1: '开始挑战',
    HEADER_BTN2: '免费试用',
    BAR: {
      INFO: 'V Prop Trader全球多语言团队为您提供无与伦比的交易体验与服务',
      COMPANY: '公司名称',
      COMPANY_NAME: 'VPROP TECHNOLOGY PTE. LTD',
      CONTACT_US: '联系我们',
      REGISTERED_ADDRESS: '注册地址',
      ABOUT_US: '关于我们',
      HOW: 'V Prop Trader如何运作',
      AFFILIATE: '联盟计划',
      HREF: 'V Prop Trader.COM',
      PAYMENT: '支付方式',
      SOCIAL: '社交媒体'
    }
  },
  PROP_TRADER: {
    HOME: {
      BANNER: {
        li1: '高达<',
        'li1-1': '模拟资金',
        li2: '仅需',
        'li2-1': '首次出金可退还',
        li3: '可达成',
        'li3-1': '盈利目标',
        li4: '每两周',
        'li4-1': '出金周期'
      },
      WORK: {
        TITLE: 'V Prop Trader挑战<span style="color:#3B76EC">如何运作</span>',
        DESC: '成功通过挑战阶段和评估阶段，即可成为funded Trader。',
        INSTANT: '即时',
        STEP1: '一步',
        STEP2: '两步',
        BECOME_PROP_TRADER: {
          TITLE: '成为Prop Trader',
          ELITE_CONTENT_0: `通过选择即时账户，交易者可以完全跳过评估过程，并立即获得资金交易账户。这种快速通道模型是为自信和经验丰富的交易者设计的，他们从第一天开始就准备在现场市场条件下进行交易。作为一个资金交易者，他们可以交易真正的资本和赚取利润份额，而无需完成任何挑战阶段。`,
          ELITE_CONTENT_1: `成功完成这两个步骤后，您将成为官方的V道具交易员。您将获得一个资金账户，开始赚取真正的利润，并有资格在您的第一次付款时全额退还挑战费。`,
          ELITE_CONTENT_2: `成功完成两个阶段，交易者展现了其交易能力。作为V Prop Trader，您将获得实盘账户资格，可以进行交易并赚取利润。此外，Prop Trader有资格获得挑战阶段所支付费用的退款。`,
          ELITE_LI_1: '无盈利目标',
          ELITE_LI_2: '10%亏损限制',
          ELITE_LI_3: '可获退款',
          INSTANT_ELITE_LI_1: '奖励一致性：15%',
          INSTANT_ELITE_LI_2: '5%亏损限制',
          INSTANT_ELITE_LI_3: '奖励周期：每两周95%',
          INSTANT_ELITE_LI_4: '最少交易天数：7天'
        },
        EVALUATION: {
          TITLE: '交易技能评估',
          CHALLENGE_PHASE: '挑战阶段',
          CHALLENGE_PHASE_CONTENT:
            'V Prop Trader挑战旨在帮助交易者养成有效的交易习惯。参与者需遵守我们的交易目标，这些目标基于重要的风险管理原则。成功完成V Prop Trader挑战后，交易者将进入评估阶段。',
          CHALLENGE_PHASE_LI_1: '盈利目标10%',
          CHALLENGE_PHASE_LI_2: '亏损限制10%',
          CHALLENGE_PHASE_LI_3: '无时间限制',
          EVALUATION_PHASE: '评估阶段',
          EVALUATION_PHASE_CONTENT:
            '评估阶段确认交易者在V Prop Trader挑战中展现的技能。本阶段交易目标更为简化，盈利目标减半，最大亏损规则保持不变。成功完成后，交易者将被认定为V Prop Trader。',
          EVALUATION_PHASE_LI_1: '盈利目标5%',
          EVALUATION_PHASE_LI_2: '亏损限制10%',
          EVALUATION_PHASE_LI_3: '无时间限制'
        },
        CLIMBER_TAB: '攀登者',
        CLIMBER: {
          CARD_01_TITLE: '热身阶段',
          CARD_01_CONTENT:
            '热身阶段旨在帮助交易者在进入更高风险交易前建立一致性和纪律性。参与者在风险参数内练习以展示他们的交易准备状态。',
          CARD_01_LI_1: '无时间限制',
          CARD_01_LI_2: '盈利目标：5%',
          CARD_01_LI_3: '最大亏损：20%',
          CARD_01_LI_4: '最低交易天数：2天',
          CARD_02_TITLE: '晋级阶段',
          CARD_02_CONTENT:
            '晋级阶段挑战交易者在真实交易条件下保持表现。成功通过证明交易者有能力负责任地管理资金。保持纪律以取得进展。',
          CARD_02_LI_1: '无时间限制',
          CARD_02_LI_2: '盈利目标：5%',
          CARD_02_LI_3: '最大亏损：10%',
          CARD_02_LI_4: '最低交易天数：4天',
          CARD_03_TITLE: '资金账户',
          CARD_03_CONTENT:
            '完成两个阶段的交易者将获得资金账户，并正式成为V Prop交易员。他们可以开始获得利润分成，并有资格在首次提款时获得费用返还。',
          CARD_03_LI_1: '无盈利目标',
          CARD_03_LI_2: '最大亏损：6%',
          CARD_03_LI_3: '首次提款时返还费用'
        },
        FUNDED_ACCOUNT: '资金账户',
        NEW_CARD: {
          CARD_01_STEP_01_TITLE: '评估阶段',
          CARD_01_STEP_01_CONTENT:
            'V Prop Trader一步评估账户旨在通过培养纪律性和有效的交易习惯来发展交易员。参与者通过达到我们基于关键风险管理原则的交易目标来展示他们的技能。成功完成后，交易员将进入资金账户阶段。',
          CARD_01_STEP_02_TITLE: '挑战阶段',
          CARD_01_STEP_02_CONTENT:
            'V Prop Trader两步挑战的第一阶段旨在评估您的交易纪律性和一致性。交易员必须达到特定的利润和风险目标，同时遵循我们强调健全风险管理的交易目标。\n成功完成此阶段将进入评估阶段。',
          CARD_02_STEP_02_TITLE: '评估阶段',
          CARD_02_STEP_02_CONTENT:
            '在评估阶段，交易员必须证明他们能够在现实条件下保持表现并遵守相同的风险参数。此阶段在进入资金账户前强化一致性和纪律性。',
          CARD_03_CONTENT_0:
            '选择即时账户，交易员可以完全跳过评估过程，立即获得资金交易账户的访问权限。这种快速通道模式专为有信心的经验丰富交易员设计，他们准备从第一天起就在真实市场条件下表现。作为资金交易员，他们可以交易真实资金并赚取利润分成，而无需完成任何挑战阶段。',
          CARD_03_CONTENT_1:
            '通过成功完成评估阶段，交易员展示了他们的交易能力。作为认证的V Prop交易员，他们获得资金账户的访问权限，使他们能够交易并赚取真实利润。此外，他们还有资格获得账户费用的退款。',
          CARD_03_CONTENT_2:
            '成功完成两个阶段后，您将成为正式的V Prop交易员。您将获得资金账户，开始赚取真实利润，并在首次提款时有资格获得挑战费用的全额退款。'
        }
      },
      CHALLENGE: {
        TITLE: 'V Prop 挑战',
        TITLE1: '交易条件',
        CHALLENGE_TYPE: '挑战类型',
        INSTANT: '极速',
        STEP1: '一步',
        STEP2: '两步',
        ACCOUNT_TYPE: '账户类型',
        ACCOUNT_BALANCE: '账户余额',
        QUICK_OVERVIEW: '快速概览',
        fees: '费用',
        profitTarget: '盈利目标',
        maxDailyLoss: '最大日亏损',
        maxTotalLoss: '最大总亏损',
        minTradeDays: '最少交易天数',
        totalTradePeriod: '总交易周期',
        CHALLENGE_PHASE: '挑战阶段',
        Unlimited: '无限制',
        EVALUATION_PHASE: '评估阶段',
        Free: '免费',
        Refundable: '可退还',
        accountBalance: '账户余额'
      }
    },
    INFO: {
      info: '信息',
      safe: '安全管理',
      bank: '银行',
      changeIB: '更换IB',
      INFO: {
        userName: '姓名',
        email: '邮箱',
        phone: '手机号',
        birthDay: '出生日期',
        gender: '性别',
        nationality: '国籍',
        primaryCountry: '主要居住国家',
        cardType: '证件类型',
        identification: '身份证',
        passport: '护照',
        documentNumber: '证件号码',
        front: '正面',
        reverse: '反面',
        apply: '申请IB'
      },
      CHANGE_IB: {
        ibAccount: 'IB邮箱或邀请码',
        reason: '原因',
        comfirm1: '我确认已平掉所有持仓',
        comfirm2: '我同意将所有交易账户转移至新IB',
        comfirmTip: '请同意',
        NOTE: '请注意：',
        TIP: `1.IB转移申请将根据交易和入金历史进行审核。<br/>
        2.一个客户账户只能关联一个代理。<br/>
3.每位客户仅允许一次IB转移。`,
        SUCCESS: '操作成功'
      }
    },
    CONTACT_US: {
      TIP: 'V Prop Trader全球多语言团队为您提供无与伦比的交易体验与服务',
      Contact: '联系您的客户经理'
    },
    TICKETS: {
      ADD_TICKET: '新建工单',
      requestNo: '请求编号',
      describe: '描述',
      replyContent: '回复内容',
      state: '状态',
      createTime: '创建时间',
      SUCCESS: '工单创建成功'
    },
    PAY_OUT: {
      TITLE: '欢迎来到出金专区。',
      SUBTITLE: '准备好申请您的出金了吗？',
      DESCRIPTION: '请点击申请出金按钮并填写相关信息，我们的团队会与您联系以推进后续流程。',
      REQUEST_PAYOUT: '申请出金',
      REQUEST: {
        TITLE: '申请新出金'
      }
    },
    EVALUATION: {
      RATE_TIP: '您如何评价您的体验？',
      TELL_MORE: '告诉我们更多关于您的体验',
      TELL_MORE_LINK: '阅读我们的评价者指南',
      WHITE_REVIEW_LINK: '如何撰写有用的评价',
      REVIEW_TITLE: '为您的评价添加标题',
      EXPERIENCE_DATE: '体验日期',
      EXPERIENCE_DATE_TIP:
        '您的评价必须关于过去12个月内发生的体验。显示日期有助于他人知道这是真实的评价。',
      SUBMIT_LINK: '基于真实体验',
      SUBMIT_TIP: '提交此评价即表示您确认这是',
      SUBMIT_TIP1: '并且您没有收到撰写评价的奖励。',
      SUMIT_BUTTON: '提交评价',
      REMARK_ERROR: '请输入您的体验',
      TITLE_ERROR: '请输入您的标题',
      DATE_ERROR: '请选择您的日期'
    },
    FUND: {
      DEPOSIT_PAGE_TITLE:
        '请注意：<br /><br />1. V Prop Trader严格不接受第三方支付。存入您交易账户的所有资金必须与您的V Prop Trader交易账户同名。<br /><br />2.客户确认在处理存款请求时，可能需要提供有关存款来源、客户总体财富以及V Prop Trader认为必要的任何其他信息以识别资金来源，并同意提供V Prop Trader要求的所有信息。未能提供所需信息可能会导致您的请求处理严重延迟。V Prop Trader不对因此类延迟造成的任何延误或损失负责。<br /><br />3.客户理解提交存款请求并不构成V Prop Trader对资金的接受。如果您的账户接近或处于保证金追缴状态，请确保您有其他安排。<br /><br />4.V Prop Trader不对支付系统造成的任何延迟/错误负责。<br /><br />5.V Prop Trader不对发送资金的金融机构或第三方支付提供商可能向您收取的任何费用（即兑换费、预付现金费用等）负责。',
      DEPOSIT: {
        temporarily: '本地银行转账暂时维护中，请选择其他存款方式',
        local: '本地转账',
        localTip:
          '完成转账后，请填写下方表格并附上转账凭证的截图或照片。请确保您的全名、账号和转账金额清晰显示在转账凭证上，以便我们处理您的转账。<br/><br/>我们将在提交后立即处理您的转账。请稍候。',
        des: '如何存款<br /><br />1. 填写下方表格并点击"提交"<br /><br />2. 您将被重定向至新窗口<br /><br />3. 按照新窗口中的指示完成支付',
        BACK: '返回',
        usdtAmount: '请输入金额',
        usdtAmountTip: '最低存款金额为 ',
        bankName: '银行名称',
        exchangeRate: '汇率',
        realAmount: '实际金额',
        success: '存款申请提交成功'
      },
      WITHDRAW: {
        account: '账户',
        TIP: '请先绑定您的银行卡或钱包地址',
        goBind: '去绑定'
      },
      TRANSACTION: {
        total_deposit: '总存款',
        total_withdraw: '总取款',
        createTime: '日期',
        currency: '货币',
        realCurrencyAmount: '金额',
        status: '状态',
        SEARCH: '搜索',
        Account: '账户'
      }
    }
  },
  VERIFY: {
    VERIFY: '去认证',
    noVerify: '未认证',
    verified: '已认证',
    underReview: '审核中',
    accountOpening: {
      title: '开户',
      verify: '开户认证',
      accountOpeningTip: '完成开户认证后，您即可进行入金操作。',
      firstName: '名',
      lastName: '姓',
      gender: '性别',
      birthday: '出生日期',
      nationality: '国籍',
      nationalityTip:
        '我们不向加拿大、马来西亚、罗马尼亚、新加坡、美国及FATF和欧盟/联合国制裁名单上的地区居民提供服务。',
      areaCode: '区号',
      phoneNumber: '手机号',
      man: '男',
      woman: '女'
    },
    demand: '需求',
    requirements: '要求',
    permission: '权限',
    selfInfo: '个人信息',
    accountSetting: '账户设置',
    tradingAccount: '交易账户',
    Deposit: '入金',
    identification: {
      approve: '身份认证',
      tip: '上传身份证明以解锁交易权限',
      type: '证件类型',
      identification: '身份证',
      passport: '护照',
      idNumber: '证件号码',
      frontUrl: '正面照片',
      reverseUrl: '反面照片'
    },
    userInfo: '用户信息',
    IdentificationPhoto: '身份证照片',
    trading: '交易',
    SUBMIT: '提交',
    CANCEL: '取消',
    success: '成功'
  },
  LOGIN: '登录',
  AFFILIATE: {
    PAGE_TITLE: '联盟计划',
    BANNER: {
      PARTNER_TEXT: 'V Prop Trader合作伙伴',
      COMMISSION_STRUCTURE: '佣金结构',
      EARN_UP_TO: '每次推荐最高可获得20%佣金！'
    },
    JOIN_PROGRAMME: {
      TITLE: '加入我们的联盟计划',
      SUBTITLE: '充分发挥您的潜力',
      DESCRIPTION:
        '通过我们的联盟计划，帮助缺乏资金或心理障碍的交易者释放他们的交易潜力！宣传我们的项目，助力他们成长，并获得应有的回报。我们的联盟计划包含不同等级和福利，您可以逐步达成。'
    },
    COMMISSION_TIERS: {
      TITLE: 'V Prop Trader联盟',
      SUBTITLE: '佣金结构',
      DESCRIPTION: '每次推荐最高可获得20%佣金！'
    },
    GET_STARTED: {
      TITLE: '准备好开始了吗？',
      DESCRIPTION: '通过下方链接注册，即可获取您的专属联盟链接——快捷、简单、无忧。',
      REGISTER_BUTTON: '注册'
    }
  },
  ABOUT_US: {
    PAGE_TITLE: '关于我们',
    BANNER: {
      TITLE: '关于我们',
      SUBTITLE: 'V Prop Trader - 胜利从这里开始'
    },
    STORY: {
      TITLE: 'V Prop Trader故事',
      DESCRIPTION_LINE1: '我们共同完善彼此的交易系统，并提出了许多关于资金和风险管理的新想法。',
      DESCRIPTION_LINE2:
        '尽管我们在交易方式上各有不同，但我们一致认为，只有严格遵守自身规则，才能实现专业化。通过保持高度自律，团队精神和对其他交易者的无声监督成为了良好和成功交易的基石。'
    },
    MISSION: {
      TITLE: '我们的使命',
      DESCRIPTION_LINE1:
        '我们正不断将该项目发展为国际投资公司。这一转变将使我们能够打造一个全球平台，在特定阶段为投资者提供独特的零售交易员组合，并可自由选择投资对象。',
      DESCRIPTION_LINE2: '让我们携手共建全球成功零售交易员社区，打造世界前所未有的投资组合。'
    },
    TEAM: {
      TITLE: '我们的团队',
      DESCRIPTION_LINE1:
        'V Prop Trader是一个重视和培养人才的地方。我们的团队由高度敬业的专业人士组成，而V Prop Trader成功的真正秘诀在于团队间的紧密协作和公司整体的友好氛围。正因如此，我们才能不断提升个人和团队的能力。',
      DESCRIPTION_LINE2:
        '每位同事都是各自领域的专家，正如我们的V Prop Trader都是交易领域的专家。随着V Prop Trader数量的增加，我们也需要更多团队成员来满足他们的需求。无论是全方位客户服务、打造优质分析交易环境，还是提供高水平教育，这些都是我们的目标。交易是我们的热情所在。'
    }
  }
}

// 在线客服
const CHAT = {
  beginAt: '开始于',
  aiTip: '如果AI没有解决您的问题，请点击这里',
  noLogin: '当前账户未登录，是否立即登录？',
  closed: '会话已结束',
  hotQuestion: '你可以点击热门问题：',
  typeMessage: '输入消息',
  rateChat: '评价本次聊天',
  thank: '感谢您的评价',
  your_account_manager: '您的客户经理',
  out_line_tip: '当前不在线,您可以留言，他将在工作时间第一时间联系您，或者您可以询问您的AI助手',
  TITLE: '在线对话',
  USER_DESC: '金牌客户服务',
  PLACEHOLDER: '请输入您想咨询的内容',
  RATE_TITLE: '您的问题是否已解决？',
  RATE_TEXT1: '非常不满意',
  RATE_TEXT2: '不满意',
  RATE_TEXT3: '一般',
  RATE_TEXT4: '满意',
  RATE_TEXT5: '非常满意',
  RATE_BTN: '提交',
  whatsappTip: '请输入您的邮箱或WhatsApp',
  descTip: '请输入问题描述',
  PROBLEM_LIST_TIP: '您可以咨询以下问题：'
}

export default {
  ...TEXTS,
  CHAT,
  PC: PC_TEXT,
  ENUMS,
  BACK_ORIGIN_IFRAME_KEYS
}
