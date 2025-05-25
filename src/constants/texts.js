export const BACK_ORIGIN_IFRAME_KEYS = {
  PAY: 'pay'
}

export const TEXTS = {
  // 标签页
  TABS: {
    EMAIL: 'Email',
    PHONE: 'Phone',
    SIGN_IN: 'Sign in',
    REGISTER: 'Register'
  },
  // 输入框占位符
  PLACEHOLDERS: {
    LOGIN: 'WhatsApp/Email/Phone',
    WHATSAPP: 'WhatsApp',
    EMAIL: 'Email',
    PHONE: 'Phone Number',
    PASSWORD: 'Password',
    NEW_PASSWORD: 'New Password',
    COUNTRY: 'Country',
    VERIFICATION_CODE: 'Send Code',
    REFERRER: 'Referrer (Optional)'
  },
  // 按钮文本
  BUTTONS: {
    LOGIN: 'Login',
    REGISTER: 'Register',
    SUBMIT: 'Submit',
    CANCEL: 'Cancel',
    CONFIRM: 'Confirm',
    BACK: 'Go back',
    SEND_CODE: 'Send Code',
    REGISTER_ACCOUNT: 'Register Account',
    START_CHALLENGE: 'Start Challenge',
    START_CHALLENGE_HEADER: 'Start Challenge',
    INSTALL_APP: 'Install App',
    DOWNLOAD_APP: 'Download App',
    DOWNLOAD: 'Download',
    CONTINUE_BROWSER: 'Continue using the browser',
    SIGN_IN: 'Sign in',
    REMEMBER_ME: 'Remember me'
  },
  // 链接文本
  LINKS: {
    REGISTER: 'Register',
    FORGOT_PASSWORD: 'Forgot password',
    BACK: 'Back',
    PRIVACY_POLICY: 'Privacy Policy'
  },
  // 选择器标题
  PICKERS: {
    AREA_CODE: 'Select Area',
    COUNTRY: 'Select Country'
  },
  // 页面标题
  TITLES: {
    LOGIN: 'Login',
    REGISTER: 'Register',
    FORGOT_PASSWORD: 'Forgot Password'
  },
  // 表单标签
  LABELS: {
    EMAIL: 'Email',
    PHONE: 'Phone',
    PASSWORD: 'Password'
  },
  // 同意条
  CONSENT: {
    TEXT: 'I consent to V Prop Trader using data for product/service information, offers, events and application support. You can unsubscribe at any time. For details, please refer to our'
  },
  // 提示文本
  TIPS: {
    FORGOT_PASSWORD: 'Enter your account email address to reset your password.'
  },
  // 优惠券相关文本
  COUPONS: {
    TITLE: 'My Coupons',
    REFERRAL: {
      TITLE: 'Referral Coupon',
      FREE: 'Free',
      ACCOUNT_SIZE: 'Account Size',
      COPY_LINK: 'Click to copy the invitation link',
      EMPTY_TEXT: 'There are no coupons available'
    },
    LOYALTY: {
      TITLE: 'Loyalty Coupon',
      TO_BE_USED: 'To be used'
    },
    VIP: {
      TITLE: 'VIP Coupon',
      TO_BE_USED: 'To be used'
    }
  },
  ACCOUNT: {
    TITLE: 'Prop Trader Challenge',
    TRADING_CONDITIONS: 'Trading Conditions',
    ACCOUNT_BALANCE: 'Account Balance（USD）',
    FEES: 'Fees',
    PROFIT_TARGET: 'Profit Target',
    MAX_DAILY_LOSS: 'Maximum Daily Loss',
    MAX_TOTAL_LOSS: 'Maximum Total Loss',
    MIN_TRADING_DAYS: 'Minimum Trading Days',
    TOTAL_TRADING_PERIOD: 'Total Trading Period',
    SHOW_ALL: 'Show all',
    SHOW_LESS: 'Show less',
    BUY_ONE_GET_ONE_FREE: 'Buy one Get one Free'
  },
  // 排行榜相关文本
  LEADERBOARD: {
    TITLE: 'Leaderboard',
    NAME: 'Name',
    PROFIT: 'Profit',
    EQUITY: 'Equity',
    ACCOUNT_SIZE: 'Account Size',
    GAIN: 'Gain %',
    COUNTRY: 'Country'
  },
  // Challenge Rules 相关文本
  CHALLENGE_RULES: {
    TITLE: 'How it works',
    HEADER: {
      TITLE: 'How the Prop Trader Challenge Works',
      DESCRIPTION:
        'Successfully pass the Challenge Phase and Evaluation Phase to become an Prop Trader.'
    },
    STEP_1: {
      NUMBER: 'STEP 01',
      TITLE: 'Challenge Phase',
      DESCRIPTION:
        'The Vebson Challenge is designed to educate traders and help them master effective trading habits. Participants showcase their skills by adhering to our Trading Objectives, which are based on essential risk management principles. Upon successfully completing the Vebson Challenge, traders advance to the evaluation phase.',
      RULES: {
        PROFIT: 'Profit target 10%',
        LOSS: 'Loss limits 10%',
        TIME: 'No time limit'
      }
    },
    STEP_2: {
      NUMBER: 'STEP 02',
      TITLE: 'Evaluation Phase',
      DESCRIPTION:
        'The evaluation stage confirms the skills traders showcased during the Vebson Challenge. In this phase, the Trading Objectives are simplified, with the Profit Target reduced by half, while the Maximum Loss Rules remain unchanged. Upon successful completion, traders are recognized as Prop Traders.',
      RULES: {
        PROFIT: 'Profit target 5%',
        LOSS: 'Loss limits 10%',
        TIME: 'No time limit'
      }
    },
    STEP_3: {
      NUMBER: 'STEP 03',
      TITLE: 'Become An Prop Trader',
      DESCRIPTION:
        'By successfully completing both phases, traders demonstrate their mastery of trading. As a Prop Trader, they are granted access to a funded trading account, allowing them to trade and earn profits. Additionally, Prop Traders are eligible for a refund of the fee paid during the Challenge phase.',
      RULES: {
        PROFIT: 'No profit target',
        LOSS: 'Loss limits 10%',
        REFUND: 'Get refund'
      }
    }
  },
  TRADING_CONDITIONS_INFO: {
    fees: {
      title: 'Fees',
      message: `The fee is reimbursed to you with the first reward when you become an V Prop Trader.`,
      message_two: `The fee is reimbursed to you with the first reward when you become an V Prop Trader.`
    },
    profitTarget: {
      title: 'Profit Target',
      message: `The Profit Target in an V Prop Trader Challenge is set to 10% of the initial balance . A profit target means that a trader reaches a profit in the sum of closed positions on the assigned trading account anytime within the unlimited Trading Period. Also, please note that in order to proceed to the next phase, all positions must be closed. For example: If you trade V Prop Trader Challenge with a $100,000 account balance, your profit target is $10,000 in an V Prop Trader Challenge.`,
      message_two:
        'The Profit Target in an V Prop Trader Challenge is set to 10% of the initial balance and 5% in the Evaluation. A profit target means that a trader reaches a profit in the sum of closed positions on the assigned trading account anytime within the unlimited Trading Period. Also, please note that in order to proceed to the next phase, all positions must be closed. For example: If you trade V Prop Trader Challenge with a $100,000 account balance, your profit target is $10,000 in an V Prop Trader Challenge and then $5,000 in the Verification.'
    },
    maxDailyLoss: {
      title: 'Maximum Daily Loss',
      message: `This rule can also be called “trader’s daily stop-loss”. According to our rules, this is set as 4% from the initial account balance. The rule says that at any moment of the day [CE(S)T = Central European (Summer) Time], the result of all closed positions in sum with the currently open floating P/Ls (profits/losses) must not hit the determined daily loss limit. The counting formula:

Current daily loss = results of closed positions of this day + result of open positions.

For example, in the case of an V Prop Trader Challenge with the initial account balance of $200,000, the Max Daily Loss limit is $8,000. If you happen to lose $6,000 in your closed trades, your account must not decline more than $2,000 this day. It must also not go -$2,000 in your open floating losses. The limit is inclusive of commissions and swaps.

Vice versa, if you profit $5,000 in one day, then you can afford to lose $13,000, but not more than that. Once again, be reminded that your Maximum Daily Loss counts your open trades as well. For example, if in one day, you have closed trades with a loss of $6,000 and then you open a new trade that goes into a floating loss of some -$3,700 but ends up positive in the end, unfortunately, it is already too late. In one moment, your daily loss was -$9,700 on the equity, which is more than the permitted loss of $8,000.

Be careful as the Maximum Daily Loss resets at midnight CE(S)T! Let’s say that one day you had a profit of $4,000. On the same day, you have an open position with a currently floating loss of $11,000. On this day, the maximum daily loss is not violated. The current daily loss is $7,000 ($4,000 closed profit – $11,000 open position). However, if you hold this position with an open loss of $11,000 after midnight, the daily loss limit will be violated. This is because your previous day profit doesn’t count to a new day and the open loss of $11,000 exceeds the max daily permitted loss of $8,000.

The size of the Maximum Daily Loss gives trader enough space for trading and it guarantees a clearly defined daily risk to the investor. Both the trader and investor benefit from this rule as the account value will not drop below the limit. That’s also why the Maximum Daily Loss limit includes your possible floating losses.`,
      message_two: `This rule can also be called “trader’s daily stop-loss”. According to our rules, this is set as 5% from the initial account balance. The rule says that at any moment of the day [CE(S)T = Central European (Summer) Time], the result of all closed positions in sum with the currently open floating P/Ls (profits/losses) must not hit the determined daily loss limit. The counting formula:

Current daily loss = results of closed positions of this day + result of open positions.

For example, in the case of an V Prop Trader Challenge with the initial account balance of $200,000, the Max Daily Loss limit is $10,000. If you happen to lose $8,000 in your closed trades, your account must not decline more than $2,000 this day. It must also not go -$2,000 in your open floating losses. The limit is inclusive of commissions and swaps.

Vice versa, if you profit $5,000 in one day, then you can afford to lose $15,000, but not more than that. Once again, be reminded that your Maximum Daily Loss counts your open trades as well. For example, if in one day, you have closed trades with a loss of $6,000 and then you open a new trade that goes into a floating loss of some -$5,700 but ends up positive in the end, unfortunately, it is already too late. In one moment, your daily loss was -$11,700 on the equity, which is more than the permitted loss of $10,000.

Be careful as the Maximum Daily Loss resets at midnight CE(S)T! Let’s say that one day you had a profit of $4,000. On the same day, you have an open position with a currently floating loss of $13,000. On this day, the maximum daily loss is not violated. The current daily loss is $9,000 ($4,000 closed profit – $13,000 open position). However, if you hold this position with an open loss of $13,000 after midnight, the daily loss limit will be violated. This is because your previous day profit doesn’t count to a new day and the open loss of $13,000 exceeds the max daily permitted loss of $10,000.

The size of the Maximum Daily Loss gives trader enough space for trading and it guarantees a clearly defined daily risk to the investor. Both the trader and investor benefit from this rule as the account value will not drop below the limit. That’s also why the Maximum Daily Loss limit includes your possible floating losses.`
    },
    maxTotalLoss: {
      title: 'Maximum Total Loss',
      message: `This rule can also be called “account stop-loss”. The equity of the trading account must not, at any moment during the account duration, decline below 94% of the initial account balance. For an V Prop Trader Challenge with a balance of $100,000, it means that the account lowest possible equity can be $94,000. Again, this is a sum of both closed and open positions (account equity, not balance). The logic of the calculation is the same as with the Maximum Daily Loss; the only difference is that it’s not limited to one day but the entire duration of the testing period. The limit is inclusive of commissions and swaps. 6% of the initial account balance gives trader enough space to prove that his/her account is suitable for the investment. It is a buffer that should keep the trader in the game even if there were some initial losses. The investor has an assurance that the trader’s account cannot decline below 94% of its value under any circumstance.`,
      message_two: `This rule can also be called “account stop-loss”. The equity of the trading account must not, at any moment during the account duration, decline below 90% of the initial account balance. For an V Prop Trader Challenge with a balance of $100,000, it means that the account lowest possible equity can be $90,000. Again, this is a sum of both closed and open positions (account equity, not balance). The logic of the calculation is the same as with the Maximum Daily Loss; the only difference is that it’s not limited to one day but the entire duration of the testing period. The limit is inclusive of commissions and swaps. 10% of the initial account balance gives trader enough space to prove that his/her account is suitable for the investment. It is a buffer that should keep the trader in the game even if there were some initial losses. The investor has an assurance that the trader’s account cannot decline below 90% of its value under any circumstance.`
    },
    minTradingDays: {
      title: 'Minimum Trading Days',
      message: `To meet this objective, you must trade for at least 4 days during the current duration cycle. At least one position must be opened on each of these days. A trading day is defined as a day when at least one trade is executed. If a trade is held over multiple days, only the day when the trade was executed is considered to be the trading day.`,
      message_two: `To meet this objective, you must trade for at least 4 days during the current duration cycle. At least one position must be opened on each of these days. A trading day is defined as a day when at least one trade is executed. If a trade is held over multiple days, only the day when the trade was executed is considered to be the trading day.`
    },
    tradingPeriod: {
      title: 'Total Trading Period',
      message: `Peace of mind is absolutely crucial in order to be able to fully focus on your trading performance. We don't want to put our traders under unnecessary pressure and therefore, the Trading Period is completely unlimited. With V Prop Trader, you can take as much time as you need to reach your Profit Target.`,
      message_two: `Peace of mind is absolutely crucial in order to be able to fully focus on your trading performance. We don't want to put our traders under unnecessary pressure and therefore, the Trading Period is completely unlimited. With V Prop Trader, you can take as much time as you need to reach your Profit Target.`
    }
  },
  ADD_CHALLENGE: {
    TITLE: 'Add Challenge',
    TRADING_ACCOUNT_CURRENCY: 'Trading Account Currency',
    TRADING_ACCOUNT_CURRENCY_INFO: {
      title: 'Trading Account Currency',
      message:
        "The account currency can't be changed later. The withdrawals can then be converted into any currency in which Prop Trader Challenge accounts are available."
    },
    ACCOUNT_BALANCE: 'Account Balance',
    ACCOUNT_BALANCE_INFO: {
      title: 'Account Balance',
      message:
        'Select your preferred account balance. Higher balances offer greater trading opportunities but also require larger initial investments.'
    },
    CHOOSE_ACCOUNT_SIZE: {
      TITLE: 'Choose Account Size:',
      TWO_PHASE: '2 Phase Challenge'
    },
    ACCOUNT_TYPE: 'Account Type',
    ACCOUNT_TYPE_INFO: {
      title: 'Account Type',
      message:
        'Choose between VBS Basic (1:100 leverage) and VBS Pro (1:30 leverage). Pro accounts allow overnight trading and news trading with more conservative leverage.'
    },
    CURRENCY: {
      USD: 'USD',
      KR: 'KR',
      GBP: 'GBP'
    },
    ACCOUNT_TYPES: {
      BASIC: {
        NAME: 'V Basic',
        DETAIL: '(Leverage 1:100)'
      },
      PRO: {
        NAME: 'V Pro',
        DETAIL: '(Leverage 1:30)'
      }
    },
    PRO_INFO:
      'With an VBS Pro account type, you can hold trades overnight and over the weekend. You can also trade during the news releases. The leverage on the Pro account type is 1:30.',
    INSTANT_PRO_INFO: 'With an VBS Pro account type. The leverage on the Pro account type is 1:30.',
    TERMS_TITLE: 'PROP TRADER TERMS AND CONDITIONS (PTC)',
    CONFIRM_BUTTON: 'Confirm & Proceed to payment',
    BUY_ONE_GET_ONE_FREE: 'Buy one Get one Free',
    PROMOTION_INFO: (balance, price, balance2) =>
      `The ${balance} USD VBS Challenge is available for $${price}. This promotion is available only to clients who do not already have an active ${balance2} USD VBS Challenge`,
    BUTTON: {
      CONFIRM: 'Confirm & Proceed to payment',
      CONFIRM_WITH_PRICE: price => `Confirm & Proceed to payment ($${price})`
    },
    ESTIMATED_PRICE: {
      LABEL: 'Estimated price'
    }
  },
  PAY_ORDER: {
    TITLE: 'Pay for the order',
    STATUS: {
      TITLE: 'The order has been received',
      DESCRIPTION:
        'We will start processing your Prop Trader Challenge as soon as we receive the payment. Your login credentials will be emailed to you within 24 hours of receiving the payment.'
    },
    LABELS: {
      ORDER_NUMBER: 'Order number',
      ACCOUNT_SIZE: 'Account Size',
      ACCOUNT_TYPE: 'Account Type',
      COUPON: 'Coupon',
      TRADING_ACCOUNT_CURRENCY: 'Trading Account Currency',
      PLATFORM: 'Platform',
      PAYMENT_METHOD: 'Payment Method'
    },
    VALUES: {
      WALLET: 'Wallet',
      CHOOSE: 'Choose',
      PLATFORM: 'MT5',
      ACCOUNT_TYPE: 'VBS Basic',
      CURRENCY: 'USD'
    },
    BUTTON: {
      PAY: 'Pay for the order'
    },
    SHEETS: {
      WALLET: {
        TITLE: 'Wallet',
        OPTIONS: [
          { label: 'Wallet', value: 'Wallet' },
          { label: 'USDT', value: 'USDT' }
        ]
      },
      COUPON: {
        TITLE: 'Select Available Coupon',
        EMPTY_TEXT: 'No coupons available yet'
      }
    }
  },
  ACCOUNT_LIST: {
    TITLE: 'Account purchased',
    LABELS: {
      LOGIN: 'Login:',
      BALANCE: 'Balance:',
      RESULT: 'Result:'
    },
    BUTTONS: {
      CREDENTIALS: 'Credentials',
      DETAIL: 'Detail'
    },
    FILTER: {
      ALL: 'ALL',
      FAILED: 'Failed',
      ONGOING: 'Ongoing',
      UNCHALLENGED: 'Unchallenged'
    },
    CREDENTIALS_DIALOG: {
      TITLE: 'Login Credentials',
      LABELS: {
        LOGIN: 'Login:',
        MASTER_PASSWORD: 'Master Password:',
        READ_ONLY_PASSWORD: 'Read-only password:',
        SERVER: 'Server:'
      },
      BUTTONS: {
        CHANGE: 'CHANGE',
        ANDROID: 'Android',
        IOS: 'IOS',
        WEB_TRADING: 'Web trading'
      },
      SERVER_NAME: 'Vebson-Server',
      PLATFORM: 'MT5',
      CHANGE_PASSWORD_DIALOG: {
        TITLE: 'Change Password',
        NEW_PASSWORD: 'New Password',
        CONFIRM_PASSWORD: 'Confirm Password',
        PLACEHOLDERS: {
          PASSWORD: 'Please enter'
        },
        PASSWORD_RULES:
          'Password must be at least 8 characters long and contain a combination of uppercase and lowercase letters, numbers, and special characters.',
        CANCEL: 'Cancel',
        CONFIRM: 'OK',
        SUCCESS: 'Password changed successfully',
        ERROR: 'Failed to change password',
        EMPTY_PASSWORD: 'Please enter password',
        PASSWORD_MISMATCH: 'Passwords do not match',
        INVALID_PASSWORD: 'Password does not meet requirements'
      }
    },
    ACTIONS: {
      CREDENTIALS: 'View Credentials',
      DETAIL: 'View Detail'
    }
  },
  ACCOUNT_INTRO: {
    TITLE: 'Account introduction',
    CHALLENGE: {
      TITLE: 'Prop Trader Challenge',
      DESCRIPTION:
        'Show us your trading skills. Pass the Evaluation Course and receive the Prop Trader Account!',
      AMOUNT: 'Trade up to $200,000 Prop Trader Account',
      FEATURES: [
        'We provide you with up to $200,000 Prop Trader Account',
        'Prove your trading skills',
        'Full Account Analysis',
        'Premium Apps'
      ],
      BUTTON: 'START Prop Trader CHALLENGE'
    },
    FREE_TRIAL: {
      TITLE: 'Free Trial',
      DESCRIPTION: 'Master your skills',
      AMOUNT: 'Practice your trading without risking anything',
      FEATURES: [
        'No eligibility for an Prop Trader Account',
        '14 days',
        'Basic Account Analysis',
        'Limited Apps'
      ],
      BUTTON: 'TRY FOR FREE',
      TIPS: 'Use this opportunity to get the feel of our Trading Objectives without risking anything. Be disciplined and manage your risk carefully. Our 14-day Free Trial is a shortened version of the Prop Trader Challenge so you practice trading with us. Monitor your performance in the Account.'
    }
  },
  COMMON: {
    COPY_SUCCESS: 'Copied successfully',
    COPY_FAILED: 'Copy failed',
    NO_CONTENT: 'No content to copy',
    NO_DATA: 'No data'
  },
  ERRORS: {
    FETCH_PASSWORDS_ERROR: 'Failed to fetch passwords: {message}',
    FETCH_DOWNLOAD_LINKS: 'Failed to fetch download links',
    OPEN_DOWNLOAD_LINK: 'Failed to open download link',
    DOWNLOAD_LINK_NOT_AVAILABLE: 'Download link not available',
    DOWNLOAD: {
      FETCH_FAILED: 'Failed to get download link',
      LINK_NOT_AVAILABLE: 'Download link not available',
      HANDLE_FAILED: 'Failed to handle download'
    },
    // 认证相关错误
    AUTH: {
      FAILED: 'Authentication failed, please login again',
      EXPIRED: 'Authentication expired, please login again',
      UNAUTHORIZED: 'Unauthorized access, please login with appropriate credentials'
    },
    // 登录相关错误
    LOGIN: {
      FAILED: 'Login failed, please try again',
      INVALID_CREDENTIALS: 'Invalid whatsapp/email/phone or password',
      COMMON: 'An error occurred during login'
    },
    // 注册相关错误
    REGISTER: {
      FAILED: 'Registration failed',
      COMMON: 'An error occurred during registration'
    },
    // 验证码相关错误
    VERIFICATION: {
      SEND_FAILED: 'Failed to send verification code',
      VERIFY_FAILED: 'Failed to verify code'
    },
    // 密码相关错误
    PASSWORD: {
      RESET_FAILED: 'Failed to reset password',
      CHANGE_FAILED: 'Failed to change password'
    },
    // 账户相关错误
    ACCOUNT: {
      CREATE_FAILED: 'Failed to create account',
      FETCH_FAILED: 'Failed to fetch account information'
    },
    // 支付相关错误
    PAYMENT: {
      FAILED: 'Payment failed',
      PROCESS_FAILED: 'Failed to process payment'
    },
    // 国家/地区相关错误
    COUNTRY: {
      FETCH_FAILED: 'Failed to fetch country list'
    },
    // 复制相关错误
    COPY: {
      FAILED: 'Failed to copy',
      LINK_FAILED: 'Failed to copy link'
    },
    // 通用错误
    COMMON: {
      NETWORK_ERROR: 'Network error occurred',
      SERVER_ERROR: 'Server error occurred',
      UNKNOWN_ERROR: 'An unknown error occurred'
    },
    USER: {
      GET_INFO_FAILED: 'Failed to get user information',
      UPDATE_INFO_FAILED: 'Failed to update user information',
      LOGOUT_FAILED: 'Failed to logout'
    },
    PERSONAL_INFO: {
      GET_INFO_FAILED: 'Failed to get personal information',
      UPDATE_INFO_FAILED: 'Failed to update personal information'
    },
    BALANCE: {
      GET_BALANCE_FAILED: 'Failed to get balance information'
    },
    NEXT_LEVEL: {
      FAILED: 'Failed to enter next level'
    }
  },
  // 添加账户详情相关的文本
  ACCOUNT_DETAIL: {
    TITLE: 'Account Detail',
    TRADER_CHALLENGE: {
      TITLE: 'Challenge',
      LABELS: {
        STATUS: 'Status',
        START: 'Start',
        ACCOUNT_SIZE: 'Account Size',
        ACCOUNT_TYPE: 'Account Type',
        CURRENT_PHASE: 'Current Phase',
        PLATFORM: 'Platform (MT5)',
        LAST_UPDATED: 'Last updated'
      },
      VALUES: {
        DOWNLOAD: 'Download',
        CANCELED: 'Canceled',
        VBS_BASIC: 'V Basic',
        CHALLENGE_PHASE: 'Challenge Phase'
      }
    },
    CURRENT_RESULTS: {
      TITLE: 'Current Results',
      LABELS: {
        TODAY_PERMITTED_LOSS: "Today's permitted loss",
        MAX_PERMITTED_LOSS: 'Max permitted loss',
        TODAY_PROFIT: "Today's profit"
      },
      INFO_MESSAGES: {
        TODAY_PERMITTED_LOSS:
          'This value indicates the amount of permitted loss buffer you have on any given day, relative to the current equity of your account.',
        MAX_PERMITTED_LOSS:
          'This value indicates the amount of permitted loss buffer you have in total, relative to the current equity of your account.',
        TODAY_PROFIT:
          'This value shows your closed and floating P/L as measured from the midnight CE(S)T.'
      }
    },
    CURRENT_RESULTS_CHART: {
      TITLE: 'Current Results',
      INFO_MESSAGE: 'Trading results chart information',
      NO_DATA_MESSAGE:
        'The chart and other MetriX values will be updated with the first closed trade'
    },
    CONSISTENCY_SCORE: {
      TITLE: 'Consistency Score',
      INFO_MESSAGE: 'Trading consistency score information',
      SEGMENTS: {
        LOW: '0-30%',
        MEDIUM: '30%-80%',
        HIGH: '80%-100%'
      }
    },
    OBJECTIVES: {
      TITLE: 'Objectives',
      INFO_MESSAGE: 'Trading objectives information',
      TABLE_HEADERS: {
        TRADING: 'Trading\nObjectives',
        RESULTS: 'Results',
        SUMMARY: 'Summary'
      },
      ITEMS: {
        TRADING_DAYS: {
          LABEL: 'Minimum {days}\nTrading Days',
          PASS: 'PASS',
          NOT_PASS: 'NOT PASS'
        },
        MAX_DAILY_LOSS: {
          LABEL: 'Max Daily\nLoss ${amount}',
          PASS: 'PASS',
          NOT_PASS: 'NOT PASS'
        },
        MAX_LOSS: {
          LABEL: 'Max Loss\n${amount}',
          PASS: 'PASS',
          NOT_PASS: 'NOT PASS'
        },
        PROFIT_TARGET: {
          LABEL: 'Profit Target\n${amount}',
          PASS: 'PASS',
          NOT_PASS: 'NOT PASS'
        }
      },
      BUTTONS: {
        START_PHASE_EVALUATION: 'Start Phase Evaluation',
        START_PROP_TRADER_ACCOUNT: 'Start Your Prop Trader Account'
      }
    },
    STATISTICS: {
      TITLE: 'Statistics',
      INFO_MESSAGE: 'Trading statistics information',
      LABELS: {
        EQUITY: 'Equity',
        BALANCE: 'Balance',
        TRADES: 'No.of trades',
        LOTS: 'Lots',
        WIN_RATE: 'Win rate',
        AVG_PROFIT: 'Average profit',
        AVG_LOSS: 'Average loss',
        AVG_RRR: 'Average RRR',
        EXPECTANCY: 'Expectancy',
        PROFIT_FACTOR: 'Profit factor',
        SHARPE_RATIO: 'Sharpe Ratio'
      },
      INFO_MESSAGES: {
        AVG_RRR:
          'RRR (Reward-Risk-Ratio) is the ratio between the average profit and average loss of your account positions. RRR alone does not necessarily signify a profitable trading system if not considered together with Win rate.',
        EXPECTANCY:
          'Expectancy projects the hypothetical value of any future single trade, based on the ratio of your account win ratio, loss ratio and RRR.',
        PROFIT_FACTOR:
          'Profit factor is the ratio of gross profits divided by gross losses. If the Profit factor is above 1, the trading system indicates profitability. The higher the Profit factor, the better.',
        SHARPE_RATIO: 'Risk-adjusted returns based on daily results.'
      }
    },
    TRADING_JOURNAL: {
      TITLE: 'Trading Journal',
      INFO_MESSAGE: 'The trades are in the platform time which might differ from CE(S)T',
      SEARCH: {
        PLACEHOLDER: 'Input Search'
      },
      SORT: {
        PLACEHOLDER: 'Sort by Open Time',
        TITLE: 'Sort',
        OPTIONS: {
          OPEN_TIME: 'Sort by Open Time',
          CLOSE_TIME: 'Sort by Close Time',
          PROFIT: 'Sort by Profit'
        }
      },
      LABELS: {
        TICKET: 'Ticket',
        OPEN: 'Open',
        CLOSE: 'Close'
      },
      TABLE_HEADERS: {
        VOLUME: 'Volume',
        SYMBOL: 'Symbol',
        OPEN_PRICE: 'Open Price',
        TP: 'TP',
        SL: 'SL',
        CLOSE_PRICE: 'Close Price',
        PROFIT: 'Profit',
        DURATION: 'Duration'
      }
    },
    DAILY_SUMMARY: {
      TITLE: 'Daily Summary',
      INFO_MESSAGE: 'Summary of daily results is calculated in CE(S)T time',
      TABLE_HEADERS: {
        DATE: 'Date',
        TRADES: 'Trades',
        LOTS: 'Lots',
        RESULTS: 'Results'
      }
    }
  },
  LOAD_MORE: {
    LOADING: 'Loading...',
    NO_MORE: 'No more data',
    SWIPE_MORE: 'Swipe down to see more'
  },
  FREE_TRIAL: {
    TITLE: 'Free Trial',
    TRADING_ACCOUNT_CURRENCY: 'Trading Account Currency',
    TIPS: 'Use this opportunity to get the feel of our Trading Objectives without risking anything. Be disciplined and manage your risk carefully. Our 14-day Free Trial is a shortened version of the Prop Trader Challenge so you practice trading with us. Monitor your performance in the Account.',
    TRADING_ACCOUNT_CURRENCY_INFO: {
      title: 'Trading Account Currency',
      message:
        "The account currency can't be changed later. The withdrawals can then be converted into any currency in which Free Trial accounts are available."
    },
    ACCOUNT_BALANCE: 'Account Balance',
    ACCOUNT_BALANCE_INFO: {
      title: 'Account Balance',
      message: 'Select your preferred account balance for your free trial account.'
    },
    ACCOUNT_TYPE: 'Account Type',
    ACCOUNT_TYPE_INFO: {
      title: 'Account Type',
      message:
        'Choose between VBS Basic (1:100 leverage) and VBS Pro (1:30 leverage). Pro accounts allow overnight trading and news trading with more conservative leverage.'
    },
    CURRENCY: {
      USD: 'USD',
      KR: 'KR',
      GBP: 'GBP'
    },
    ACCOUNT_TYPES: {
      BASIC: {
        NAME: 'V Basic',
        DETAIL: '(Leverage 1:100)'
      },
      PRO: {
        NAME: 'V Pro',
        DETAIL: '(Leverage 1:30)'
      }
    },
    PRO_INFO:
      'With an VBS Pro account type, you can hold trades overnight and over the weekend. You can also trade during the news releases. The leverage on the Pro account type is 1:30.',
    INSTANT_PRO_INFO: 'With an VBS Pro account type. The leverage on the Pro account type is 1:30.',
    BUTTON: {
      CONFIRM: 'Start Free Trial'
    },
    ESTIMATED_PRICE: {
      LABEL: 'Estimated price'
    },
    BUY_ONE_GET_ONE_FREE: 'Free Trial',
    PROMOTION_INFO: (balance, price, balance2) =>
      `The ${balance} USD VBS Free Trial is available for $${price}. This promotion is available only to clients who do not already have an active ${balance2} USD VBS Free Trial`
  },
  ME: {
    WALLET_CARD: {
      TITLE: 'Wallet Balance',
      BUTTONS: {
        WITHDRAW: 'Withdraw Funds',
        DEPOSIT: 'Deposit Funds'
      }
    },
    QUICK_ACTIONS: {
      COUPONS: {
        TITLE: 'My Coupons'
      },
      BILLING: {
        TITLE: 'My Billing'
      }
    },
    PAYOUT_SECTION: {
      TITLE: 'Pay out',
      SUBTITLE: 'Ready to request your payout?',
      DESCRIPTION:
        'Please click on the request payout button then proceed to fill the required information, our team will reach out to you for further advancements.',
      BUTTON: 'Request Payout'
    },
    TRANSACTION_LIST: {
      LABELS: {
        LOGIN: 'Login:',
        TYPE: 'Type',
        AMOUNT: 'Amount',
        STATE: 'State',
        CREATE_TIME: 'Create Time:',
        BUTTONS: 'Certificate'
      },
      NO_DATA: 'No Data'
    },
    BUTTONS: {
      CHECK: 'Check',
      EDIT: 'Edit',
      LOGOUT: 'Logout',
      DETAILS: 'Details'
    },
    LOGOUT_DIALOG: {
      TITLE: 'Logout',
      MESSAGE: 'Are you sure you want to log out?',
      CANCEL: 'Cancel',
      CONFIRM: 'Sure'
    },
    PERSONAL_CENTER: {
      TITLE: 'Personal center',
      INFORMATION: 'Information',
      SECURITY: 'Security Management',
      BANK: 'Bank',
      CONTACT: 'Contact us',
      CONTACT_DESCRIPTION:
        "V Prop Trader's global multilingual team is on hand to help and service you for an unparalleled trading experience",
      IB_PROGRAM: 'IB Programe',
      SUPPORT_EMAIL: 'support@vproptrader.com',
      IB_PROGRAME: {
        TITLE: 'IB Programe',
        COMMISSION_TITLE: 'Prop Trader Partner',
        COMMISSION_SUBTITLE: 'Commission Structure',
        COMMISSION_CONTENT:
          'Earn up to 20% in commission paid out for each of your referral efforts!',
        JOIN_TITLE: 'Join our Affiliate Programme',
        JOIN_SUBTITLE: 'Fulfill your potential to the maximum!',
        JOIN_DESCRIPTION: `Assists traders lacking capital or facing psychological barriers to unleash their trading potential through our Affiliate Programme! Spread the word about our project to help them grow, and be rightfully rewarded for it. Our Affiliate programme contains different levels and benefits that you can gradually reach. Simply fill out the registration form to get started, and we'll reach out to discuss the next steps.`,
        NOVEMBER_TITLE: `VEBSON Affiliate November 2024 – raising the stakes!`,
        NOVEMBER_DESCRIPTION: `To kick things off, we're boosting your commissions by 25% across all tiers for November only.\nDon't miss this limited-time chance to maximize your earnings!`,
        COMMISSION_LEVELS: {
          BRONZE: 'Bronze: 8% → Bronze +: 10%',
          SILVER: 'Silver: 10% → Silver +: 12.5%',
          GOLD: 'Gold: 15% → Gold +: 18.75%',
          PLATINUM: 'Platinum: 20% → Platinum +: 25%'
        },
        COMPETITION_TITLE: 'Performance Competition',
        COMPETITION_SUBTITLE: 'Rewards for Top 3 Affiliates in Each Level:',
        COMPETITION_REWARDS: {
          FIRST: '1st Place: 1,080 FTMO Points',
          SECOND: '2nd Place: 540 FTMO Points',
          THIRD: '3rd Place: 345 FTMO Points'
        },
        COMMISSION_CARDS: {
          BRONZE: {
            TITLE: 'BRONZE+',
            COMMISSION: '8%',
            MONTHLY: 'Required Monthly commission',
            AMOUNT: '€0',
            CHALLENGE: 'Free FTMO Challenge',
            CHALLENGE_VALUE: '—'
          },
          SILVER: {
            TITLE: 'SILVER+',
            COMMISSION: '10%',
            MONTHLY: 'Required Monthly commission',
            AMOUNT: '€1,000',
            CHALLENGE: 'Free FTMO Challenge',
            CHALLENGE_VALUE: '—'
          },
          GOLD: {
            TITLE: 'GOLD+',
            COMMISSION: '15%',
            MONTHLY: 'Required Monthly commission',
            AMOUNT: '€2,000',
            CHALLENGE: 'Free FTMO Challenge',
            CHALLENGE_VALUE: '$50,000'
          },
          PLATINUM: {
            TITLE: 'PLATINUM+',
            COMMISSION: '20%',
            MONTHLY: 'Required Monthly commission',
            AMOUNT: '€5,000',
            CHALLENGE: 'Free FTMO Challenge',
            CHALLENGE_VALUE: '$100,000'
          }
        },
        REWARD_TITLE: 'Reward for Every New Trader You Recommend',
        REWARD_DESCRIPTION:
          'We will reward you for every new and organic trader joining us through your unique link.\n\nEvery new and organic client who joins us from your referral links will earn you a very generous commission from 8% up to 20% of his/her first paidV Prop TraderChallenge price.',
        LEVELS_TITLE: 'Different levels of partnership',
        LEVELS_DESCRIPTION:
          'Our Affiliate programme now consists of 4 levels that can be achieved on a monthly basis by referring new traders. Each Reward level has its specific conditions. The more clients you refer on a monthly basis, the higher the level you can reach. Each level then brings a different commission percentage ranging from 8% up to 20%.',
        GET_STARTED_TITLE: 'Ready to Get Started?',
        GET_STARTED_DESCRIPTION:
          "Once you're ready, fill register to find the registration form of our Affiliate Programme. Fill out the form and send it to us. We'll promptly reach out to discuss the specific steps and opportunities awaiting you as our valued partner.",
        REGISTER_BUTTON: 'REGISTER',
        REGISTER_DIALOG: {
          TITLE: 'Registration',
          FIRST_NAME: {
            LABEL: 'First Name',
            PLACEHOLDER: 'First Name'
          },
          LAST_NAME: {
            LABEL: 'Last Name',
            PLACEHOLDER: 'Last Name'
          },
          BUTTONS: {
            CONFIRM: 'OK',
            CANCEL: 'Cancel'
          },
          MESSAGES: {
            REQUIRED_FIELDS: 'Please fill in all required fields',
            SUBMIT_SUCCESS: 'Registration submitted successfully',
            SUBMIT_FAILED: 'Registration failed'
          }
        }
      },
      MY_TICKETS: {
        TITLE: 'My Tickets',
        REQUEST_NUMBER: 'Request Number',
        DESCRIPTION: 'Description',
        REPLY_CONTENT: 'Reply Content',
        CREATE_TIME: 'Create Time',
        ADD: 'Add',
        ADD_TICKET: 'Add Ticket',
        ADD_TICKET_DESCRIPTION: 'Please enter your description',
        ADD_TICKET_CONFIRM: 'OK',
        MESSAGES: {
          REQUIRED: {
            DESCRIPTION: 'Please enter description'
          },
          SUCCESS: {
            CREATED: 'Ticket created successfully'
          }
        }
      }
    },
    SECURITY_MANAGEMENT: {
      TITLE: 'Security Management',
      OLD_PASSWORD: 'Old Password',
      NEW_PASSWORD: 'New Password',
      CONFIRM_PASSWORD: 'Confirm Password',
      SAVE: 'Save',
      MESSAGES: {
        SUCCESS: {
          PASSWORD_CHANGED: 'Password changed successfully'
        },
        ERROR: {
          REQUIRED: {
            PASSWORD: 'Please enter password'
          },
          INVALID: {
            PASSWORD: 'Password must be at least 8 characters'
          },
          PASSWORD_MISMATCH: 'Passwords do not match',
          CHANGE_FAILED: 'Failed to change password'
        }
      }
    },
    INFORMATION: {
      TITLE: 'Information',
      BASIC_INFORMATION: 'Basic information',
      ID_INFORMATION: 'ID information',
      FIRST_NAME: 'First Name',
      LAST_NAME: 'Last Name',
      GENDER: 'Gender',
      BIRTH_DAY: 'Birth Day',
      NATIONALITY: 'Nationality',
      AREA_CODE: 'Area Code',
      PHONE_NUMBER: 'Phone Number',
      CARD_TYPE: 'Card Type',
      ID_NUMBER: 'ID Number',
      FRONT_IMAGE: 'Front Image',
      REVERSE_IMAGE: 'Reverse Image',
      SAVE: 'Save',
      MESSAGES: {
        SUCCESS: {
          INFO_SAVED: 'Information saved successfully'
        },
        ERROR: {
          REQUIRED: {
            FIRST_NAME: 'Please enter first name',
            LAST_NAME: 'Please enter last name',
            GENDER: 'Please select gender',
            BIRTH_DAY: 'Please select birth day',
            NATIONALITY: 'Please select nationality',
            AREA_CODE: 'Please select area code',
            PHONE_NUMBER: 'Please enter phone number',
            CARD_TYPE: 'Please select card type',
            ID_NUMBER: 'Please enter ID number',
            FRONT_IMAGE: 'Please upload front image',
            REVERSE_IMAGE: 'Please upload reverse image'
          },
          SAVE_FAILED: 'Failed to save information'
        },
        NATIONALITY_RESTRICTION:
          'We do not offer our services to residents of certain jurisdictions such as Canada, Malaysia, Romania, Singapore, the United States and to jurisdictions on the FATF and EU/UN sanctions lists.'
      }
    },
    BANK: {
      TITLE: 'Bank',
      ACCOUNT_TYPE: 'Account type',
      BANK_NAME: 'Bank name',
      ACCOUNT_NUMBER: 'Account number',
      ACCOUNT_NAME: 'Account name',
      DIGITAL_CURRENCY_ADDRESS: 'Digital currency address',
      STATUS: 'Status',
      ADD_BANK_BTN: 'Add bank',
      MESSAGES: {
        SUCCESS: {
          BANK_ADDED: 'Bank added successfully',
          BANK_UPDATED: 'Bank updated successfully'
        },
        ERROR: {
          ADD_FAILED: 'Failed to add bank',
          UPDATE_FAILED: 'Failed to update bank',
          UPDATE_STATE_FAILED: 'Failed to update bank state'
        }
      },
      STATUS_TEXT: {
        ENABLE: 'Enable',
        DISABLE: 'Disable'
      },
      DISABLE_CONFIRM: 'Are you sure you want to disable this bank account?',
      DIALOG: {
        TITLE: 'illustrate',
        CONFIRM: 'Sure',
        CANCEL: 'Cancel'
      },
      ADD_BANK: {
        TITLE: 'Add bank',
        ACCOUNT_TYPE: {
          LABEL: 'Account type',
          PLACEHOLDER: 'Please select'
        },
        CURRENCY: {
          LABEL: 'Currency',
          PLACEHOLDER: 'Please select'
        },
        BANK_NAME: {
          LABEL: 'Bank name',
          PLACEHOLDER: 'Please enter bank name'
        },
        BANK_CODE: {
          LABEL: 'Bank code',
          PLACEHOLDER: 'Please enter'
        },
        ACCOUNT_NUMBER: {
          LABEL: 'Account number',
          PLACEHOLDER: 'Please enter'
        },
        ACCOUNT_NAME: {
          LABEL: 'Account name',
          PLACEHOLDER: 'Please enter'
        },
        DIGITAL_CURRENCY_ADDRESS: {
          LABEL: 'Digital currency address',
          PLACEHOLDER: 'Please enter digital currency address'
        },
        IFSC: {
          LABEL: 'IFSC',
          PLACEHOLDER: 'Please enter IFSC'
        },
        SAVE: 'Save',
        ACCOUNT_TYPES: {
          DIGITAL_CURRENCY: 'Digital currency',
          BANK_CARD: 'Bank card',
          PERFECT_MONEY: 'PerfectMoney'
        }
      }
    },
    PAY_OUT: {
      TITLE: 'Pay out',
      DESCRIPTION:
        'Use this form to request a new payout, we will verify and get in touch with you for further advancements',
      NOTE_TITLE: 'Trading Account',
      NOTE: 'Note',
      NOTE_1: 'ALL TRADES MUST BE CLOSED INCLUDING PENDING ORDERS.',
      NOTE_2:
        'Please wait for at least 15 mins after you close your latest trade to request a payout.',
      NOTE_3: 'Minimum amount for an eligible payout is 50.',
      NOTE_4:
        'Cannot trade during the withdrawal process. You can continue trading after the withdrawal is completed.',
      TRADING_ACCOUNT: 'Trading Account',
      PROP_TRADER_ACCOUNT: 'Prop Trader Account',
      SELECT_ACCOUNT: 'Prop Trader Account',
      AVAILABLE_CASH: 'Amount of cash available:',
      SUBMIT: 'Submit',
      MESSAGES: {
        SELECT_ACCOUNT: 'Please select an account',
        SUCCESS: 'Request submitted successfully',
        ERROR: 'Failed to submit request'
      }
    }
  },
  PROMOTIONS: {
    TITLE: 'Promotions',
    PROMOTION: {
      TIME_LABEL: 'Activity time:',
      DETAIL_TITLE: 'Detail'
    },
    DETAIL: {
      PARTICIPATE_BTN: 'Participate now'
    }
  },
  MY_BILLING: {
    TITLE: 'My Billing',
    TABS: {
      ALL: 'ALL',
      WAITING: 'WAITING',
      SUCCESS: 'SUCCESS',
      FAIL: 'FAIL'
    },
    LABELS: {
      PAY: 'Pay',
      PROP_TRADER_CHALLENGE: 'Prop Trader Challenge',
      ACCOUNT_SIZE: 'Account Size',
      PROFORMA_NO: 'Proforma no:',
      DATES: 'Dates:',
      AMOUNT_TO_PAY: 'Amount To Pay',
      ORDER: 'Order',
      ACCOUNT: 'Account'
    },
    BUTTONS: {
      PAY: '$',
      ADD_CHALLENGE: 'Add Challenge'
    }
  },
  MY_COUPONS: {
    TITLE: 'My Coupons',
    TABS: {
      REFERRAL: 'Referral Coupon',
      LOYALTY: 'Loyalty Coupon',
      VIP: 'VIP Coupon'
    },
    STATUS: {
      VALID: 'Valid',
      USED: 'Used',
      EXPIRED: 'Expired'
    },
    LABELS: {
      INVITE_LINK: 'Invite Link:',
      ACCOUNT_SIZE: 'Account Size:',
      EXPIRE_TIME: 'Expire Time:',
      COUPON: 'Coupon'
    },
    DESCRIPTION: {
      REFERRAL:
        'Friend coupons, you can invite friends, and after your friends successfully purchase, you and your friends will both receive a friend coupon.',
      LOYALTY:
        'Loyalty Reward Coupon. ll evaluate user loyalty and provide coupons to loyal users of the platform. You may get coupons in the following situations: Challenge failure, giving V Prop Trader excellent reviews on social media or other platform promotions to get this coupon.',
      VIP: "VIPExclusive Coupon.V Prop Trader provides strategic cooperation with a wide range of communities. Customers recommended by VEBSON's strategic partners will receive VIP exclusive coupons."
    }
  },
  NOTICE_BAR: {
    NO_MESSAGES: 'No push messages yet'
  },
  // 入金记录相关文本
  DEPOSIT_RECORD: {
    TITLE: 'Deposit Record',
    DATE_RANGE: {
      START_TIME: 'Start Time',
      DEADLINE: 'Deadline'
    },
    TABLE: {
      DATE: 'Date',
      CURRENCY: 'Currency',
      AMOUNT: 'Amount',
      STATUS: 'Status'
    },
    BUTTONS: {
      ADD: 'Add'
    }
  },
  ADD_DEPOSIT_FUNDS: {
    TITLE: 'Add Deposit Funds',
    OPTIONS: {
      USDT: 'USDT-TRC20',
      LOCAL_TRANSFER: 'Local Transfer'
    },
    BUTTONS: {
      SHOW_ALL: 'Show all'
    },
    LOCAL_TRANSFER: {
      TITLE: 'Local Transfer',
      NOTICE:
        'Once you have completed the transfer, please complete the form below and attach a screenshot or photo of your transfer receipt. Please ensure that your full name, account number and transfer amount are clearly displayed on the transfer receipt so that we can process your transfer.',
      BANK_NAME: 'Bank Name',
      ACCOUNT_TITLE: 'Account Title',
      ACCOUNT_NUMBER: 'Account Number',
      TRANSFER_SCREENSHOT: 'Transfer Screenshot',
      UPLOAD_MORE: 'Upload More',
      AMOUNT: 'Please input amount',
      AMOUNT_PLACEHOLDER: 'Please enter',
      EXCHANGE_RATE: 'The current exchange rate is',
      ACTUAL_AMOUNT: 'After the transfer is successful, you will receive',
      MINIMUM_AMOUNT: 'The minimum transfer amount is',
      SUBMIT: 'Submit',
      SUCCESS: 'Submit successfully',
      CONFIRM:
        'Once you successfully complete the challenge and earn profits, you can receive 80% of your trading profits plus a full refund of your challenge fee.\nAre you sure you want to give up on this opportunity?',
      ERRORS: {
        SCREENSHOT_REQUIRED: 'Please upload transfer screenshot',
        AMOUNT_REQUIRED: 'Please input amount',
        MINIMUM_AMOUNT: amount => `The minimum transfer amount is ${amount}`,
        SUBMIT_FAILED: 'Submit failed'
      }
    },
    VARIOUS_TRANSFER: {
      TITLE: 'Various Transfer',
      HOW_TO_DEPOSIT: 'How to deposit',
      NOTICE_ITEMS: {
        STEP_1: '1. Complete the form below and click "submit"',
        STEP_2: '2. You will be redirected to a new window',
        STEP_3: '3. Follow the instructions in the new window to complete the payment'
      },
      AMOUNT: {
        LABEL: 'Please input amount',
        PLACEHOLDER: minAmount => `The minimum deposit amount is ${minAmount} USD`
      },
      EXCHANGE_RATE: 'Exchange Rate',
      REAL_AMOUNT: 'Real Amount',
      REAL_AMOUNT_SUFFIX: 'USDT-TRC20',
      SUBMIT: 'Submit',
      ERRORS: {
        AMOUNT_REQUIRED: 'Please input amount',
        MINIMUM_AMOUNT: minAmount => `The minimum deposit amount is ${minAmount} USD`
      },
      SUCCESS: 'Submit successfully',
      FAILED: 'Submit failed'
    }
  },
  // 出金记录相关文本
  WITHDRAW_RECORD: {
    TITLE: 'Withdraw Record',
    DATE_RANGE: {
      START_TIME: 'Start Time',
      DEADLINE: 'Deadline'
    },
    TABLE: {
      DATE: 'Date',
      ACCOUNT_NO: 'Account No',
      AMOUNT: 'Amount',
      STATUS: 'Status',
      USDT_ADDRESS: 'USDT Address'
    },
    BUTTONS: {
      ADD: 'Add'
    }
  },
  ADD_WITHDRAW_FUNDS: {
    TITLE: 'Add Withdraw Funds',
    ACCOUNT: {
      LABEL: 'Account',
      PLACEHOLDER: 'Please select account'
    },
    AMOUNT: {
      LABEL: 'Please input amount',
      PLACEHOLDER: 'Please enter withdraw amount'
    },
    EXCHANGE_RATE: 'Exchange Rate',
    REAL_AMOUNT: 'Real Amount',
    REAL_AMOUNT_SUFFIX: 'USDT-TRC20',
    SUBMIT: 'Submit',
    SUCCESS: 'Withdraw request submitted successfully',
    FAILED: 'Withdraw request failed',
    ERRORS: {
      AMOUNT_REQUIRED: 'Please input amount',
      MINIMUM_AMOUNT: minAmount => `The minimum withdraw amount is ${minAmount} USD`,
      PLEASE_SELECT_CURRENCY: 'Please select currency'
    }
  },
  FAQ: {
    TITLE: 'Frequently Asked Questions',
    SEARCH_PLACEHOLDER: 'Please enter your question'
  },
  // 网络状态相关文本
  NETWORK: {
    MESSAGE: {
      ONLINE: 'Network connection restored',
      OFFLINE: 'Network connection lost, some features may be unavailable',
      OFFLINE_LIMITED: 'You are currently offline, some features are limited',
      REDIRECT_HOME: 'Network connection lost, redirecting to home page',
      OPERATION_FAILED: 'Network connection lost, operation cannot be completed',
      CHECK_SETTINGS: 'Network connection error, please check your network settings',
      REQUEST_FAILED: 'Network connection error, request failed',
      SLOW: 'Network is slow, please wait...',
      TIMEOUT: 'Network timeout, please try again',
      CHUNK_LOAD_FAILED: 'Failed to load resources, please check your network',
      RETRY: 'Retry'
    }
  },
  AD: {
    DOWNLOAD_APP_CONTENT:
      'Get the best trading experience with our mobile app. Download now for enhanced features and seamless trading on the go.',
    ERRORS: {
      FETCH_FAILED: 'Failed to get download link',
      LINK_NOT_AVAILABLE: 'Download link not available',
      HANDLE_FAILED: 'Failed to handle download'
    }
  },
  PRIVACY_POLICY: {
    TITLE: 'Privacy Policy',
    CONTENT: {
      LOADING_ERROR: 'Failed to load privacy policy content'
    }
  },
  GUIDE: {
    STEP01: {
      TITLE: 'Prop Trader',
      DESC: 'Prop Trader is a forex trading evaluation platform with {highlight} the lowest participation funds in the world {/highlight}, helping traders obtain funding accounts through evaluation challenges.',
      NEXT_BTN: 'Next',
      LI01: 'Reward up to 80% of simulated profits',
      LI02: 'Refundable Fees',
      LI03: 'Performance Coaching Sessions',
      LI04: 'All - Trading Tools & Services'
    },
    STEP02: {
      TITLE: 'Easy Access',
      DESC: 'Users only need to pay a minimum of the challenge fee {highlight}$19.8, lower threshold than other trading platforms and do not need to bear any capital losses{/highlight}',
      NEXT_BTN: 'Next',
      DESC1:
        'These include – Profit Target，Maximum Daily Loss, Maximum Loss，Minimum trading days',
      CARD_STEP_01: 'STEP 01',
      CARD_STEP_01_TITLE: 'Challenge Phase',
      CARD_STEP_LI_01: 'Profit target 10%',
      CARD_STEP_LI_02: 'Maximum Loss 10%',
      CARD_STEP_LI_03: 'Maximum Daily Loss 5%',
      CARD_STEP_LI_04: 'Minimum trading days 4',
      CARD_STEP_02: 'STEP 02',
      CARD_STEP_02_TITLE: 'Evalution Phase',
      CARD_STEP_02_LI_01: 'Profit target 5%'
    },
    STEP03: {
      TITLE: 'High Pass Rate',
      DESC: '{highlight}80%{/highlight} of traders passed the second challenge to get funds of {highlight}up to $200,000{/highlight}.',
      NEXT_BTN: 'Next',
      BTN: 'Start',
      CARD_STEP_03: 'STEP 03',
      CARD_TITLE: 'Become An Prop Trader',
      CARD_LI_01: 'No profit target',
      CARD_LI_02: 'Maximum Loss 10%',
      CARD_LI_03: 'Maximum Daily Loss 5%',
      CARD_LI_04: 'Get refund'
    },
    STEP04: {
      TITLE: 'Convenient Payout Options',
      DESC: 'All payouts can be requested through Rise which allows to use up to 4 payment options, {highlight}Easypaisa、JazzCash、USDT、Local bank transfer{/highlight}',
      NEXT_BTN: 'Next'
    },
    STEP05: {
      TITLE: 'High user popularity',
      DESC: 'Join the choice of more than {highlight}100,000 traders{/highlight} around the world.',
      APPLY_BTN: 'Apply now'
    }
  },
  MENU: {
    HOME: 'Home page',
    ACCOUNT: 'Accounts Overview',
    PERSONAL: 'Personal Center',
    ACADEMY: 'Academy',
    LEADERBOARD: 'Leaderboard',
    FAQ: 'FAQS',
    LOGOUT: 'Logout',
    PROMOTIONS: 'Promotions',
    BILLING: 'Billing'
  },
  HOME: {
    BANNER: {
      TITLE: 'Your Skills.Big Profit',
      DESC: 'Master your trading skills to get up to a $200,000 account and up to 80% of your simulated profits.No need for principal. Trade with our funds.',
      TRADERS: 'Traders',
      REVIEWS: 'Reviews',
      ACHIEVABLE: 'Achievable',
      PROFIT_TARGET: 'Profit Targets',
      HIGH_SUCCESS: 'High success rate',
      UP_TO: 'Up to',
      SIMULATED_FUNDS: 'Simulated Funds',
      START_FROM: 'Start from only',
      START_FROM_ONLY: 'Start from only $19.8',
      VEBSON_LTD: 'Vebson Ltd',
      REVIEWS70_GREAT: 'Reviews70 Great'
    },
    ACCOUNTSIZE: {
      TITLE: 'Choose Your Account Size',
      CHALLENGE2: '2 Phase Challenge',
      CHALLENGE2_TITLE: '2-step Evaluation Process',
      CHALLENGE1: '1 Phase Challenge',
      CHALLENGE1_TITLE: '1-step Evaluation Process',
      FREE: 'Free Trial',
      FREE_TITLE: 'An abridged version of an Challenge',
      DESC2:
        'We designed a 2-step Evaluation Process based on certain Trading Objectives.These include – Profit Target，Maximum Daily Loss,Maximum Loss，Minimum trading days',
      DESC1:
        'The 1 Phase Challenge is a straightforward model designed to help traders achieve funded account status with clear rules and minimal hurdles. This program emphasizes discipline and consistency, providing traders with tools to succeed.',
      DESC_FREE:
        'We offer a Free Trial account, which is an abridged version of an Challenge. The purpose of the Free Trial is to serve our new clients to see how it works and assess their trading skills to see if they have what it takes to pass an Challenge and Verification.',
      START: 'Start',
      CHALLENGE_NOW: 'Challenge Now',
      STEP: 'Step',
      TRADING_CONDITION: 'Trading conditions',
      CHALLENGE: 'Challenge',
      TOAST: 'The functionality is still being improved',
      CHAT: 'Live Chat'
    },
    TERMS: {
      PLEASE_CHECK: 'Please check',
      TERMS_OF_USE: 'Terms of Use',
      FOR_DETAILED_INFO: 'for detailed info',
      TITLE: 'Terms of Use In A Fully Simulated Environment',
      instantMessageTitle1: "1. It's All About Discipline And Consistency.",
      instantMessageContent1:
        "No need to rush, you don't build a life in a day. There is plenty of time to pass the evaluation successfully, being dynamic is crucial.<br/>",

      instantMessageTitle2: '2. Trading Behaviour and Rules',
      instantMessageContent2: `We offer an Instant Account that gives you direct access to become a Prop Trader.<br/><br/>In the event of a breach of any of the rules referred to in this section, all positions on the platform shall be closed immediately, the Customer's Account will be closed and the right to any reward will be revoked.<br/><br/>   
       2.1. 3% Maximum Daily Loss Limit<br/>
    This rule can also be called “trader’s daily stop-loss”. According to our rules, this is set as 3% from the initial account balance. The rule says that at any moment of the day [CE(S)T = Central European (Summer) Time], the result of all closed positions in sum with the currently open floating P/Ls (profits/losses) must not hit the determined daily loss limit. The counting formula:
    <br/>
    Current daily loss = results of closed positions of this day + result of open positions.
    <br/><br/>
    2.2. 5% Maximum Trailing Loss Limit<br/>
    This rule can also be called “account stop-loss”. The equity of the trading account must not, at any moment during the account duration, decline below 95% of the initial account balance. For a V Prop Trader Challenge with a balance of $100,000, it means that the account lowest possible equity can be $95,000. Again, this is a sum of both closed and open positions (account equity, not balance). The logic of the calculation is the same as with the Maximum Daily Loss; the only difference is that it’s not limited to one day but the entire duration of the testing period. The limit is inclusive of commissions and swaps. 5% of the initial account balance gives trader enough space to prove that his/her account is suitable for the investment. It is a buffer that should keep the trader in the game even if there were some initial losses. The investor has an assurance that the trader’s account cannot decline below 95% of its value under any circumstance.
    <br/><br/>
    2.3. Weekend Holding and News Trading on the Zero Master account<br/>
    You are not allowed to hold trades during news and over the weekend on the Zero Master account. A position cannot be held or opened 10 minutes before and after a high-impact news event (20 minutes total) on the affected currency. An open trade in this window on the affected currency or holding a position over the weekend will result in a violation of the account. We use FXStreet as our news calendar source.
    <br/><br/>
    2.4. Trading Strategy<br/>
    Trade the way you want. Use an "EA", trade lot sizes as big as the leverage and rules allow for as long as it is not: Gap trading, high frequency trading, server spamming, latency arbitrage, toxic trading flow, hedging, long short arbitrage, reverse arbitrage, tick scalping, server execution, opposite account trading, which are all prohibited. Also, copy trading or account management by a third-party vendor is prohibited. Such activities with Funding Pips will result in account termination. Keep in mind that using a third-party Expert Advisor is allowed as long as it is a trade or risk manager. Using any other third-party Expert Advisor is not allowed. This will lead to a denial of the evaluation or reward and closure of the account.
    <br/><br/>
    2.5. 15% Consistency Score<br/>
    You need to meet the 15% consistency score on the Master account to request a reward. If you do not meet the 15% consistency score, you can continue trading until you meet the consistency score. This means that the biggest winning day can not exceed 15% of the profits.
    <br/><br/>
    2.6. Maximum 1% Risk Limit<br/>
    The 1% maximum risk limit rule means that your floating profit and loss (PnL) must not exceed -1% of the account size. If your floating PnL drops below -1%, the account will be closed.
    <br/><br/>
    2.7. 7 Minimum Profitable Days<br/>
    You must achieve at least 7 minimum profitable days by the end of each 30-day period. The first 30-day period begins on the day of your first trade. A minimum profitable day is only counted if the day’s profit is at least 0.25% of the account balance. The 30-day period resets either at the end of each cycle or upon the processing of a reward. Failure to meet this requirement by the end of any 30-day period will result in a rule violation.
    <br/><br/>
    Remember! YOUR IDEAS, OUR RISK. YOU CANNOT CHEAT YOUR WAY IN.`,

      instantMessageTitle3: '3. Account Credentials',
      instantMessageContent3:
        'Once the evaluation program is purchased the trader will receive the login credentials immediately, changing the account credentials is prohibited under any circumstances, if a trader changes the credentials the account will be suspended. V Prop Trader is constantly looking for skillful traders to grow with over the long run, it is crucial to be the trader, YOUR IDEAS OUR RISK. A trader cannot use signal bots, trade management services, or trade copiers. V Prop Trader is constantly monitoring the activities of traders, and a breach of any rule will result in account suspension.<br/><br/>',

      instantMessageTitle4: '4. Rewards',
      instantMessageContent4:
        '4.1. Bi-Weekly Reward + 95% Reward Split<br/><br/>A trader is eligible to request a reward after 14 days from the first executed trade on the Funded account, with a 95% reward split, provided the following criteria are met:<br/><br/>4.1.1. 15% Consistency score<br/>A 15% consistency score is achieved, as outlined in rule 2.5.<br/><br/>4.1.2. 3% Safety Cushion<br/>The first 3% profit generated on the Instant account can not be requested as a reward and acts as a safety cushion to protect your account from hitting the 3% daily loss limit by requesting a reward.<br/><br/>4.1.3. Biggest Loss Cannot Exceed Biggest Win<br/>The biggest loss on the account must not exceed the biggest win. If this condition is not met, you must continue trading until the biggest loss no longer exceeds the biggest win.<br/>',

      instantMessageTitle5: '5. Refunds',
      instantMessageContent5: 'The evaluation fee is non-refundable.<br/>',

      instantMessageTitle6: '6. IP Address',
      instantMessageContent6:
        'You are free to travel and access your Prop Trader account from anywhere. Using the same IP address is not a necessity. However, for the integrity of our platform, we do monitor IP activity to ensure that any changes follow a consistent and realistic pattern.<br/><br/>If our Team detects an unrealistic change in your IP activity, they may reach out to you for verification purposes. In such cases, you may be asked to provide supporting documentation to confirm your location. Acceptable forms of proof may include<br/><br/>A plane ticket or boarding pass indicating your travel details.<br/>A passport stamp showing entry into the new region.<br/>A live video demonstrating your presence at the new location.<br/>This verification process is designed to safeguard your account and ensure that only authorized individuals have access.',
      step1MessageTitle1: "1. It's All About Discipline And Consistency.",
      step1MessageContent1:
        "No need to rush, you don't build a life in a day. There is plenty of time to pass the evaluation successfully, being dynamic is crucial.<br/>",

      step1MessageTitle2: '2. Trading Behaviour and Rules',
      step1MessageContent2: `We offer a 1-Step Evaluation course which is based on Challenge Phase, which you need to pass to become a Prop trader aka funded trader. It's crucial that you have a dynamic trading system & risk management profile to pass the evaluation course.<br/><br/>In the event of a breach of any of the rules referred to in this section, all positions on the platform shall be closed immediately, the Customer's Account will be closed and the right to any reward will be revoked.<br/><br/>
        2.1. The Challenge Phase (Phase I)<br/>
        The Challenge phase is to test your trading skills while defining yourself as a trader. During the student phase, you must achieve a profit target of 10% without breaching any other rule and have 4 minimum trading days.
        <br/><br/>
        2.2. 4% Maximum Daily Loss Limit<br/>
        This rule can also be called “trader’s daily stop-loss”. According to our rules, this is set as 4% from the initial account balance. The rule says that at any moment of the day [CE(S)T = Central European (Summer) Time], the result of all closed positions in sum with the currently open floating P/Ls (profits/losses) must not hit the determined daily loss limit. The counting formula:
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
      This rule can also be called “trader’s daily stop-loss”. According to our rules, this is set as 5% from the initial account balance. The rule says that at any moment of the day [CE(S)T = Central European (Summer) Time], the result of all closed positions in sum with the currently open floating P/Ls (profits/losses) must not hit the determined daily loss limit. The counting formula:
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
    }
  },
  TRADING_CONDITION: {
    VEBSON_PROP_CHALLENGE: 'Prop Trader Challenge',
    TRADING_CONDITION: 'Trading Conditions',
    ACCOUNT_BALANCE: 'Account Balance（USD）',
    STEP_01: 'Step 01',
    STEP_02: 'Step 02',
    STEP_03: 'Step 03',
    FEES: 'Fees',
    PROFIT_TARGET: 'Profit Target',
    MAX_DAILY_LOSS: 'Maximum Daily Loss',
    MAX_TOTAL_LOSS: 'Maximum Total Loss',
    MIN_TRADING_DAYS: 'Minimum Trading Days',
    TOTAL_TRADING_PERIOD: 'Total Trading Period',
    CHALLENGE: 'Challenge'
  },
  STEP: {
    TITLE: 'How the Prop Trader Challeng Works',
    DESC: 'Successfully pass the Challenge Phase and Evaluation Phase to become an Prop Trader.',
    STEP: 'STEP 0',
    CHALLENGE_PHASE: 'Challenge Phase',
    CHALLENGE_PHASE_DESC:
      'The Vebson Challenge is designed to educate traders and help them master effective trading habits. Participants showcase their skills by adhering to our Trading Objectives, which are based on essential risk management principles. Upon successfully completing the Vebson Challenge, traders advance to the evaluation phase.',
    EVALUATION_PHASE: 'Evaluation Phase',
    EVALUATION_PHASE_DESC:
      'The evaluation stage confirms the skills traders showcased during the Vebson Challenge. In this phase, the Trading Objectives are simplified, with the Profit Target reduced by half, while the Maximum Loss Rules remain unchanged. Upon successful completion, traders are recognized as Prop Traders.',
    BECOME_PROP_TRADER: 'Become An Prop Trader',
    BECOME_PROP_TRADER_DESC:
      'By successfully completing both phases, traders demonstrate their mastery of trading. As a Prop Trader, they are granted access to a funded trading account, allowing them to trade and earn profits. Additionally, Prop Traders are eligible for a refund of the fee paid during the Challenge phase.',
    CHALLENGE: 'Challenge'
  },
  // 正尝试唤起app，请稍等
  LOADINGSTR: 'We are trying to activate the app. Please wait a moment.',
  ORIGIN_IFRAME: {
    PAY: 'pay',
    DEPOSIT: 'deposit',
    CANCEL: 'Cancel',
    CONFIRM_BTN: 'Sure',
    CONFIRM: {
      [BACK_ORIGIN_IFRAME_KEYS.PAY]:
        'Once you successfully complete the challenge and earn profits, you can receive 80% of your trading profits plus a full refund of your challenge fee.\n Are you sure you want to give up on this opportunity?'
    }
  }
}

// 枚举文本映射
export const ENUMS = {
  ACCOUNT_TYPE: {
    DIGITAL_CURRENCY: 'Digital currency',
    BANK_CARD: 'Bank card',
    PERFECT_MONEY: 'PerfectMoney'
  },
  BANK_STATE: {
    ENABLED: 'Enable',
    DISABLED: 'Disable'
  },
  CARD_TYPE: {
    ID_CARD: 'ID Card',
    PASSPORT: 'Passport'
  },
  GENDER: {
    MALE: 'Male',
    FEMALE: 'Female'
  },
  INFO_COMPLETE_PROGRESS: {
    PENDING_BASIC_INFO: 'Pending Basic Info',
    PENDING_KYC: 'Pending KYC',
    REVIEWING: 'Reviewing',
    COMPLETED: 'Completed'
  },
  ACCOUNT_TASK_STATE: {
    ONGOING: 'Ongoing',
    FAILED: 'Failed',
    CANCELED: 'Canceled'
  },
  WITHDRAW_TYPE: {
    REWARD: 'Reward',
    COMMISSION: 'Commission'
  }
}
