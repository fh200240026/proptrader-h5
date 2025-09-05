export const BACK_ORIGIN_IFRAME_KEYS = {
  PAY: 'pay',
  PAY_TITLE: 'Pay'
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
    HOME: 'Home',
    SUBMIT: 'Submit',
    OK: 'OK',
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
    REMEMBER_ME: 'Remember me',
    INVITE_FRIENDS: 'Invite friends',
    COPY: 'Copy',
    RESET: 'Reset',
    BACK: 'Back',
    REFRESH: 'Refresh',
    CREDENTIALS: 'Credentials',
    LOGIN_INFO: 'Login Info',
    CHALLENGE_PHASE_CERTIFICATE: 'Challenge Phase Certificate',
    EVALUATION_PHASE_CERTIFICATE: 'Evaluation Phase Certificate',
    CHALLENGE_PHASE_RESULT: 'Challenge Phase Result',
    EVALUATION_PHASE_RESULT: 'Evaluation Phase Result'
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
    COUNTRY: 'Select Country',
    LANGUAGE: 'Select Language',
    REGISTER_TYPE: 'Select Register Type'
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
    DESCRIPTION: 'Overview of currently most profitable active Prop Trader Accounts.',
    ALL: 'All',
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
        'Successfully pass the Challenge Phase and Evaluation Phase to become a Prop Trader.'
    },
    STEP_1: {
      NUMBER: 'STEP 01',
      TITLE: 'Challenge Phase',
      DESCRIPTION:
        'The V Prop Trader Challenge is designed to educate traders and help them master effective trading habits. Participants showcase their skills by adhering to our Trading Objectives, which are based on essential risk management principles. Upon successfully completing the V Prop Trader Challenge, traders advance to the evaluation phase.',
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
        'The evaluation stage confirms the skills traders showcased during the V Prop Trader Challenge. In this phase, the Trading Objectives are simplified, with the Profit Target reduced by half, while the Maximum Loss Rules remain unchanged. Upon successful completion, traders are recognized as Prop Traders.',
      RULES: {
        PROFIT: 'Profit target 5%',
        LOSS: 'Loss limits 10%',
        TIME: 'No time limit'
      }
    },
    STEP_3: {
      NUMBER: 'STEP 03',
      TITLE: 'Become a Prop Trader',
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
      message: `The fee is reimbursed to you with the first reward when you become a V Prop Trader.`,
      message_two: `The fee is reimbursed to you with the first reward when you become a V Prop Trader.`,
      message_instant: `The evaluation fee is non-refundable.`,
      message_climber: `All fees for the Climber program are non-refundable. You will only get a challenge fee refund upon reaching funded stage.
`
    },
    profitTarget: {
      title: 'Profit Target',
      message: `The Profit Target in an V Prop Trader Challenge is set to 10% of the initial balance . A profit target means that a trader reaches a profit in the sum of closed positions on the assigned trading account anytime within the unlimited Trading Period. Also, please note that in order to proceed to the next phase, all positions must be closed. For example: If you trade V Prop Trader Challenge with a $100,000 account balance, your profit target is $10,000 in an V Prop Trader Challenge.`,
      message_two:
        'The Profit Target in an V Prop Trader Challenge is set to 10% of the initial balance and 5% in the Evaluation. A profit target means that a trader reaches a profit in the sum of closed positions on the assigned trading account anytime within the unlimited Trading Period. Also, please note that in order to proceed to the next phase, all positions must be closed. For example: If you trade V Prop Trader Challenge with a $100,000 account balance, your profit target is $10,000 in an V Prop Trader Challenge and then $5,000 in the Verification.',
      message_instant:
        'The Profit Target in an V Prop Trader Challenge is set to 10% of the initial balance. A profit target means that a trader reaches a profit in the sum of closed positions on the assigned trading account anytime within the unlimited Trading Period. Also, please note that in order to proceed to the next phase, all positions must be closed. For example: If you trade V Prop Trader Challenge with a $100,000 account balance, your profit target is $10,000 in an V Prop Trader Challenge.',
      message_climber: `The Profit Target in an V Prop Trader Challenge is set to 5% of the initial balance and 5% in the Evaluation. A profit target means that a trader reaches a profit in the sum of closed positions on the assigned trading account anytime within the unlimited Trading Period. Also, please note that in order to proceed to the next phase, all positions must be closed. For example: If you trade V Prop Trader Challenge with a $10,000 account balance, your profit target is $500 in an V Prop Trader Challenge and then $500 in the Verification.`,
      message_dynamic:
        'The Profit Target in an V Prop Trader Challenge is set to {targetRate}% of the initial balance. A profit target means that a trader reaches a profit in the sum of closed positions on the assigned trading account anytime within the unlimited Trading Period. Also, please note that in order to proceed to the next phase, all positions must be closed. For example: If you trade V Prop Trader Challenge with a $100,000 account balance, your profit target is ${targetAmount} in an V Prop Trader Challenge.'
    },
    maxDailyLoss: {
      title: 'Maximum Daily Loss',
      message: `This rule can also be called "trader's daily stop-loss". According to our rules, this is set as 4% from the initial account balance. The rule says that at any moment of the day [CE(S)T = Central European (Summer) Time], the result of all closed positions in sum with the currently open floating P/Ls (profits/losses) must not hit the determined daily loss limit. The counting formula:
<br/><br/>
Current daily loss = results of closed positions of this day + result of open positions.
<br/><br/>
For example, in the case of an V Prop Trader Challenge with the initial account balance of $200,000, the Max Daily Loss limit is $8,000. If you happen to lose $6,000 in your closed trades, your account must not decline more than $2,000 this day. It must also not go -$2,000 in your open floating losses. The limit is inclusive of commissions and swaps.
<br/><br/>
Vice versa, if you profit $5,000 in one day, then you can afford to lose $13,000, but not more than that. Once again, be reminded that your Maximum Daily Loss counts your open trades as well. For example, if in one day, you have closed trades with a loss of $6,000 and then you open a new trade that goes into a floating loss of some -$3,700 but ends up positive in the end, unfortunately, it is already too late. In one moment, your daily loss was -$9,700 on the equity, which is more than the permitted loss of $8,000.
<br/><br/>
Be careful as the Maximum Daily Loss resets at midnight CE(S)T! Let's say that one day you had a profit of $4,000. On the same day, you have an open position with a currently floating loss of $11,000. On this day, the maximum daily loss is not violated. The current daily loss is $7,000 ($4,000 closed profit – $11,000 open position). However, if you hold this position with an open loss of $11,000 after midnight, the daily loss limit will be violated. This is because your previous day profit doesn't count to a new day and the open loss of $11,000 exceeds the max daily permitted loss of $8,000.
<br/><br/>
The size of the Maximum Daily Loss gives trader enough space for trading and it guarantees a clearly defined daily risk to the investor. Both the trader and investor benefit from this rule as the account value will not drop below the limit. That's also why the Maximum Daily Loss limit includes your possible floating losses.`,
      message_two: `This rule can also be called "trader's daily stop-loss". According to our rules, this is set as 5% from the initial account balance. The rule says that at any moment of the day [CE(S)T = Central European (Summer) Time], the result of all closed positions in sum with the currently open floating P/Ls (profits/losses) must not hit the determined daily loss limit. The counting formula:
<br/><br/>
Current daily loss = results of closed positions of this day + result of open positions.
<br/><br/>
For example, in the case of an V Prop Trader Challenge with the initial account balance of $200,000, the Max Daily Loss limit is $10,000. If you happen to lose $8,000 in your closed trades, your account must not decline more than $2,000 this day. It must also not go -$2,000 in your open floating losses. The limit is inclusive of commissions and swaps.
<br/><br/>
Vice versa, if you profit $5,000 in one day, then you can afford to lose $15,000, but not more than that. Once again, be reminded that your Maximum Daily Loss counts your open trades as well. For example, if in one day, you have closed trades with a loss of $6,000 and then you open a new trade that goes into a floating loss of some -$5,700 but ends up positive in the end, unfortunately, it is already too late. In one moment, your daily loss was -$11,700 on the equity, which is more than the permitted loss of $10,000.
<br/><br/>
Be careful as the Maximum Daily Loss resets at midnight CE(S)T! Let’s say that one day you had a profit of $4,000. On the same day, you have an open position with a currently floating loss of $13,000. On this day, the maximum daily loss is not violated. The current daily loss is $9,000 ($4,000 closed profit – $13,000 open position). However, if you hold this position with an open loss of $13,000 after midnight, the daily loss limit will be violated. This is because your previous day profit doesn’t count to a new day and the open loss of $13,000 exceeds the max daily permitted loss of $10,000.
<br/><br/>
The size of the Maximum Daily Loss gives trader enough space for trading and it guarantees a clearly defined daily risk to the investor. Both the trader and investor benefit from this rule as the account value will not drop below the limit. That’s also why the Maximum Daily Loss limit includes your possible floating losses.`,
      message_instant: `This rule can also be called "trader's daily stop-loss". According to our rules, this is set as 3% from the initial account balance. The rule says that at any moment of the day [CE(S)T = Central European (Summer) Time], the result of all closed positions in sum with the currently open floating P/Ls (profits/losses) must not hit the determined daily loss limit. The counting formula:
<br/><br/>
Current daily loss = results of closed positions of this day + result of open positions.
<br/><br/>
For example, in the case of an V Prop Trader Challenge with the initial account balance of $200,000, the Max Daily Loss limit is $6,000. If you happen to lose $4,000 in your closed trades, your account must not decline more than $2,000 this day. It must also not go -$2,000 in your open floating losses. The limit is inclusive of commissions and swaps.
<br/><br/>
Vice versa, if you profit $5,000 in one day, then you can afford to lose $11,000, but not more than that. Once again, be reminded that your Maximum Daily Loss counts your open trades as well. For example, if in one day, you have closed trades with a loss of $4,000 and then you open a new trade that goes into a floating loss of some -$3,700 but ends up positive in the end, unfortunately, it is already too late. In one moment, your daily loss was -$7,700 on the equity, which is more than the permitted loss of $6,000.
<br/><br/>
Be careful as the Maximum Daily Loss resets at midnight CE(S)T! Let's say that one day you had a profit of $4,000. On the same day, you have an open position with a currently floating loss of $7,000. On this day, the maximum daily loss is not violated. The current daily loss is $3,000 ($4,000 closed profit – $7,000 open position). However, if you hold this position with an open loss of $7,000 after midnight, the daily loss limit will be violated. This is because your previous day profit doesn't count to a new day and the open loss of $7,000 exceeds the max daily permitted loss of $6,000.
<br/><br/>
The size of the Maximum Daily Loss gives trader enough space for trading and it guarantees a clearly defined daily risk to the investor. Both the trader and investor benefit from this rule as the account value will not drop below the limit. That's also why the Maximum Daily Loss limit includes your possible floating losses.`,
      message_climber: `This rule can also be called "trader's daily stop-loss". According to our rules, this is set as {dailyLossRate}% from the initial account balance. The rule says that at any moment of the day, the result of all closed positions in sum with the currently open floating P/Ls (profits/losses) must not hit the determined daily loss limit. The counting formula:
<br/><br/>
Current daily loss = results of closed positions of this day + result of open positions.
<br/><br/>
For example, in the case of an V Prop Trader Challenge with the initial account balance of \${balance}, the Max Daily Loss limit is \${maxDailyLoss}. If you happen to lose \${lossExample1} in your closed trades, your account must not decline more than $100 this day. It must also not go -\${lossExample2} in your open floating losses. The limit is inclusive of commissions and swaps.
<br/><br/>
Vice versa, if you profit \${profitExample1} in one day, then you can afford to lose \${lossAffordable}, but not more than that. Once again, be reminded that your Maximum Daily Loss counts your open trades as well. For example, if in one day, you have closed trades with a loss of \${lossExample3} and then you open a new trade that goes into a floating loss of some -\${floatingLoss} but ends up positive in the end, unfortunately, it is already too late. In one moment, your daily loss was -\${totalLoss} on the equity, which is more than the permitted loss of \${maxDailyLoss}.
<br/><br/>
Be careful as the Maximum Daily Loss resets at midnight! Let's say that one day you had a profit of \${dayProfit}. On the same day, you have an open position with a currently floating loss of \${openLoss}. On this day, the maximum daily loss is not violated. The current daily loss is \${currentLoss} (\${dayProfit} closed profit – \${openLoss} open position). However, if you hold this position with an open loss of \${midnightLoss} after midnight, the daily loss limit will be violated. This is because your previous day profit doesn't count to a new day and the open loss of \${midnightLoss} exceeds the max daily permitted loss of \${maxDailyLoss}.
<br/><br/>
The size of the Maximum Daily Loss gives trader enough space for trading and it guarantees a clearly defined daily risk to the investor. Both the trader and investor benefit from this rule as the account value will not drop below the limit. That's also why the Maximum Daily Loss limit includes your possible floating losses.`,
      message_dynamic: `This rule can also be called "trader's daily stop-loss". According to our rules, this is set as {maxDailyLossRate}% from the initial account balance. The rule says that at any moment of the day [CE(S)T = Central European (Summer) Time], the result of all closed positions in sum with the currently open floating P/Ls (profits/losses) must not hit the determined daily loss limit. The counting formula:
<br/><br/>
Current daily loss = results of closed positions of this day + result of open positions.
<br/><br/>
The size of the Maximum Daily Loss gives trader enough space for trading and it guarantees a clearly defined daily risk to the investor. Both the trader and investor benefit from this rule as the account value will not drop below the limit. That's also why the Maximum Daily Loss limit includes your possible floating losses.`
    },
    maxTotalLoss: {
      title: 'Maximum Total Loss',
      message: `This rule can also be called “account stop-loss”. The equity of the trading account must not, at any moment during the account duration, decline below 94% of the initial account balance. For an V Prop Trader Challenge with a balance of $100,000, it means that the account lowest possible equity can be $94,000. Again, this is a sum of both closed and open positions (account equity, not balance). The logic of the calculation is the same as with the Maximum Daily Loss; the only difference is that it’s not limited to one day but the entire duration of the testing period. The limit is inclusive of commissions and swaps. 6% of the initial account balance gives trader enough space to prove that his/her account is suitable for the investment. It is a buffer that should keep the trader in the game even if there were some initial losses. The investor has an assurance that the trader’s account cannot decline below 94% of its value under any circumstance.`,
      message_two: `This rule can also be called “account stop-loss”. The equity of the trading account must not, at any moment during the account duration, decline below 90% of the initial account balance. For an V Prop Trader Challenge with a balance of $100,000, it means that the account lowest possible equity can be $90,000. Again, this is a sum of both closed and open positions (account equity, not balance). The logic of the calculation is the same as with the Maximum Daily Loss; the only difference is that it’s not limited to one day but the entire duration of the testing period. The limit is inclusive of commissions and swaps. 10% of the initial account balance gives trader enough space to prove that his/her account is suitable for the investment. It is a buffer that should keep the trader in the game even if there were some initial losses. The investor has an assurance that the trader’s account cannot decline below 90% of its value under any circumstance.`,
      message_instant: `This rule can also be called "account stop-loss". The equity of the trading account must not, at any moment during the account duration, decline below 95% of the initial account balance. For an V Prop Trader Challenge with a balance of $100,000, it means that the account lowest possible equity can be $95,000. Again, this is a sum of both closed and open positions (account equity, not balance). The logic of the calculation is the same as with the Maximum Daily Loss; the only difference is that it's not limited to one day but the entire duration of the testing period. The limit is inclusive of commissions and swaps. 5% of the initial account balance gives trader enough space to prove that his/her account is suitable for the investment. It is a buffer that should keep the trader in the game even if there were some initial losses. The investor has an assurance that the trader's account cannot decline below 95% of its value under any circumstance.`,
      message_climber: `This rule can also be called "account stop-loss". The equity of the trading account must not, at any moment during the account duration, decline below {remainPercent}% of the initial account balance. For an V Prop Trader Challenge with a balance of \${balance}, it means that the account lowest possible equity can be \${remainAmount}. Again, this is a sum of both closed and open positions (account equity, not balance). The logic of the calculation is the same as with the Maximum Daily Loss; the only difference is that it's not limited to one day but the entire duration of the testing period. The limit is inclusive of commissions and swaps. {maxLossRate}% of the initial account balance gives trader enough space to prove that his/her account is suitable for the investment. It is a buffer that should keep the trader in the game even if there were some initial losses. The investor has an assurance that the trader's account cannot decline below {remainPercent}% of its value under any circumstance.`,
      message_dynamic: `This rule can also be called "account stop-loss". The equity of the trading account must not, at any moment during the account duration, decline below {remainPercent}% of the initial account balance. For an V Prop Trader Challenge with a balance of $100,000, it means that the account lowest possible equity can be \${remainAmount}. Again, this is a sum of both closed and open positions (account equity, not balance). The logic of the calculation is the same as with the Maximum Daily Loss; the only difference is that it's not limited to one day but the entire duration of the testing period. The limit is inclusive of commissions and swaps. {maxLossRate}% of the initial account balance gives trader enough space to prove that his/her account is suitable for the investment. It is a buffer that should keep the trader in the game even if there were some initial losses. The investor has an assurance that the trader's account cannot decline below {remainPercent}% of its value under any circumstance.`
    },
    minTradingDays: {
      title: 'Minimum Trading Days',
      message: `To meet this objective, you must trade for at least 4 days during the current duration cycle. At least one position must be opened on each of these days. A trading day is defined as a day when at least one trade is executed. If a trade is held over multiple days, only the day when the trade was executed is considered to be the trading day.`,
      message_two: `To meet this objective, you must trade for at least 4 days during the current duration cycle. At least one position must be opened on each of these days. A trading day is defined as a day when at least one trade is executed. If a trade is held over multiple days, only the day when the trade was executed is considered to be the trading day.`,
      message_instant: `You must achieve at least 7 minimum profitable days by the end of each 30-day period. The first 30-day period begins on the day of your first trade. A minimum profitable day is only counted if the day's profit is at least 0.25% of the account balance. The 30-day period resets either at the end of each cycle or upon the processing of a reward. Failure to meet this requirement by the end of any 30-day period will result in a rule violation.`,
      message_climber: `To meet this objective, you must trade for at least {tradingDays} days during the current duration cycle. At least one position must be opened on each of these days. A trading day is defined as a day when at least one trade is executed. If a trade is held over multiple days, only the day when the trade was executed is considered to be the trading day.`,
      message_dynamic: `To meet this objective, you must trade for at least {minTradingDays} days during the current duration cycle. At least one position must be opened on each of these days. A trading day is defined as a day when at least one trade is executed. If a trade is held over multiple days, only the day when the trade was executed is considered to be the trading day.`
    },
    tradingPeriod: {
      title: 'Total Trading Period',
      message: `Peace of mind is absolutely crucial in order to be able to fully focus on your trading performance. We don't want to put our traders under unnecessary pressure and therefore, the Trading Period is completely unlimited. With V Prop Trader, you can take as much time as you need to reach your Profit Target.`,
      message_two: `Peace of mind is absolutely crucial in order to be able to fully focus on your trading performance. We don't want to put our traders under unnecessary pressure and therefore, the Trading Period is completely unlimited. With V Prop Trader, you can take as much time as you need to reach your Profit Target.`,
      message_instant: `Peace of mind is absolutely crucial in order to be able to fully focus on your trading performance. We don't want to put our traders under unnecessary pressure and therefore, the Trading Period is completely unlimited. With V Prop Trader, you can take as much time as you need to reach your Profit Target.`
    },
    consistencyRewards: {
      title: 'Consistency Score',
      message_instant: `V Prop Trader has launched a metric called the “Consistency Score”, to enable  traders to track their consistency. This indicator measures the trading consistency of each trader, with a higher value indicating a higher consistency of trades, which could help our traders to achieve better results, which should be the goal for anyone who wants to stay in the trading business for a longer period of time.
<br/><br/>
The formula for calculation of the Consistency Score is simple: (1 – (absolute value of the most profitable or losing day / absolute result of all trading days)) x 100%.
<br/><br/>
Example:<br/>
Trader's results:<br/>
Day 1: +100<br/>
Day 2: -500<br/>
Day 3: +800
<br/><br/>
The biggest daily profit was 800.
The absolute sum of all trading days is 100 + 500 + 800 = 1400.
Consistency Score =(1-(800/1400))x100 = 43%.）`
    }
  },
  ADD_CHALLENGE: {
    TITLE: 'Add Challenge',
    TITLE_PC: 'Configure your requirements and start Prop Trader Challenge',
    CALCULATING_PRICE: 'Calculating price...',
    TRADING_ACCOUNT_CURRENCY: 'Trading Account Currency',
    TRADING_ACCOUNT_CURRENCY_INFO: {
      title: 'Trading Account Currency',
      message:
        "The account currency can't be changed later. The withdrawals can then be converted into any currency in which Prop Trader Challenge accounts are available."
    },
    COUPON_TEXT: {
      SELECTED_COUPONS: 'Selected Coupons ({count})',
      AVAILABLE_COUPONS: '{count} coupons available',
      CHOOSE: 'Choose'
    },
    ACCOUNT_BALANCE: 'Account Balance',
    ACCOUNT_BALANCE_INFO: {
      title: 'Account Balance',
      message:
        'Select your preferred account balance. Higher balances offer greater trading opportunities but also require larger initial investments.'
    },
    CHALLENGE_TYPE: {
      TITLE: 'Challenge Type',
      TWO_PHASE: '2 Phase Challenge',
      ONE_PHASE: '1 Phase Challenge',
      INSTANT: 'Instant',
      ONE_STEP: '1 Step',
      TWO_STEP: '2 Step',
      CLIMBER: 'Climber'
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
    PROMOTION_INFO: `The {balance} USD VBS Free Trial is available for \${price}. This promotion is available only to clients who do not already have an active {balance2} USD VBS Free Trial`,
    BUTTON: {
      CONFIRM: 'Confirm & Proceed to payment',
      FREE_CHALLENGE: 'Free Challenge'
    },
    ESTIMATED_PRICE: {
      LABEL: 'Estimated price'
    },
    PAYMENT_METHOD: 'Payment Method',
    COUPON: 'Coupon',
    NO_COUPONS_AVAILABLE: 'No coupons available yet',
    PLATFORM: 'Platform',
    TERMS_AND_CONDITIONS: 'Terms and Conditions',
    I_AGREE_WITH_ALL_TERMS: 'I agree with all the following terms',
    I_HAVE_READ_TERMS: 'I have read and agreed to the',
    TERMS_OF_USE: 'Terms of Use',
    ALL_INFO_CORRECT: 'All information provided is correct and matches government-issued ID',
    I_HAVE_READ_TERMS_CONDITIONS: 'I have read and agree with the',
    CONFIRM_NOT_US_CITIZEN: 'I confirm that I am not a U.S. citizen or resident',
    TRADING_RULES: 'Trading Rules',
    I_UNDERSTAND: 'I Understand',
    BUY_ONE_GET_ONE_TITLE: 'Buy 1 Get 1 Free',
    BUY_ONE_GET_ONE_INFO:
      'Users who successfully purchased a ${amount} challenge will be entitled to a free ${giftAmount} prop trader challenge.'
  },
  PAY_ORDER: {
    TITLE: 'Pay for the order',
    STATUS: {
      TITLE: 'The order has been received',
      DESCRIPTION:
        'We will start processing your Prop Trader Challenge as soon as we receive the payment. Your login credentials will be emailed to you <b>within 24 hours</b> of receiving the payment.'
    },
    LABELS: {
      ORDER_NUMBER: 'Order number',
      ACCOUNT_SIZE: 'Account Size',
      ACCOUNT_TYPE: 'Account Type',
      COUPON: 'Coupon',
      TRADING_ACCOUNT_CURRENCY: 'Trading Account Currency',
      PLATFORM: 'Platform',
      PAYMENT_METHOD: 'Payment Method',
      TO_BE_PAID: 'To be paid'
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
      RESULT: 'Result:',
      METHOD: 'Account Plan:',
      ACCOUNT_PLAN: '',
      CHALLENGE_TYPE: 'Challenge Type:',
      STAGE: 'Stage:'
    },
    METHOD_TYPES: {
      NORMAL: 'Standard Account',
      FREE: 'Withdrawable Trial Account',
      PAY_LATER: 'Climber Account'
    },
    STEPS: {
      STEP_1: 'Step 1',
      STEP_2: 'Step 2',
      STEP_3: 'Step 3'
    },
    STATUS: {
      SUCCESS: 'Success',
      FAILED: 'Failed',
      ONGOING: 'On Going',
      NOT_STARTED: 'Not Started'
    },
    BUTTONS: {
      CREDENTIALS: 'Credentials',
      LOGIN_INFO: 'Login Info',
      DETAIL: 'Detail',
      CERTIFICATE: 'Certificate',
      TRADING: 'Trading'
    },
    FILTER: {
      ALL: 'ALL',
      FAILED: 'Failed',
      ONGOING: 'Ongoing',
      UNCHALLENGED: 'Unchallenged'
    },
    CREDENTIALS_DIALOG: {
      TITLE: 'Login Info',
      SECTIONS: {
        PLATFORM: 'Platform',
        ACCOUNT_INFORMATION: 'Account Information'
      },
      LABELS: {
        LOGIN: 'Login:',
        MASTER_PASSWORD: 'Master Password',
        READ_ONLY_PASSWORD: 'Read-only password',
        SERVER: 'Server:',
        HOST: 'Host:'
      },
      BUTTONS: {
        CHANGE: 'CHANGE',
        ANDROID: 'Android',
        IOS: 'IOS',
        WEB_TRADING: 'Web trading',
        WINDOWS: 'windows',
        MAC_OS: 'Mac OS',
        IPHONE_IPAD: 'iPhone/iPad',
        ANDROID_TABLET: 'Android/Tablet',
        START_TRADING_NOW: 'Start Trading Now (Browser)',
        BUY_NOW: 'Buy Now'
      },
      BADGES: {
        NEED: 'Need ?'
      },
      MT5_PLATFORM: {
        FREE_ACCOUNT_RESTRICTION_MESSAGE:
          'Free challenge accounts are not available on the MT5 platform. To trade on MT5, please purchase one of the following Challenge products:',
        NON_FREE_ACCOUNT_RESTRICTION_MESSAGE:
          'To trade on MT5, please purchase one of the following Challenge products:'
      },
      PRODUCTS: {
        INSTANT_ACCOUNT: {
          TITLE: 'Instant Account',
          BALANCE: 'Balance: 500USD',
          TYPE: 'Type: V Pro',
          PRICE_TAG: 'Just $ 9.99'
        },
        TWO_STEP_ACCOUNT: {
          TITLE: '2 Step Account',
          BALANCE: 'Balance: 2000USD',
          TYPE: 'Type: V Pro',
          PRICE_TAG: 'Just $ 9.99'
        },
        CLIMBER_ACCOUNT: {
          TITLE: 'Climber Account',
          BALANCE: 'Balance: 2000USD',
          TYPE: 'Type: V Pro',
          PRICE_TAG: 'Step 1 $ 2.99'
        }
      },
      TOOLTIPS: {
        MASTER_PASSWORD:
          'Use this password to log in to your account to execute and manage trades.',
        READ_ONLY_PASSWORD:
          'Use this password to log in to your account to overview your results only. The Investor password is on a read-only basis and does not allow execution or management of trades.'
      },
      SERVER_NAME: 'V Prop Trader-Server',
      PLATFORM: 'MT5',
      FORTEX_LOGIN_GUIDE: 'How to log in to Fortex?',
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
    },
    TABS: {
      ALL: 'All',
      STEP_1: 'Step 1',
      STEP_2: 'Step 2',
      FINAL: 'Final'
    },
    PROGRESS: {
      STEP_1: 'Step 1',
      STEP_2: 'Step 2',
      FINAL: 'Final'
    },
    GOALS: {
      PROFIT: 'Profit Target',
      MAX_DAILY_LOSS: 'Max Daily Loss',
      MAX_LOSS: 'Max Total Loss',
      MIN_TRADING_DAYS: 'Min Trading Days'
    },
    APPEND_TEXT: {
      CHALLENGE: 'Challenge',
      EVALUATION: 'Evaluation',
      PROP_TRADER: 'Prop Trader'
    }
  },
  // ACCOUNT_INTRO: {
  //   TITLE: 'Account introduction',
  //   CHALLENGE: {
  //     TITLE: 'Prop Trader Challenge',
  //     DESCRIPTION:
  //       'Show us your trading skills. Pass the Evaluation Course and receive the Prop Trader Account!',
  //     AMOUNT: 'Trade up to $200,000 Prop Trader Account',
  //     FEATURES: {
  //       FEATURE1: 'We provide you with up to $200,000 Prop Trader Account',
  //       FEATURE2: 'Prove your trading skills',
  //       FEATURE3: 'Full Account Analysis',
  //       FEATURE4: 'Premium Apps'
  //     },
  //     BUTTON: 'START Prop Trader CHALLENGE'
  //   },
  //   FREE_TRIAL: {
  //     TITLE: 'Free Trial',
  //     DESCRIPTION: 'Master your skills',
  //     AMOUNT: 'Practice your trading without risking anything',
  //     FEATURES: {
  //       FEATURE1: 'No eligibility for an Prop Trader Account',
  //       FEATURE2: '14 days',
  //       FEATURE3: 'Basic Account Analysis',
  //       FEATURE4: 'Limited Apps'
  //     },
  //     BUTTON: 'TRY FOR FREE',
  //     TIPS: 'Use this opportunity to get the feel of our Trading Objectives without risking anything. Be disciplined and manage your risk carefully. Our 14-day Free Trial is a shortened version of the Prop Trader Challenge so you practice trading with us. Monitor your performance in the Account.'
  //   }
  // },
  ACCOUNT_INTRO: {
    FREE_CHALLENGE: {
      RIBBON: 'No payment required!',
      TITLE: 'Free Challenge',
      DESCRIPTION: 'Earn profit by completing within 30 days!',
      BUTTON: 'Start Free Challenge',
      FEATURES: {
        FEATURE1: 'Claim your free $1,000 challenge account',
        FEATURE2: 'Complete all challenge steps',
        FEATURE3: 'Request payout'
      }
    },
    PROP_TRADER_CHALLENGE: {
      RIBBON: 'Trade up to $200,000 Prop Trader Account !',
      TITLE: 'Prop Trader Challenge',
      DESCRIPTION:
        'Show us your trading skills. Pass the Evaluation Course and receive the Prop Trader Account!',
      BUTTON: 'Start Prop Trader Challenge',
      FEATURES: {
        FEATURE1: 'We provide you with up to $200,000 Prop Trader Account',
        FEATURE2: 'Prove your trading skills',
        FEATURE3: 'Full Account Analysis',
        FEATURE4: 'Premium Apps'
      }
    }
  },
  // 公共文本
  COMMON: {
    COPY: 'Copy',
    COPY_SUCCESS: 'Copied successfully',
    COPY_FAILED: 'Copy failed',
    NO_CONTENT: 'No content to copy',
    NO_DATA: 'No data',
    VERIFY: 'Verify',
    VERIFIED: 'Verified',
    WALLET_BALANCE: 'Wallet Balance',
    SAVE_THIS_PICTURE: 'Save this Picture',
    SAVE_SUCCESS: 'Save successfully',
    SAVE_FAILED: 'Save failed',
    PASSWORD_UPDATED: 'Password updated successfully',
    STATUS: 'Status',
    PLACEHOLDER: 'Please enter'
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
      FAILED: 'Failed to enter next level',
      NO_LOGIN_ID: 'Failed to get next phase account information'
    }
  },
  // 添加账户详情相关的文本
  ACCOUNT_DETAIL: {
    TITLE: 'Account Detail',
    TRADER_CHALLENGE: {
      TITLE: 'Challenge',
      LABELS: {
        CHALLENGE_TYPE: 'Challenge Type',
        STATUS: 'Status',
        START: 'Start',
        ACCOUNT_SIZE: 'Account Size',
        ACCOUNT_TYPE: 'Account Type',
        CURRENT_PHASE: 'Current Phase',
        PLATFORM: 'Platform',
        LAST_UPDATED: 'Last updated'
      },
      VALUES: {
        CHALLENGE_TYPE: {
          TWO_PHASE: '2 Phase Challenge',
          ONE_PHASE: '1 Phase Challenge'
        },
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
        },
        FLOATING_PNL: {
          LABEL: 'Floating P/L\n${amount}',
          PASS: 'PASS',
          NOT_PASS: 'NOT PASS'
        }
      },
      BUTTONS: {
        START_PHASE_EVALUATION: 'Start Evaluation Step',
        START_PROP_TRADER_ACCOUNT: 'Start Funded Account',
        REFRESH: 'Refresh'
      },
      REFRESH_MESSAGES: {
        LOGIN_REQUIRED: 'Account ID is required for refresh',
        REFRESH_SUCCESS: 'Data refreshed successfully',
        REFRESH_FAILED: 'Failed to refresh data'
      }
    },
    FEATURES: {
      TITLE: 'Features',
      TABLE_HEADERS: {
        FEATURE: 'Feature',
        ALLOWED: 'Allowed',
        RESULT: 'Result'
      },
      NEWS_TRADING: 'News Trading',
      WEEKEND_HOLDING: 'Weekend Holding',
      OVERNIGHT_HOLDING: 'Overnight Holding'
    },
    PAYOUT_CONDITIONS: {
      TITLE: 'Payout Conditions',
      TABLE_HEADERS: {
        CONDITION: 'Payout Conditions',
        RESULTS: 'Results',
        SUMMARY: 'Summary'
      },
      PASS: 'PASS',
      NOT_PASS: 'NOT PASS',
      CONSISTENCY_SCORE: '{percent}% Consistency Score',
      SAFETY_CUSHION: '{percent}% Safety Cushion',
      MAX_LOSS_OVER_MAX_PROFIT: 'Biggest Loss Cannot Exceed Biggest Win',
      YES: 'Yes',
      NO: 'No',
      INFO_MESSAGES: {
        CONSISTENCY_SCORE:
          'You need to meet the {percent}% consistency score on the Instant account to request a reward. If you do not meet the {percent}% consistency score, you can continue trading until you meet the consistency score. This means that the biggest winning day can not exceed {percent}% of the profits.',
        SAFETY_CUSHION:
          'The first {percent}% profit generated on the Instant account can not be requested as a reward and acts as a safety cushion to protect your account from hitting the {percent}% daily loss limit by requesting a reward.',
        MAX_LOSS_OVER_MAX_PROFIT:
          'The biggest loss on the account must not exceed the biggest win. If this condition is not met, you must continue trading until the biggest loss no longer exceeds the biggest win.'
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
        DURATION: 'Duration',
        SERIAL_NUMBER: 'Serial Number',
        TYPE: 'Type',
        TICKET: 'Ticket',
        OPEN: 'Open',
        CLOSE: 'Close',
        VOLUME: 'Volume',
        SYMBOL: 'Symbol',
        OPEN_PRICE: 'Open Price'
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
    PROMOTION_INFO: `The {balance} USD VBS Free Trial is available for \${price}. This promotion is available only to clients who do not already have an active {balance2} USD VBS Free Trial`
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
      TITLE: 'Payout',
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
        BUTTONS: 'Certificate',
        CERTIFICATE: {
          REWARD: 'REWARD',
          PRESENTED_TO: 'Proudly presented to',
          YOUR_REWARD: 'Your reward',
          DATE: 'Date'
        }
      },
      NO_DATA: 'No Data'
    },
    BUTTONS: {
      CHECK: 'Check',
      EDIT: 'Edit',
      LOGOUT: 'Logout',
      DETAILS: 'Details',
      MY_INFORMATION: 'My Information'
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
        COMMISSIONS_LABEL: 'Commissions',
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
          UPDATE_STATE_FAILED: 'Failed to update bank state',
          REQUIRED_FIELD: 'Please enter {field}'
        }
      },
      STATUS_TEXT: {
        ENABLED: 'Enable',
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
        CITY: {
          LABEL: 'City',
          PLACEHOLDER: 'Please enter city'
        },
        MOBILE: {
          LABEL: 'Mobile',
          PLACEHOLDER: 'Please enter',
          HINT: '12-digit number prefixed with 2541 or 2547',
          HINT_KES: '12-digit number prefixed with 2541 or 2547',
          HINT_EGP: '11-digit phone number starting with 01'
        },
        BANK_ACCOUNT_TYPE: {
          LABEL: 'Bank Account Type',
          PLACEHOLDER: 'Please select'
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
      TITLE: 'Payout',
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
      CHOOSE_FUNDED_ACCOUNT_LOGIN_ID: 'Choose Funded Account Login ID',
      SELECT_ACCOUNT: 'Select Account',
      AVAILABLE_CASH: 'Amount of cash available:',
      SUBMIT: 'Submit',
      MESSAGES: {
        SELECT_ACCOUNT: 'Please select an account',
        SUCCESS: 'Request submitted successfully',
        ERROR: 'Failed to submit request'
      },
      ACCOUNT_NOT_AVAILABLE: 'This account is temporarily not available for payment out',
      REASON: 'Reason',
      ACCOUNT_AVAILABLE: 'This account can be used for payment out',
      PAYOUT_NOT_AVAILABLE: {
        TITLE: 'Payout Not Available',
        DESCRIPTION:
          "You have not completed any challenge yet, and therefore cannot request a payout.<br/>Start challenge now — once passed, you'll unlock full access to real profit payouts.",
        PRIMARY_BUTTON_TEXT: 'Start Challenge'
      }
    }
  },
  PROMOTIONS: {
    TITLE: 'Promotions',
    PROMOTION: {
      TIME_LABEL: 'Activity time:',
      DETAIL_TITLE: 'Detail',
      MONDAY: 'Monday',
      TUESDAY: 'Tuesday',
      WEDNESDAY: 'Wednesday',
      THURSDAY: 'Thursday',
      FRIDAY: 'Friday',
      SATURDAY: 'Saturday',
      SUNDAY: 'Sunday'
    },
    DETAIL: {
      PARTICIPATE_BTN: 'Participate now',
      RECEIVE_BTN: 'Receive',
      RECEIVE_SUCCESS: 'Received successfully',
      RECEIVE_SUCCESS_WITH_COUNTDOWN:
        'Received successfully, will redirect to challenge page in {seconds}s',
      RECEIVE_FAILED:
        'Received failed, all coupons have been collected or the collection time has passed'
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
      PROFORMA_NO: 'Proforma no',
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
      COUPON: 'Coupon',
      NO_DATA: 'No Data'
    },
    DESCRIPTION: {
      REFERRAL:
        'Friend coupon, you can invite friends, and when your friend successfully purchases, both you and your friend will receive friend coupons.',
      LOYALTY:
        'Loyalty reward coupon. V Prop Trader will evaluate user loyalty and provide coupons to platform loyal users. You may receive coupons in the following cases: challenge failure, giving V Prop Trader excellent reviews on social media or other platform promotions.',
      VIP: 'VIP exclusive coupon. V Prop Trader provides strategic cooperation with extensive communities. Clients recommended by V Prop Trader strategic partners will receive VIP exclusive coupons.'
    },
    INVITE_QR_CODE: {
      INVITE_TEXT:
        'Bhai, Join [[highlight]]V Prop Trader[[/highlight]] and Buy Get 2 Free Accounts Each',
      SCAN_QR_CODE: '1. Scan the QR code',
      REGISTER_AND_GET: '2. Register and start your challenge',
      SAVE_THIS_PICTURE: 'Save this Picture'
    }
  },
  NOTICE_BAR: {
    NO_MESSAGES: 'No push messages yet',
    SUCCESS_WITHDRAW: '{userName} successfully Withdraw ${payoutAmount}'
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
        MINIMUM_AMOUNT: '{minAmount} is the minimum transfer amount',
        MAX_SCREENSHOTS: 'You can upload a maximum of 3 screenshots',
        SUBMIT_FAILED: 'Submit failed'
      }
    },
    VARIOUS_TRANSFER: {
      TITLE: 'Deposit',
      HOW_TO_DEPOSIT: 'How to deposit',
      NOTICE_ITEMS: {
        STEP_1: '1. Complete the form below and click "submit"',
        STEP_2: '2. You will be redirected to a new window',
        STEP_3: '3. Follow the instructions in the new window to complete the payment'
      },
      AMOUNT: {
        LABEL: 'Please input amount',
        PLACEHOLDER: 'The minimum deposit amount is {minAmount} USD'
      },
      EXCHANGE_RATE: 'Exchange Rate',
      REAL_AMOUNT: 'Real Amount',
      REAL_AMOUNT_SUFFIX: 'USDT-TRC20',
      SUBMIT: 'Submit',
      ERRORS: {
        AMOUNT_REQUIRED: 'Please input amount',
        MINIMUM_AMOUNT: 'The minimum deposit amount is {minAmount} USD'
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
    WITHDRAW_FEE:
      'A ${withdrawFee} fixed withdrawal fee will be charged per transaction. Please confirm your withdrawal amount before submitting.',
    SUBMIT: 'Submit',
    SUCCESS: 'Withdraw request submitted successfully',
    FAILED: 'Withdraw request failed',
    ERRORS: {
      AMOUNT_REQUIRED: 'Please input amount',
      MINIMUM_AMOUNT: `The minimum withdraw amount is {minAmount} USD`,
      PLEASE_SELECT_CURRENCY: 'Please select currency'
    }
  },
  FAQ: {
    TITLE: 'Frequently Asked Questions',
    SEARCH_PLACEHOLDER: 'Please enter your question',
    CHAT: 'Live Chat',
    MY_TICKET: 'My Ticket'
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
      RETRY: 'Retry',
      TIMEOUT: 'Network timeout, please try again'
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
      DESC: 'Prop Trader is a forex trading evaluation platform with [[highlight]]the lowest participation funds in the world[[/highlight]], helping traders obtain funding accounts through evaluation challenges.',
      NEXT_BTN: 'Next',
      LI01: 'Reward up to 80% of simulated profits',
      LI02: 'Refundable Fees',
      LI03: 'Performance Coaching Sessions',
      LI04: 'All - Trading Tools & Services'
    },
    STEP02: {
      TITLE: 'Easy Participation',
      DESC: 'Users only need to pay the minimum challenge fee of [[highlight]]$19.8, which has a lower threshold than other trading platforms and does not require any capital loss[[/highlight]]',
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
      DESC: '[[highlight]]80%[[/highlight]] of traders pass the second stage challenge to get [[highlight]]up to $200,000[[/highlight]] in funding.',
      NEXT_BTN: 'Next',
      BTN: 'Start',
      CARD_STEP_03: 'STEP 03',
      CARD_TITLE: 'Become a Prop Trader',
      CARD_LI_01: 'No profit target',
      CARD_LI_02: 'Maximum Loss 10%',
      CARD_LI_03: 'Maximum Daily Loss 5%',
      CARD_LI_04: 'Get refund'
    },
    STEP04: {
      TITLE: 'Convenient Payment Options',
      DESC: 'All payments can be requested through Rise, supporting up to 4 payment methods, [[highlight]]Easypaisa, JazzCash, USDT, local bank transfer[[/highlight]]',
      NEXT_BTN: 'Next'
    },
    STEP05: {
      TITLE: 'Highly Recognized by Users',
      DESC: 'Join the choice of over [[highlight]]100,000 traders[[/highlight]] worldwide.',
      APPLY_BTN: 'Apply Now'
    }
  },
  MENU: {
    HOME: 'Home',
    LANGUAGE: 'Language',
    BILLING: 'Billing',
    ACCOUNT: 'Account',
    PERSONAL: 'Personal',
    ACADEMY: 'Academy',
    LEADERBOARD: 'Leaderboard',
    FAQ: 'FAQ',
    CHAT: 'Chat',
    PROMOTIONS: 'Promotions',
    LOGOUT: 'Logout',
    FREE_TRIAL: 'Free Trial',
    AFFILIATE: 'Affiliate',
    ABOUT_US: 'About Us',
    DOWNLOAD: 'Download'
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
      RESET_ACCOUNT_RATE: 'Reset Account',
      UP_TO: 'Up to',
      SIMULATED_FUNDS: 'Simulated Funds',
      START_FROM: 'Start from only',
      START_FROM_ONLY: 'Start from only $19.8',
      VEBSON_LTD: 'V Prop Trader Ltd',
      REVIEWS70_GREAT: 'Reviews70 Great',
      JOIN_TRADERS_COUNT: 'Join 100,000+ Traders',
      NORMAL_TEXT: 'Your Skill',
      BOLD_TEXT: ',Big Profit',
      SUBTITLE: 'We fund traders like you to leverage your skills to make big profits',
      AFFILIATE: {
        TITLE: 'Join Affiliate Plan',
        SUBTITLE: 'Earn up to 20%',
        LEARN_MORE_BTN: 'Learn More'
      },
      FREE_2000: {
        TITLE_LINE1: 'Get a free $2000',
        TITLE_LINE2: 'challenge account',
        SUBTITLE: 'Pay only if you succeed',
        CLAIM_NOW_BTN: 'Claim Now'
      },
      BUY1GET1: {
        TITLE_PART1: 'Buy 1',
        TITLE_PART2: 'Get 1 Free',
        SUBTITLE_LINE1: 'Available for $2K to $50K Challenges',
        SUBTITLE_LINE2: '12 May – 15 June',
        GET_IT_BTN: 'Get it'
      },
      SERVICE: {
        TITLE: 'Contact Your Account Manager to get $1K Free Account',
        BUTTON: 'Contact Account Manager',
        PROMOTION_MAIN_TITLE: 'Redeem A Free<br /><span class="highlight">$ 1K</span> Challenge',
        PROMOTION_SUBTITLE: 'Contact Your Account Manager Now!',
        PROMOTION_BUTTON: "Let's Go!"
      },
      FREE_1000: {
        TITLE_LINE1: 'Free $1000',
        TITLE_LINE2: 'Funded Account',
        SUBTITLE: 'New customer only',
        CHALLENGE_NOW: 'Challenge now',
        PROMOTION_TITLE:
          'Free <span class="highlight">$1000</span><br />Funded Account<br />For All',
        PROMOTION_BUTTON: "Let's Go!"
      },
      FUNDED2000: {
        TITLE_LINE1: 'Get Funded with',
        TITLE_LINE2: '$2,000 for Just',
        TITLE_LINE3: '$9.99!',
        SUBTITLE: 'Only limited to one-time use',
        CHALLENGE_NOW: 'Challenge now'
      },
      STAR_FROM: {
        TITLE_LINE1: 'Start from $9.99',
        TITLE_LINE2: "World's lowest price!",
        CHALLENGE_NOW: 'Challenge now',
        PROMOTION_GLOBAL_DEAL: 'Global Deal',
        PROMOTION_CHALLENGE_TITLE: 'CHALLENGE',
        PROMOTION_PRICE_TAG: 'Just <span class="price-tag-number">$ 9.99 !</span>',
        PROMOTION_BUTTON: "Let's Go!"
      },
      PROMOTIONS_OFF: {
        TITLE:
          '[[large]]Biggest Sale[[/large]]</br>is on all challenges</br>up to [[large]]50% off[[/large]]',
        DESC: 'Only 100 quote places',
        BUTTON: 'Join now'
      },
      EXTRA_OFF50: {
        TITLE:
          'Up To <span class="highlight">50%</span> Off +<br />Extra Savings<br />With Coupons',
        BUTTON: "Let's Go!"
      }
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
      FINAL: 'Final',
      TRADING_CONDITION: 'Trading conditions',
      CHALLENGE: 'Challenge',
      TOAST: 'The functionality is still being improved',
      CHAT: 'Live Chat',
      CHOOSE_YOUR_ACCOUNT_SIZE: 'Choose Your Account Size',
      INSTANT: 'Instant',
      ONE_STEP: '1 Step',
      TWO_STEP: '2 Step',
      CLIMBER: 'Climber',
      ONE_PHASE: 'One-Phase',
      TWO_PHASE: 'Two-Phase',
      VBS_BASIC: 'V Basic',
      VBS_PRO: 'V Pro',
      LEVERAGE_1_100: 'Leverage 1:100',
      LEVERAGE_1_30: 'Leverage 1:30',
      OVERNIGHT_WEEKEND: 'Overnight and Weekend',
      DURING_NEWS_RELEASES: 'During news releases',
      CHALLENGE_PHASE: 'Challenge Phase',
      EVALUATION_PHASE: 'Evaluation Phase',
      PROP_TRADER: 'Prop Trader',
      FEES: 'Fees',
      PROFIT_TARGET: 'Profit Target',
      MAX_DAILY_LOSS: 'Max Daily Loss',
      MAX_TOTAL_LOSS: 'Max Total Loss',
      MIN_TRADING_DAYS: 'Minimum Trading Days',
      CONSISTENCY_REWARDS: 'Consistency Rewards',
      REWARD_CYCLES: 'Reward Cycles',
      TOTAL_PERIOD: 'Total Period',
      START_CHALLENGE: 'Start Challenge',
      BUY_CHALLENGE: 'Buy Challenge',
      FOR_ACCOUNT: 'for {balance} account',
      BUY_ONE_GET_ONE_FREE: 'Buy 1 Get 1 Free',
      AVAILABLE_COUPON: 'Available coupon',
      PRICE_DESCRIPTION: 'Price Description',
      PAY_FIRST_CHALLENGE: 'Pay just {price} to participate in the first challenge.',
      PAY_AFTER_PASSING_STEP1: 'Pay only after passing Step 1',
      PAY_ONLY_AFTER_PASSING_STEP1_SHORT: 'Pay only after passing Step 1',
      PAY_AFTER_PASSING_STEP1_DETAIL:
        'After the first step, you can participate in the second challenge by paying {price}.'
    },
    GLOBAL_EARNINGS: {
      TITLE: 'Earned by Traders Globally',
      PAYOUT_CERTIFICATE: 'Payout Certificate',
      TRADER_INFO: 'Trader Info',
      TRADER_NAME: 'Trader Name',
      TRADER_COUNTRY: 'Trader Country'
    },
    WHY_CHOOSE_US: {
      TITLE: 'Why Choose V Prop Trader?',
      TRUSTPILOT: 'Trustpilot',
      CUMULATIVE_REVENUE: 'Cumulative Revenue',
      TOP_EARNING_TRADER: 'Top-Earning Trader',
      VEBSON_USERS: 'V Prop Trader Users',
      COUNTRIES_WORLDWIDE: 'Countries Worldwide',
      HIGH_SUCCESS_RATE: 'High success rate',
      RESET_ACCOUNT_RATE: 'Reset Account'
    },
    TRADER_TESTIMONIALS: {
      TITLE: 'Trading changed their lives.<br/>It can change yours too. ',
      PAYOUT: 'Payout: ${amount}'
    },
    COMMUNITY_REVIEWS: {
      TITLE: 'Hear it from our community',
      TRUSTPILOT: 'Trustpilot',
      RATING_SCORE: '{score}/5 {count} Reviews',
      RATING: 'Rated { rating } / 5 based on',
      READ_MORE: 'Read More',
      READ_LESS: 'Read Less'
    },
    TRADING_PLATFORMS: {
      TITLE: 'Best Trading Platform',
      SUBTITLE: 'Empowering your Success on All Major Trading Platforms'
    },
    CONTACT: {
      TITLE: 'Contact Us',
      REGISTERED_ADDRESS: 'Registered Address',
      COMPANY_NAME: 'Company Name'
    },
    TERMS: {
      PLEASE_CHECK: 'Please check',
      TERMS_OF_USE: 'Terms of Use',
      FOR_DETAILED_INFO: 'for detailed info',
      TITLE: 'Terms of Use In A Fully Simulated Environment',
      instantMessageTitle1: '1. Discipline and Consistency.',
      instantMessageContent1: `1.1 It's All About Discipline and Consistency.<br/>
No need to rush—you don't build a life in a day. There is plenty of time to trade and grow 
steadily. Dynamic and consistent trading is the key to long-term success.<br/>`,

      instantMessageTitle2: '2. Trading Behaviour and Rules',
      instantMessageContent2: `2.1 We offer an Instant Account that gives you direct access to become a Prop Trader. In the 
      event of any rule violation listed in this section, all open positions will be closed, the account 
      will be terminated, and all rights to any rewards will be forfeited<br/><br/>   
       2.2 Maximum Daily Loss Limit (3%)<br/>
Your daily loss must not exceed 3% of the starting balance. This includes both closed trades 
and current floating losses. The calculation is:<br/>
Current Daily Loss = Result of closed positions for the day + Result of open positions<br/><br/>
2.3 Maximum Trailing Loss Limit (5%)<br/>
Your account equity must never fall below 95% of the initial balance. This limit applies at all 
times, including commissions and swaps. Falling below this level results in automatic 
disqualification.<br/><br/>
2.4 Weekend Holding and News Trading Restrictions<br/>
On Zero Master accounts, you are not allowed to hold trades over weekends or during high-impact news. Trades must not be opened or held 10 minutes before and after scheduled high-impact news (total 20-minute window) for affected currencies. Source: FXStreet news 
calendar.<br/><br/>
2.5 Trading Strategy Limitations<br/>
Trade however you like within reason. However, the following are strictly prohibited:<br/><br/>
• Gap trading<br/>
• High-frequency trading<br/>
• Server spamming<br/>
• Latency arbitrage<br/>
• Hedging and arbitrage strategies<br/>
• Tick scalping<br/>
• Copy trading<br/>
• Trade management by third-party services<br/><br/>
Use of third-party EAs is allowed only for trade or risk management. Any other use will 
result in denial of rewards and account termination.<br/><br/>
2.6 Consistency Score Requirement (15%)<br/>
Your most profitable day must not exceed 15% of your total profit. If you exceed this limit, 
you may continue trading until your consistency score is met.<br/><br/>
2.7 Maximum Risk Limit Per Trade (1%)<br/>
At no point should your floating loss exceed 1% of your account size. Breaching this rule will 
result in account termination.<br/><br/>
2.8 Minimum 7 Profitable Days Per 30-Day Cycle<br/>
Each 30-day period (starting from your first trade) must contain at least 7 profitable days, 
with each of those days achieving a minimum of 0.25% profit. If this condition is not met, 
your account will be considered in violation.
`,

      instantMessageTitle3: '3. Account Credentials',
      instantMessageContent3:
        '3.1 You will receive login credentials immediately after purchasing the evaluation. Do not change these credentials. Doing so will result in account suspension.<br/><br/>3.2 Traders must trade independently. Use of signal providers, trade copiers, or management services is prohibited. We monitor all accounts closely and reserve the right to suspend any account for violations.',

      instantMessageTitle4: '4. Rewards',
      instantMessageContent4:
        '4.1 Bi-Weekly Payouts with 95% Profit Split<br/>You can request a reward payout 14 days after placing your first trade, provided all conditions below are met:<br/><br/>• 4.1.1 You have met the 15% consistency score (see rule 2.6)<br/>• 4.1.2 The first 3% profit remains in the account as a safety cushion<br/>• 4.1.3 Your biggest loss does not exceed your biggest win. If it does, you must continue trading until this is corrected.<br/><br/>',

      instantMessageTitle5: '5. Refunds Policy',
      instantMessageContent5: '5.1 All evaluation fees are non-refundable.<br/>',

      instantMessageTitle6: '6. IP Address Monitoring',
      instantMessageContent6:
        '6.1 You are allowed to trade from anywhere globally. However, we monitor IP activity to ensure normal and realistic usage patterns.<br/>6.2 If we detect suspicious IP changes, we may ask for location verification, which may include:<br/><br/>• Boarding pass or plane ticket<br/>• Passport stamp<br/>• Live video verification at your current location<br/><br/>This is done to protect account integrity.<br/>Need Help?<br/>For support or questions, please contact: ',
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
        'You are free to travel and access your Prop Trader account from anywhere. Using the same IP address is not a necessity. However, for the integrity of our platform, we do monitor IP activity to ensure that any changes follow a consistent and realistic pattern.<br/><br/>If our Team detects an unrealistic change in your IP activity, they may reach out to you for verification purposes. In such cases, you may be asked to provide supporting documentation to confirm your location. Acceptable forms of proof may include<br/><br/>A plane ticket or boarding pass indicating your travel details.<br/>A passport stamp showing entry into the new region.<br/>A live video demonstrating your presence at the new location.<br/>This verification process is designed to safeguard your account and ensure that only authorized individuals have access.',
      climberMessageTitle1: '1. Overview and Structure',
      climberMessageContent1: `<p><b>1.1 Structured for Progressive Evaluation</b><br>The Climber Account is a structured 2-stage evaluation program designed to assess both your discipline and profitability before granting access to a funded account. The program includes a Warm-Up Stage and a Step-Up Stage, followed by a Funded Stage (funded account) upon successful completion.</p><br><p><b>1.2 Account Sizes</b><br>Available account sizes include $2,000, $5,000, and $10,000.</p><br><p><b>1.3 Leverage</b><br>Accounts are available with leverage of 1:30 or 1:100, depending on the chosen Pro Account Type.</p>`,
      climberMessageTitle2: '2. Evaluation Phases and Trading Rules',
      climberMessageContent2: `<p><b>2.1 Warm-Up Stage</b><br>Profit Target: 5%<br><br>Maximum Daily Loss: 10%<br><br>Maximum Total Loss: 20%<br><br>Minimum Trading Days: 2<br><br>Traders must demonstrate basic trading discipline and meet the target without breaching loss limits.</p><br><p><b>2.2 Step-Up Stage</b><br>Profit Target: 5%<br><br>Maximum Daily Loss: 5%<br><br>Maximum Total Loss: 10%<br><br>Minimum Trading Days: 4<br><br>This stage evaluates consistency and tighter risk control before moving to a live funded account.</p><br><p><b>2.3 Prop Trader Stage (Funded Account)</b><br>Profit Target: No fixed target<br><br>Maximum Daily Loss: 4%<br><br>Maximum Total Loss: 6%<br><br>Minimum Trading Days: Not required<br><br>Traders can begin earning payouts under live funded conditions.</p><br><p><b>2.4 Maximum Loss Definitions</b><br>Daily Loss includes all closed trades and floating losses within a calendar day. Total Loss refers to equity or balance falling below the stated limit relative to the starting balance.</p><br><p><b>2.5 News and Weekend Restrictions</b><br>News trading and weekend holding are allowed on Pro Account Type only. Other account types must avoid trading 2 minutes before/after high-impact news and cannot hold trades over the weekend.</p>`,
      climberMessageTitle3: '3. Trading Conduct and Restrictions',
      climberMessageContent3: `<p><b>3.1 Permitted Strategies</b><br>Discretionary, trend, and swing trading are allowed. Use of third-party EAs is permitted only for trade and risk management.</p><br><p><b>3.2 Prohibited Activities</b><br>Latency or reverse arbitrage<br><br>Tick scalping<br><br>Server manipulation or spamming<br><br>Hedging across accounts<br><br>High-frequency trading<br><br>Copy trading, signal bots, or third-party account management</p><br><p><b>3.3 Independent Trading Only</b><br>All trades must be executed by the account holder. Any form of trade copying or outsourcing is prohibited.</p>`,
      climberMessageTitle4: '4. Funded Account & Rewards',
      climberMessageContent4: `<p><b>4.1 Funded Status</b><br>After completing both Warm-Up and Step-Up stages, accounts will be reviewed. Upon approval, the trader will receive a funded Prop Trader account with the applicable parameters.</p><br><p><b>4.2 Payouts</b><br>Eligible after 14 days of live trading on the funded account. Split percentages and cycles will be defined upon reaching funded status.</p><br><p><b>4.3 Reward Condition</b><br>Your largest losing day must not exceed your largest winning day. If it does, continued trading is required until corrected before payout requests can be made.</p>`,
      climberMessageTitle5: '5. Refund Policy',
      climberMessageContent5: `<p><b>5.1 Fees</b><br>All fees for the Climber program are non-refundable. You will only get a challenge fee refund upon reaching funded stage.</p>`,
      climberMessageTitle6: '6. Security and Monitoring',
      climberMessageContent6: `<p><b>6.1 IP and Access</b><br>Accounts can be accessed worldwide. Abnormal access patterns may trigger security verification.</p><br><p><b>6.2 Verification May Include</b><br>Live video call<br><br>Passport or travel proof<br><br>Location confirmation<br><br>These procedures help ensure the integrity and security of all user accounts.</p>`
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
    VEBSON_PROP_CHALLENGE: 'Prop Trader Challenge',
    TRADING_CONDITION: 'Trading Conditions',
    ACCOUNT_BALANCE: 'Account Balance（USD）',
    STEP_01: 'Step 01',
    STEP_02: 'Step 02',
    STEP_03: 'Step 03',
    FEES: 'Fees',
    PROFIT_TARGET: 'Profit Target',
    MAX_DAILY_LOSS: 'Maximum Daily Loss {percent}',
    MAX_TOTAL_LOSS: 'Maximum Total Loss {percent}',
    MIN_TRADING_DAYS: 'Minimum Trading Days',
    TOTAL_TRADING_PERIOD: 'Total Trading Period',
    CHALLENGE: 'Challenge'
  },
  STEP: {
    TITLE: 'How the Prop Trader Challenge Works',
    DESC: 'Successfully pass the Challenge Phase and Evaluation Phase to become a Prop Trader.',
    DESC_PHASE_ONE: 'Successfully pass the Challenge Phase to become a Prop Trader.',
    STEP: 'Step 0',
    STEP_01: {
      PROFIT_TARGET: 'Profit target {percent}',
      MAX_LOSS: 'Maximum Loss {percent}',
      MAX_DAILY_LOSS: 'Maximum Daily Loss {percent}',
      MIN_TRADING_DAYS: 'Minimum trading days {days}'
    },
    STEP_02: {
      PROFIT_TARGET: 'Profit target {percent}',
      MAX_LOSS: 'Maximum Loss {percent}',
      MAX_DAILY_LOSS: 'Maximum Daily Loss {percent}',
      MIN_TRADING_DAYS: 'Minimum trading days {days}'
    },
    STEP_03: {
      PROFIT_TARGET: 'No profit target',
      MAX_LOSS: 'Maximum Loss {percent}',
      MAX_DAILY_LOSS: 'Maximum Daily Loss {percent}',
      MIN_TRADING_DAYS: 'Get refund'
    },
    CHALLENGE_PHASE: 'Challenge Phase',
    CHALLENGE_PHASE_DESC:
      'The V Prop Trader Challenge is designed to educate traders and help them master effective trading habits. Participants showcase their skills by adhering to our Trading Objectives, which are based on essential risk management principles. Upon successfully completing the V Prop Trader Challenge, traders advance to the evaluation phase.',
    EVALUATION_PHASE: 'Evaluation Phase',
    EVALUATION_PHASE_DESC:
      'The evaluation stage confirms the skills traders showcased during the V Prop Trader Challenge. In this phase, the Trading Objectives are simplified, with the Profit Target reduced by half, while the Maximum Loss Rules remain unchanged. Upon successful completion, traders are recognized as Prop Traders.',
    BECOME_PROP_TRADER: 'Become a Prop Trader',
    BECOME_PROP_TRADER_DESC:
      'By successfully completing both phases, traders demonstrate their mastery of trading. As a Prop Trader, they are granted access to a funded trading account, allowing them to trade and earn profits. Additionally, Prop Traders are eligible for a refund of the fee paid during the Challenge phase.',
    BECOME_PROP_TRADER_DESC_PHASE_ONE:
      'By successfully completing challenge phases, traders demonstrate their mastery of trading. As a Prop Trader, they are granted access to a funded trading account, allowing them to trade and earn profits. Additionally, Prop Traders are eligible for a refund of the fee paid during the Challenge phase.',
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
  },
  CONTINUE_DIALOG: {
    TITLE: '80% of your trading profits',
    MESSAGE:
      'Once you successfully complete the challenge and earn profits, you can receive 80% of your trading profits plus a full refund of your challenge fee.',
    QUESTION: 'Are you sure you want to give up on this opportunity?',
    CONTINUE: 'Continue',
    LEAVE: 'Leave'
  },
  MESSAGES: {
    SUCCESS: {
      LANGUAGE_CHANGED: 'Language changed successfully',
      UPDATE_SUCCESSFUL: 'Update successful!'
    },
    LOADING: {
      CHANGING_LANGUAGE: 'Changing language...',
      UPDATING: 'Updating...'
    },
    UPDATE: {
      TITLE: 'Update Available',
      MESSAGE: 'A new version is available. Would you like to update now?',
      UPDATE_NOW: 'Update Now',
      LATER: 'Later',
      LATER_HINT: 'You can restart the app to update at any time'
    }
  },
  HOME_BANNER: {
    COMPANY_NAME: 'Prop Trader',
    RATING: '4.8',
    PLATFORM: 'Trustpilot',
    TRADERS_COUNT: '100,000+ Traders',
    PROFIT_TARGETS: {
      VALUE: '5-10%',
      LABEL: 'Profit Targets'
    },
    SUCCESS_RATE: {
      VALUE: '80%',
      LABEL: 'High success rate'
    },
    RESET_ACCOUNT_RATE: {
      VALUE: '',
      LABEL: 'Reset Account'
    },
    SIMULATED_FUNDS: {
      PREFIX: 'up to',
      VALUE: '$200,000',
      LABEL: 'Simulated Funds'
    },
    EASY_ACCESS: {
      VALUE_LINE1: 'Easy',
      VALUE_LINE2: 'Access',
      LABEL_LINE1: 'Start from',
      LABEL_LINE2: '$19.80 only'
    }
  },
  ACCOUNT_PRICE: {
    STEP: {
      STEP_01: 'Step 01',
      STEP_02: 'Step 02',
      STEP_03: 'Step 03'
    },
    PHASES: {
      CHALLENGE: 'Challenge Phase',
      EVALUATION: 'Evaluation Phase',
      BECOME_TRADER: 'Become a Prop Trader'
    },
    VALUES: {
      FREE: 'Free',
      REFUNDABLE: 'Refundable',
      UNLIMITED: 'Unlimited',
      NOT_APPLICABLE: '-',
      BI_WEEKLY: 'Bi-weekly {percent}'
    },
    TITLES: {
      FEES: 'Fees',
      PROFIT_TARGET: 'Profit Target',
      MAX_DAILY_LOSS: 'Max Daily Loss',
      MAX_TOTAL_LOSS: 'Max Total Loss',
      MIN_TRADING_DAYS: 'Min Trading Days',
      TRADING_PERIOD: 'Total Trading Period',
      MAXIMUM_DAILY_LOSS: 'Maximum Daily Loss',
      MAXIMUM_TOTAL_LOSS: 'Maximum Total Loss',
      MINIMUM_TRADING_DAYS: 'Minimum Trading Days',
      CONSISTENCY_REWARDS: 'Consistency Rewards',
      REWARD_CYCLES: 'Reward Cycles'
    },
    TAGS: {
      BUY_ONE_GET_ONE_FREE: 'Buy one Get one Free'
    }
  },
  AD_DIALOG: {
    FIRST1000: {
      TITLE: 'New users only!',
      LUCKY_TITLE: 'Lucky You!',
      DESC: 'The $1,000 funded account is now available for just',
      CURRENT_PRICE: '$ 2.99',
      ORIGINAL_PRICE: '$28.00',
      BUTTON: 'Challenge now',
      NOTE: 'Only limited to one-time use',
      FREE: 'Free'
    },
    FIRST2000: {
      DESC: 'The $2,000 Challenge is now available for just $19.8',
      NOTE: "Only the first purchase of V Prop Trader's $2000 Challenge is eligible",
      BUTTON: 'Start now'
    },
    FREE_TRIAL: {
      TITLE: 'Enjoy your free trial account',
      SUBTITLE: 'get a coupon for',
      DISCOUNT: '20% off discount',
      COUPON_OFF: 'off',
      BUTTON: 'Start now'
    },
    BUY_ONE_GET_ONE: {
      TITLE: 'Buy one get one',
      SUBTITLE_1: 'Free Prop Challenge of',
      SUBTITLE_UP_TO: 'up to',
      SUBTITLE_2: 'to be given away',
      AMOUNT: '$10,000',
      BUTTON: 'Start now'
    },
    FREE_1000: {
      BUTTON: 'Challenge Now'
    },
    RETRY_20_OFF: {
      TITLE: 'Hey there!',
      SUBTITLE_1: "Don't be discouraged!",
      SUBTITLE_2: 'We are giving you a',
      DISCOUNT: '20% off discount',
      SUBTITLE_3: 'coupon',
      SUBTITLE_4: 'to have another try',
      COUPON_NUMBER: '20',
      COUPON_PERCENT: '%',
      COUPON_OFF: 'off',
      COUPON_TIP: '*This validity period is 7 days. Only applicable to products $500 and above.',
      BUTTON: 'Use Now'
    },
    WIN_20_OFF: {
      TITLE: 'Congratulations!',
      SUBTITLE: "You've won a 20% off discount coupon",
      COUPON_NUMBER: '20%',
      COUPON_OFF: 'off',
      BUTTON: 'Use Now'
    },
    FREE_CHALLENGE: {
      TITLE: 'Congratulations!',
      BUTTON: 'Start now'
    },
    PROMOTIONS_OFF: {
      TITLE: 'BIGGEST SALE',
      PERCENT: '50%',
      OFF: 'Off',
      UP_TO: 'UP TO',
      DESC: 'Only 100 quote places',
      BUTTON: 'Grab Now',
      NOTE: 'SALE is on all challenges'
    },
    COMBINED_COUPON: {
      TITLE: 'Up To 50% Off',
      NEW_USER_TAG: 'New User Only',
      OFF: 'OFF',
      ACCOUNT_SIZE: 'Account Size',
      USE_BTN: 'Use',
      RECEIVE_BTN: 'Receive Coupon'
    },
    PAY_LATER_ACCOUNT_GIVE: {
      TITLE: 'You have been selected!',
      DESC: "Congratulations! You've won a chance to get a [[highlight]]free {accountSize} challenge account[[/highlight]]. Limited-time offer! Pay only after a successful challenge.",
      BUTTON: 'Claim Now'
    },
    PAY_LATER_ACCOUNT_PAY: {
      DESC: 'Your first step in the {accountSize} challenge account was successful！[[highlight]]Just one more step to earn your rewards.[[/highlight]] Pay now to continue the challenge!',
      BUTTON: 'Pay Now'
    },
    HOME_POPUPS_DIALOG: {
      PROMOTIONS_TITLE: 'Exciting Promotions Ongoing',
      PROMOTIONS_SUBTITLE:
        "We've been waiting for you! Check out all the exclusive promotions currently happening below - don't miss out, join now!",
      GET_IT: 'Get It!',
      FIRST_1000: {
        TITLE: 'Start Trading with Just $6.99',
        DESC: 'Limited-time offer! Get your funded challenge account today!'
      },
      FIRST_2000: {
        TITLE: '$ 19.8 = $ 2,000',
        DESC: 'The 2,000 funded account is now available for just $19.8'
      },
      PAY_LATER_ACCOUNT_GIVE: {
        TITLE: 'Pass First, Pay Later!',
        DESC_SIMPLE: 'Get A Free $2000 Challenge Account - Pay Only If You Succeed!'
      },
      PAY_LATER_ACCOUNT_PAY: {
        TITLE: 'Step 1 Complete!',
        DESC_SIMPLE: 'Pay now to unlock step 2 and continue your ${accountSize} challenge'
      },
      FREE_FUNDED_ACCOUNT: {
        TITLE: 'Free Funded Account Here!',
        DESC: '3 Times Per Day, First Come First Served'
      },
      COMBINED_COUPON: {
        TITLE: 'Up to 50% Off',
        DESC: 'New users get 3 exclusive vouchers: 50%, 40%, and 30% off!'
      }
    },
    RETENTION_DIALOG: {
      TITLE: 'Not satisfied with the current promotions?',
      SUBTITLE: 'No worries, check out other ongoing activities!',
      LEAVE: 'Leave'
    }
  },
  HOME_POPUPS_DIALOG: {
    FIRST_1000: {
      TITLE: 'FREE ${amount}',
      SUBTITLE: 'Challenge For All',
      DESC: 'Limited-Time Rewards Await',
      BUTTON: 'Free Challenge'
    }
  },
  TOP_TICKER_BAR: {
    GET_IT: 'Get It Now'
  },
  // TabBar相关文本
  TABBAR: {
    NAVIGATION: 'Navigation',
    HOME: 'Home',
    ACCOUNT: 'Account',
    CHAT: 'Chat',
    FAQ: 'FAQ',
    PROMOTIONS: 'Promotions'
  },
  PAYOUT_RESULT: {
    PROCESSING: {
      STATUS: 'Processing',
      DESCRIPTION:
        'The payment is being processed, the estimated waiting time is [[highlight]]{count}s[[/highlight]]',
      TIP: 'You may also view the payment status at the order page.',
      PROCEED_BTN: 'Proceed Now'
    },
    COMPLETED: {
      STATUS: 'Payment Completed',
      DESCRIPTION: `Congratulations! Payment is successful. You will automatically be redirected in [[highlight]]{count}s[[/highlight]]`,
      PROCEED_BTN: 'Proceed Now'
    },
    FAILED: {
      STATUS: 'Payment Failed',
      DESCRIPTION: `Unfortunately, your payment failed. Please try again. You will automatically be redirected in [[highlight]]{count}s[[/highlight]]`,
      PROCEED_BTN: 'Proceed Now'
    }
  },
  PAYOUT_DETAIL: {
    TITLE: 'Details',
    LOGIN: 'Login',
    TYPE: 'Type',
    AMOUNT: 'Amount',
    STATE: 'State',
    CREATE_TIME: 'Create Time',
    ACTION: 'Action'
  },
  REGISTER: {
    INFO: 'Get the big discount,up to 50%off',
    COUNTRY_ANOTHER: 'Select Another Country'
  },
  GUIDE: {
    STEP01_TITLE: 'We Trust V Prop Trader'
  },
  FREE_ACCOUNT: {
    TITLE: 'FREE ACCOUNT',
    ACCOUNT: 'ACCOUNT',
    TWO_STEP: '2-Step',
    VALID_DAYS: '30 Valid days',
    UP_TO: 'Max $50 Withdawable',
    ONE_WITHDRAWAL: 'One time withdraw',
    END_UP: 'End Up',
    COUNTDOWN: 'Countdown',
    GET_NOW: 'Get Now',
    REMAINING: 'Remaining',
    RADEEM_NOW: 'Radeem Now',
    ACCOUNT_LABEL: 'Account',
    NO_NEED_WAIT: 'No need to wait',
    NO_WAIT_NOTE: "No need to wait for a friend's boost",
    INVITE_FRIENDS: 'Invite Friends',
    FRIENDS_SUPPORT_LIST: 'Friends Support List',
    TIMEZONE: 'Dubai Time (GMT+4)',
    LOG_TEXT:
      '[[user-name]]{username}[[/user-name]] Gets a [[account-balance]]${balance}[[/account-balance]] Funded Account [[create-time]]{date}[[/create-time]]',
    RECEIVED: 'Done',
    NOT_STARTED: 'Not started',
    CLOSED: 'Closed',
    SOLD_OUT: 'Out of Stock',
    ONGOING: 'OnGoing',
    COMING: 'Coming',
    INVITE_TEXT: 'I am getting a Free Funded Account now, come and get it together!',
    SCAN_QR_CODE: '1. Scan the QR code',
    DOWNLOAD_AND_GET: '2. Download and get the Free Funded Account',
    SAVE_THIS_PICTURE: 'Save this Picture',
    FREE_ACCOUNT_RECEIVED: 'Free account received',
    RESULT_DIALOG: {
      // 弹窗标题
      CONGRATULATIONS: 'Congratulations',
      PROMOT: 'Promot',
      SORRY: 'Sorry',
      FAILED: 'Failed',

      // 弹窗描述文本
      SUCCESS_DESCRIPTION:
        'You Received Free Account! Check now!\n[[tip]]* You must check the account information within 7 days, otherwise the challenge opportunity will expire.[[/tip]]',
      ALREADY_EXIST_DESCRIPTION:
        'You have one Free Account now, Use that first then get another new one',
      SOLD_OUT_DESCRIPTION:
        "Free Account is out of stock now. You can get account instantly by friends' help!",
      FAIL_DESCRIPTION: 'Failed to get Free Account. Please try again later.',

      // 按钮文本
      CHECK_IT_NOW: 'Check it now',
      CHALLENGE_NOW: 'Challenge now',
      INVITE_FRIEND: 'Invite Friend',
      LATER: 'Later'
    },
    // 邀请用户状态枚举
    INVITE_USER_STATE: {
      WAITING_FOR_KYC: 'Waiting for KYC',
      SUPPORT_SUCCESSFULLY: 'Support Successfully'
    },
    // 问答测验相关文本
    FREE_ACCOUNT_QUIZ: {
      VALID_DURATION: '1. How long is the free account validity period?',
      MAX_WITHDRAWALS: '2. How many times you can withdraw from this free account?',
      MAX_PAYOUT: '3. How much maximum profit you can withdraw from free account?',
      DAYS: '{number} days',
      TIMES: '{number} times',
      ERROR_MESSAGE: 'Incorrect Answer',
      VIEW_MT5_INFO: 'Check MT5 Login information'
    }
  },
  PAY_LATER: {
    TITLE: 'Challenge first, pay later',
    ACCOUNT: 'Account',
    TWO_STEP: '2-Step challenge',
    VALID_DAYS: '30 Valid days',
    CLAIM_FOR_FREE: 'Claim for free',
    COMPLETE_STEP: 'Complete the first step, then pay to proceed',
    COMPLETE_STEP_TIP:
      'After purchasing, simply complete step 2 challenge to earn the rewards from your {accountSize} challenge account.',
    TIMEZONE: 'Dubai Time (GMT+4)',
    CLAIM_TIME: 'Claim Time',
    CLAIM_NOW: 'Claim Now',
    CLAIM: 'Claim',
    NOT_STARTED: 'Not Started',
    CLOSED: 'Closed',
    COMING_SOON: 'Coming soon',
    RECEIVED: 'Done',
    LIMITED_ACCOUNTS: 'Limited accounts left, claim now!',
    EVENT_NOT_STARTED_YET:
      'The event has not started yet, and it is temporarily unavailable for claiming.',
    EVENT_EXISTS:
      'You have already claimed the {accountSize} challenge first, pay later account and cannot claim it again.',
    LOG_TEXT:
      '[[user-name]]{username}[[/user-name]] Gets a [[account-balance]]{balance}[[/account-balance]] Funded Account',
    RESULT_DIALOG: {
      SUCCESS_DESCRIPTION:
        'You Received Free Account ! Check now!\n[[tip]]* You must check the account information within 7 days, otherwise the challenge opportunity will expire.[[/tip]]',
      FAIL_DESCRIPTION: 'Failed to claim the account. Please try again later.',
      EXISTS_DESCRIPTION:
        'You already [[highlight]]have a {accountSize} challenge account[[/highlight]] with the "challenge first, pay later" promotion. Please complete the challenge before claiming another one.',
      SOLD_OUT_DESCRIPTION: 'All accounts have been claimed. Please check back later.',
      TRY_AGAIN: 'Try Again',
      CLOSE: 'Close',
      CONGRATULATIONS: 'Congratulations',
      SORRY: 'Sorry',
      FAILED: 'Failed',
      CHECK_IT_NOW: 'Check it now',
      CHALLENGE_NOW: 'Challenge now',
      LATER: 'Later'
    },
    PAY_LATER_CONTINUE_DIALOG: {
      TITLE: 'Are you sure you want to give up?',
      DESCRIPTION:
        'You have already completed the first step of the challenge. After purchasing, you only need to complete one more step to earn the rewards from your [[highlight]]{amount} challenge account and receive a 100% refund[[/highlight]].',
      CONTINUE: 'Continue',
      LEAVE: 'Leave'
    },
    PAY_NOW_DIALOG: {
      TITLE: 'Congratulations',
      DESCRIPTION:
        'Congratulations on completing the first step of the challenge! Complete one more step to earn the rewards from your [[highlight]]{amount} challenge account and receive a 100% refund[[/highlight]].\nHurry and purchase the account to continue the challenge!',
      BUY_NOW: 'Buy Now'
    }
  },
  // 证书相关文本
  CERTIFICATE: {
    DIALOG: {
      SAVE_THIS_PICTURE: 'Save this Picture',
      PASSED: 'PASSED',
      VERIFICATION: 'VERIFICATION',
      CEO: 'CEO',
      PHASE: {
        STEP1: {
          PRESENTED_TO: 'Proudly presented to :',
          DESCRIPTION: 'has successfully completed and passed the V Prop Trading Challenge Phase',
          RECOGNITION:
            'In recognition of exceptional performance, discipline, and trading proficiency demonstrated during the challenge, {userName} has earned the opportunity to advance to the Evaluation Phase of V Prop Trader.',
          WELCOME:
            'We welcome you to the V Prop Trader Community and look forward to your continued success.'
        },
        STEP2: {
          PRESENTED_TO: 'Proudly presented to :',
          DESCRIPTION: 'has successfully completed and passed the V Prop Trading Evaluation Phase',
          RECOGNITION:
            "In recognition of exceptional performance, discipline, and trading proficiency demonstrated during the challenge, {userName} has earned the opportunity to trade with V Prop Trader's funded capital as a Verified Prop Trader.",
          WELCOME:
            'We welcome you to the V Prop Trader Community and look forward to your continued success.'
        }
      },
      LABELS: {
        ACCOUNT_AMOUNT: 'Account Size Awarded',
        DATE: 'Date of Completion'
      }
    },
    // 新增证书页面使用的文本
    STEP1: {
      DESCRIPTION:
        'has successfully completed and passed the [[highlight]]V Prop Trading Challenge Phase[[/highlight]]',
      RECOGNITION:
        'In recognition of exceptional performance, discipline, and trading proficiency demonstrated during the challenge, {userName} has earned the opportunity to advance to the Evaluation Phase of V Prop Trader.',
      WELCOME:
        'We welcome you to the V Prop Trader Community and look forward to your continued success.'
    },
    STEP2: {
      DESCRIPTION:
        'has successfully completed and passed the [[highlight]]V Prop Trading Evaluation Phase[[/highlight]]',
      RECOGNITION:
        "In recognition of exceptional performance, discipline, and trading proficiency demonstrated during the challenge, {userName} has earned the opportunity to trade with V Prop Trader's funded capital as a Verified Prop Trader.",
      WELCOME:
        'We welcome you to the V Prop Trader Community and look forward to your continued success.'
    },
    LABELS: {
      ACCOUNT_AMOUNT: 'Account Size Awarded',
      DATE: 'Date of Completion'
    },
    ERRORS: {
      NOT_AVAILABLE: 'You have not obtained this certificate yet',
      LOGIN_REQUIRED: 'Login information is required',
      FETCH_FAILED: 'Failed to fetch certificate data'
    }
  },
  // Affiliate翻译
  AFFILIATE: {
    TITLE: 'Affiliate',
    PROMOT: {
      TITLE: 'Promot',
      FINISH_KYC_FIRST: 'Please finish your KYC first!',
      GO_TO_KYC: 'Go to KYC',
      KYC_UNDER_REVIEW:
        'Your KYC information is currently under review. Please wait patiently or contact customer service.',
      OK: 'OK',
      WITHDRAW_SUCCESSFULLY: 'Transfer Successfully!\nGo to your wallet to withdraw!',
      GO_TO_MY_WALLET: 'Go to my wallet'
    },
    COMMISSION_LEVEL: {
      PLATINUM: 'Platinum',
      GOLD: 'Gold',
      SILVER: 'Silver',
      BRONZE: 'Bronze'
    },
    UNAPPLIED: {
      TITLE: 'V Prop Trader Affiliate',
      DESCRIPTION:
        'Earn commissions by referring friends to our trading platform. The more they trade, the more you earn!',
      COMMISSION_STRUCTURE: 'Commission Structure',
      EARN_UP_TO: 'Earn up to 20% in commission paid out for each of your referral efforts！',
      COMMISSION: 'Commission',
      FIRST_PURCHASE: 'New Clients',
      SECOND_PURCHASE: 'Existing Clients',
      TEAM_BONUS: 'Team Bonus',
      REQUIRED_REVENUE: 'Required Sales',
      BECOME_AFFILIATE: 'Become Affiliate',
      VERIFY_FIRST: 'Please complete verification first to become a affiliate',
      APPLY_SUCCESS: 'Apply successfully!'
    },
    APPLIED: {
      WITHDRAWABLE_COMMISSION: 'Withdrawable Commission',
      WITHDRAW_TO_WALLET: 'Withdraw to Wallet',
      COMMISSION_LEVEL: 'Commission Level',
      INVITE: 'Invite',
      REFERRAL_LINKS: 'Referral Links',
      QR_CODE: 'QR Code',
      POSTER: 'Poster',
      DATE: 'Date',
      START_DATE: 'Start Date',
      END_DATE: 'End Date',
      ACCOUNT: 'Account',
      SEARCH: 'Search',
      SALES_QUANTITY: 'Sales Quantity',
      SALES_AMOUNT: 'Sales Amount',
      INVITED_USERS: 'Invited Users',
      COMMISSION_DETAILS: 'Commission Details',
      DETAILS: 'Details',
      BILL_PRODUCT: 'Bill Product',
      BILL_AMOUNT: 'Bill Amount',
      COMMISSION_RATE: 'Commission Rate',
      COMMISSION: 'Commission',
      COMMISSION_WITHDRAWAL_HISTORY: 'Commission Withdrawal History',
      WITHDRAW_AMOUNT: 'Withdraw Amount',
      STATUS: 'Status',
      SELECT_DATE: 'Select Date',
      SEARCHING: 'Searching...',
      LINK_COPIED: 'Link copied to clipboard',
      WITHDRAW_SUCCESS: 'Withdraw successful',
      STATUS_FAIL: 'Failed',
      STATUS_SUCCESS: 'Success',
      STATUS_PAYING: 'Paying',
      STATUS_REVIEW: 'Under Review',
      YOU_HAVE_REACHED_THIS_INCOME_LEVEL_THIS_MONTH:
        'You have reached this income level this month and will be upgraded to {level} next month',
      LEVEL_DETAIL: 'Detail',
      COMMISSION_TYPE: 'Commission Type',
      COMMISSION_TYPE_DIRECT: 'Direct client commission',
      COMMISSION_TYPE_TEAM_BONUS: 'Team Bonus',
      COMMISSION_INFO_TOOLTIP: 'We will give you commission based on sales amount'
    },
    TEAM_BONUS_INFO: {
      TITLE: 'Team Bonus',
      DESCRIPTION: `<b>According to your level, you will receive a different percentage of team management bonus.</b>
        <br/>
        <br/>
        The calculation method for the team management bonus is as follows:
        </br>
        <b>Your direct sub-agent's monthly commission × Your team management bonus percentage.</b>
        <br/>
        <br/>
        For example, if your current level is <b>Platinum</b>, your team management bonus percentage is 50%. If your sub-agent earns <b>$1,000</b> in sales commissions this month, you will receive <b>$1,000 × 50% = $500</b>.
        <br/>
        <br/>
        This team management bonus is <b>settled in real time</b>, which means that whenever your sub-agent receives a sales commission, you will <b>automatically</b> receive the corresponding team management bonus.`
    },
    DIALOG: {
      POSTER_TITLE: 'Participate in Prop Trader Challenge and earn more profits!',
      SCAN_QR_CODE: 'Scan QR code',
      DOWNLOAD_NOW: 'Download Now!',
      DOWNLOAD: 'Download',
      DOWNLOAD_SUCCESS: 'Download successful'
    }
  },
  // 是否登录弹窗
  AUTH_LOGIN_DIALOG: {
    TIP: '<b>🎉Get Up to 50% OFF – Just for New Users!</b><br/>Create an account or log in now to unlock your exclusive welcome offer.',
    LOGIN_BTN: 'Log in',
    SIGN_IN_BTN: 'Sign up'
  },

  RESET_ACCOUNT: {
    RESET: 'Reset Account',
    RESET_DIALOG: {
      TITLE: 'Reset my account',
      MESSAGE: {
        STEP_1: 'Pay only {rate} of the original price to reset your challenge and continue.',
        STEP_2: 'Pay only {resetAmount} reset your challenge and continue directly from Step 2.'
      },
      PAY_TEXT: 'Pay {resetAmount}'
    }
  },

  PC_SEARCH: {
    WRITE_HRER: 'Write here'
  },
  TRADING: {
    BANNER: {
      TITLE: 'Trading Platforms',
      DESC: 'Choose a professional trading platform tailored to your preferences'
    },
    MT5: {
      TITLE: 'MetaTrader 5（MT5）Trading Platform',
      INFO: `What is MetaTrader 5 (MT5)? MetaTrader 5, commonly referred to as MT5, is the pinnacle of trading technology from MetaQuotes, following the widespread success of its predecessor, MetaTrader 4 (MT4) – that was designed for CFDs, forex and futures trading.<br/><br/><br/> Designed as a multi-asset platform, the strength of Metatrader 5 (MT5) lies in its advanced features. By trading on MT5 with V Prop Trader, you can take advantage of the latest version of MT5 which has activated all Expert Advisors (EA), signals trading and most importantly, includes the capability to hedge positions.<br/><br/><br/> Start tapping on the advanced tools and trading orders available, as well as the ability to hedge positions on the MT5 trading platform when you start a challenge with V Prop Trader today.`,
      DOWNLOAD: 'DOWNLOAD',
      GET_IT_ON: 'GET IT ON',
      CARD_1: 'Cut your costs with low spreads',
      CARD_2: 'Seamlessly use Expert Advisors MT5',
      CARD_3: 'Access help guides for the MQL5 language',
      CARD_4: 'Rely on full data back up and security'
    },
    EMPOWER: {
      TITLE: 'Empower Your Trading with MetaTrader 5 (MT5)',
      CARD1: {
        TITLE: 'Next-Gen Trading Platform: MetaTrader 5 (MT5)',
        DESC: `MetaTrader 5 (MT5) combines the power of a modern multi-asset trading platform with the intuitive interface traders know from MT4. It supports a full suite of trading order types, enabling flexible CFD trading across a wide range of asset classes.
<br/><br/>
With V Prop Trader’s integration of the MT5 platform, traders gain instant access to market depth, offering valuable insight into where large orders sit on the price ladder. Paired with MT5’s dual position accounting system, this setup gives traders precise control over risk management and enhanced execution efficiency.`
      },
      CARD2: {
        TITLE: 'Rading Robots & FX Signals on MT5',
        DESC: `With MT5’s built-in signal service, V Prop Trader traders can automatically copy the trades of pre-screened professionals — directly from the MetaTrader Market. Each signal provider is evaluated for performance and reliability, making it easier to find strategies that align with your trading goals.
<br/><br/>
In addition, the MetaTrader Market offers access to over 2,000 trading robots and technical indicators, allowing you to enhance your trading experience with automated systems tailored to your strategy.
<br/><br/>
Explore, test, and implement powerful tools — all within the MT5 platform.`
      },
      CARD3: {
        TITLE: 'A Superior Trading Experience with MetaTrader 5 (MT5)',
        DESC: `Trading on MT5 with your V Prop Trader account gives you a competitive edge in today’s markets. Benefit from faster execution speeds, tighter spreads, and advanced charting capabilities that go beyond what MT4 offers.
<br/><br/>
MT5 delivers greater flexibility, allowing traders to monitor multiple charts across 21 different timeframes — a major upgrade over MT4’s limited range.
<br/><br/>
With its integrated alert system, MT5 also keeps you informed of key market events in real time, so there’s no need for external economic calendars. It’s a platform built for serious traders who demand speed, precision, and control.`
      },
      CARD4: {
        TITLE: 'Trade Anytime, Anywhere with MT5',
        DESC: `Getting started with MT5 on V Prop Trader is fast and seamless. New traders can open an account in minutes, while existing MT4 users can upgrade easily through the client portal.
<br/><br/>
Whether you're using the MT5 mobile app for 24/7 access or trading directly from your browser via MT5 WebTrader, you’ll enjoy the freedom to trade from anywhere — with no downloads needed.
<br/><br/>
 All you need is a stable internet connection to stay connected to the markets anytime, anywhere.`
      }
    }
  },
  SYMBOL: {
    BANNER: {
      TITLE: 'Symbols',
      DESC: 'You can compare live spreads and explore the details of each symbol'
    },
    SYMBOLS: {
      TITLE: 'Symbols',
      FOREX: 'Forex',
      INDICES: 'Indices',
      CRYPTO: 'Crypto',
      COMMODITIES: 'Commodities',
      CUSTOM: 'Custom',
      SYMBOL: 'Symbol',
      bidPrice: 'Bid Price',
      askPrice: 'Ask Price',
      spread: 'Spread',
      commission: 'Commission'
    },
    TRADING: {
      TITLE: 'SYMBOL SPECIFICATIONS & TRADING HOURS',
      DESC: `<b>Note</b>: Weekend trading hours on <b>Cryptocurrencies</b> may vary on each platform due to weekly scheduled maintenance times. Please check the trading hours of the symbol in the platform you are using and refer to our <b>Trading Updates</b> site for the latest platform maintenance times, scheduled outages and other trading-related updates. Note the standard market closure countdown in the table below doesn’t take into consideration any amended market hours, platform maintenance times or other changes as displayed on the <b>Trading Updates</b> site.`,
      SEARCH_PLACEHOLDER: 'Type Symbol to search (EUR/USD e.g.)',
      OPEN: 'Open',
      CLOSE: 'Close',
      Information: 'Information',
      Trading_Hours: 'Trading Hours',
      CONTRACT_SIZE: 'CONTRACT SIZE',
      MARGIN_PERCENT: 'MARGIN PERCENT',
      LEVERAGE_NORMAL: 'LEVERAGE NORMAL',
      LEVERAGE_SWING: 'LEVERAGE SWING',
      COMMISSION: 'COMMISSION',
      COMMISSION_TYPE: 'COMMISSION TYPE',
      LIST_DESC: '* or equivalent in your trading currency',
      MONDAY: 'MONDAY',
      TUESDAY: 'TUESDAY',
      WEDNESDAY: 'WEDNESDAY',
      THURSDAY: 'THURSDAY',
      FRIDAY: 'FRIDAY',
      SATURDAY: 'SATURDAY',
      SUNDAY: 'SUNDAY'
    }
  },
  ECONOMIC_CALENDAR: {
    economicCalendar: 'Economic Calendar',
    DESC: 'Grasp real-time financial information to ensure your transaction security',
    DAY: 'Day',
    IMPACT: 'Impact',
    RESTRICTIONS: 'Restrictions',
    TIME_ZONE: 'Time Zone',
    SOURCE: 'Source: forexfactory.com'
  },
  DOWNLOAD: {
    TITLE: 'Download',
    TABS: {
      V_PROP_TRADER_APP: 'V Prop Trader App',
      MT5: 'MT5',
      FORTEX: 'Fortex'
    },
    DESCRIPTIONS: {
      MT5: 'MetaTrader 5 (MT5) is an advanced successor to MT4. Although MT5 struggled to gain mainstream adoption, it gained popularity among algorithmic traders. What’s incredible about this platform is the ability to display the depth of the market, which can be crucial for particular trading strategies, 6 types of pending orders, and a multi-threading tester.',
      FORTEX:
        'The most complete, most powerful multi-asset ECN trading solution on the planet. From aggregating global liquidity pools to the user’s application and algorithmic trading engine —through the cloud at the speed of light. Trade on our strength.'
    },
    BUTTONS: {
      ANDROID: 'Android',
      IOS: 'IOS',
      WEB_TRADING: 'Web trading'
    },
    VPROP: {
      DOWNLOAD_THE_APP: 'Download the app',
      RUN_MORE_STABLY: 'Run more stably',
      DOWNLOAD: 'Download',
      OPERATION_TIPS: 'Operation tips',
      FAQ_TITLE: 'FAQ'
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
  },
  TRADING_JOURNAL_SORT: {
    OPEN_TIME_ASC: 'Open Time ↑',
    OPEN_TIME_DESC: 'Open Time ↓',
    ORDER_TYPE_ASC: 'Order Type ↑',
    ORDER_TYPE_DESC: 'Order Type ↓',
    VOLUME_ASC: 'Volume ↑',
    VOLUME_DESC: 'Volume ↓',
    CLOSE_TIME_ASC: 'Close Time ↑',
    CLOSE_TIME_DESC: 'Close Time ↓',
    PROFIT_ASC: 'Profit ↑',
    PROFIT_DESC: 'Profit ↓',
    DURATION_ASC: 'Duration ↑',
    DURATION_DESC: 'Duration ↓'
  }
}

export const PC_MENU = {
  HOME: 'Home',
  FAQ: 'FAQ',
  TRADING: 'Trading',
  ABOUT_US: 'About Us',
  AFFILIATE: 'Affiliate',
  ACCOUNT: 'Accounts Overview',
  PAY_OUT: 'Payout',
  BILLING: 'Billing',
  LEADERBOARD: 'Leaderboard',
  PLATFORMS: 'Trading Platforms',
  COUPON: 'My Coupons',
  INFO: 'Infomation',
  SUPPORT: 'Support',
  CONTACT_US: 'Contact Us',
  MY_TICKETS: 'My Tickets',
  FUND: 'Fund',
  FUND_DEPOSIT: 'Deposit Funds',
  FUND_WITHDRAW: 'Withdraw Funds',
  FUND_TRANSACTION: 'Transaction Statement'
}

export const PC_TEXT = {
  MENU: {
    ...PC_MENU
  },
  HOME: {
    BANNER: {
      TITLE: 'Where Traders Become Professionals',
      BTN: 'Join us now'
    },
    ACCOUNT_SIZE: {
      TITLE: 'Select your preferred account size to begin the challenge！',
      DESCRIPTION:
        "Once you meet the trading objectives, you'll unlock a funded account and start earning your share of the profits."
    },
    GLOBAL_EARNINGS: {
      TITLE: 'Join a global community of traders earning with V prop traders'
    }
  },
  FOOTER: {
    HEADER1: 'Victory Starts Here!',
    HEADER2: 'V Prop Trader',
    HEADER_BTN1: 'Start Challenge',
    HEADER_BTN2: 'Free Tral',
    BAR: {
      INFO: "V Prop Trader's global multilingual team is on hand to help and service you for an unparalleled trading experience",
      COMPANY: 'Company Name',
      COMPANY_NAME: 'VPROP TECHNOLOGY PTE. LTD',
      CONTACT_US: 'Contact Us',
      REGISTERED_ADDRESS: 'Registered Address',
      ABOUT_US: 'About Us',
      HOW: 'How V Prop Trader works',
      AFFILIATE: 'Affiliate Programme',
      HREF: 'V Prop Trader.COM',
      PAYMENT: 'Payment',
      SOCIAL: 'Socials'
    }
  },
  PROP_TRADER: {
    HOME: {
      BANNER: {
        li1: 'Up to<',
        'li1-1': 'Simulated Funds',
        li2: 'Start from only',
        'li2-1': 'Refundable Upon First Payout',
        li3: 'Achievable',
        'li3-1': 'Profit Targets',
        li4: 'Bi-weekly',
        'li4-1': 'Payout Circle'
      },
      WORK: {
        TITLE: 'How the <span style="color:#3B76EC">V Prop Trader Challenge</span> Works',
        DESC: 'Successfully pass the steps to become a funded trader.',
        INSTANT: 'Instant',
        STEP1: '1 Step',
        STEP2: '2 Step',
        BECOME_PROP_TRADER: {
          TITLE: 'Become a Prop Trader',
          ELITE_CONTENT_0: `By choosing the Instant Account, traders can skip the evaluation process entirely and gain immediate access to a funded trading account. This fast-track model is designed for confident and experienced traders who are ready to perform in live market conditions from day one. As V Prop Traders, they can trade real capital and earn profit shares without completing any challenge phases.`,
          ELITE_CONTENT_1: `By successfully completing challenge phases, traders demonstrate their mastery of trading. As a V Prop Trader, they are granted access to a funded trading account, allowing them to trade and earn profits. Additionally, Prop Traders are eligible for a refund of the fee paid during the Challenge phase.`,
          ELITE_CONTENT_2: `By successfully completing both phases, traders demonstrate their mastery of trading. As a V Prop Trader, they are granted access to a funded trading account, allowing them to trade and earn profits. Additionally, Prop Traders are eligible for a refund of the fee paid during the Challenge phase.`,
          ELITE_LI_1: 'No profit target',
          ELITE_LI_2: '10% loss limit',
          ELITE_LI_3: 'Get refund.',
          INSTANT_ELITE_LI_1: 'Consistency on Rewards: 15%',
          INSTANT_ELITE_LI_2: '5% loss limit',
          INSTANT_ELITE_LI_3: 'Reward Cycles：Bi-weekly 95%',
          INSTANT_ELITE_LI_4: 'Minimum Trading Days：7 days'
        },
        EVALUATION: {
          TITLE: 'Evaluation of your trading skills',
          CHALLENGE_PHASE: 'Challenge Phase',
          CHALLENGE_PHASE_CONTENT:
            'The V Prop Trader Challenge is designed to educate traders and help them master effective trading habits. Participants showcase their skills by adhering to our Trading Objectives, which are based on essential risk management principles. Upon successfully completing the V Prop Trader Challenge, traders advance to the evaluation phase.',
          CHALLENGE_PHASE_LI_1: 'Profit target 10%',
          CHALLENGE_PHASE_LI_2: 'Loss limits 10%',
          CHALLENGE_PHASE_LI_3: 'No time limit',
          EVALUATION_PHASE: 'Evaluation Phase',
          EVALUATION_PHASE_CONTENT:
            'The evaluation stage confirms the skills traders showcased during the V Prop Trader Challenge. In this phase, the Trading Objectives are simplified, with the Profit Target reduced by half, while the Maximum Loss Rules remain unchanged. Upon successful completion, traders are recognized as V Prop Traders.',
          EVALUATION_PHASE_LI_1: 'Profit target 5%',
          EVALUATION_PHASE_LI_2: 'Loss limits 10%',
          EVALUATION_PHASE_LI_3: 'No time limit'
        },
        CLIMBER_TAB: 'Climber',
        CLIMBER: {
          CARD_01_TITLE: 'Warm-Up',
          CARD_01_CONTENT:
            'The Warm-Up Phase is designed to help traders build consistency and discipline before stepping into higher stakes. Participants practice within risk parameters to demonstrate their trading readiness.',
          CARD_01_LI_1: 'No time limit',
          CARD_01_LI_2: 'Profit target: 5%',
          CARD_01_LI_3: 'Max loss: 20%',
          CARD_01_LI_4: 'Minimum Trading Days: 2',
          CARD_02_TITLE: 'Step-Up',
          CARD_02_CONTENT:
            'The Step-Up Phase challenges traders to maintain performance under realistic trading conditions. Success here proves the trader’s ability to manage capital responsibly. Maintain discipline to progress.',
          CARD_02_LI_1: 'No time limit',
          CARD_02_LI_2: 'Profit target: 5%',
          CARD_02_LI_3: 'Max loss: 10%',
          CARD_02_LI_4: 'Minimum Trading Days: 4',
          CARD_03_TITLE: 'Funded Account',
          CARD_03_CONTENT:
            'Traders who complete both phases receive a funded account and are officially recognized as V Prop Traders. They can start earning profit splits and are eligible for a fee refund on their first payout.',
          CARD_03_LI_1: 'No profit target',
          CARD_03_LI_2: 'Maximum Loss: 6%',
          CARD_03_LI_3: 'Get refunded upon first withdrawal'
        },
        FUNDED_ACCOUNT: 'Funded Account',
        NEW_CARD: {
          CARD_01_STEP_01_TITLE: 'Evaluation',
          CARD_01_STEP_01_CONTENT:
            'The V Prop Trader 1 Step Account is crafted to develop traders by instilling disciplined and effective trading habits. Participants demonstrate their skills by meeting our Trading Objectives, which are grounded in key risk management principles. Upon successful completion, traders progress to a Funded Account.',
          CARD_01_STEP_02_TITLE: 'Challenge',
          CARD_01_STEP_02_CONTENT:
            'The first step of the V Prop Trader 2-Step Challenge is designed to evaluate your trading discipline and consistency. Traders must meet specific profit and risk targets while following our Trading Objectives, which emphasize sound risk management.\nSuccessful completion of this step leads to advancement to the Evaluation Phase.',
          CARD_02_STEP_02_TITLE: 'Evaluation',
          CARD_02_STEP_02_CONTENT:
            'In the Evaluation Step, traders must prove they can maintain performance and adhere to the same risk parameters under realistic conditions. This step reinforces consistency and discipline before progressing to a funded account.',
          CARD_03_CONTENT_0: `By choosing the Instant Account, traders can skip the evaluation process entirely and gain immediate access to a funded trading account. This fast-track model is designed for confident and experienced traders who are ready to perform in live market conditions from day one. As a Funded Trader, they can trade real capital and earn profit shares without completing any challenge phases.`,
          CARD_03_CONTENT_1: `By successfully completing the evaluation step, traders demonstrate their trading proficiency. As certified V Prop Traders, they gain access to a funded account, enabling them to trade and earn real profits. Additionally, they become eligible for a refund of the fee paid for the account.`,
          CARD_03_CONTENT_2: `After successfully completing both steps, you become an official V Prop Trader. You'll gain access to a funded account, start earning real profits, and become eligible for a full refund of the challenge fee upon your first payout.`
        }
      },
      CHALLENGE: {
        TITLE: 'V Prop Trader Challenge',
        TITLE1: 'Trading Conditions',
        CHALLENGE_TYPE: 'Challenge Type',
        INSTANT: 'Instant',
        STEP1: '1 Step',
        STEP2: '2 Step',
        ACCOUNT_TYPE: 'Account Type',
        ACCOUNT_BALANCE: 'Account Balance',
        QUICK_OVERVIEW: 'QUICK OVERVIEW',
        fees: 'Fees',
        profitTarget: 'Profit Target',
        maxDailyLoss: 'Maximum Daily Loss',
        maxTotalLoss: 'Maximum Total Loss',
        minTradeDays: 'Minimum Trade Days',
        totalTradePeriod: 'Total Trading Period',
        CHALLENGE_PHASE: 'Challenge Phase',
        Unlimited: 'Unlimited',
        EVALUATION_PHASE: 'Evaluation Phase',
        Free: 'Free',
        Refundable: 'Refundable',
        accountBalance: 'Account Balance'
      }
    },
    INFO: {
      info: 'Information',
      safe: 'Security Management',
      bank: 'Bank',
      changeIB: 'Change IB',
      INFO: {
        userName: 'Name',
        email: 'Email',
        phone: 'Phone',
        birthDay: 'Birth Day',
        gender: 'Gender',
        nationality: 'Nationality',
        primaryCountry: 'Primary country of residence',
        cardType: 'Card Type',
        identification: 'ID Card',
        passport: 'Passport',
        documentNumber: 'ID Number',
        front: 'Front',
        reverse: 'Reverse',
        apply: 'Apply IB'
      },
      CHANGE_IB: {
        ibAccount: 'IB Email or IB Invitation Code',
        reason: 'Reason',
        comfirm1: 'I confimm that I have closed all open positions',
        comfirm2: 'I agree to transfer all my trading accounts to the new lB',
        comfirmTip: 'Please agree',
        NOTE: 'Please note:',
        TIP: `1.IB transfer requests are subject to review based on trading and deposit history.<br/>
        2.A client account can only be connected to one affiliate.<br/>
3.Only one lB transfer is permitted per client.`,
        SUCCESS: 'Successfully'
      }
    },
    CONTACT_US: {
      TIP: "V Prop Trader's global multilingual team is on hand to help and service you for an unparalleled trading experience",
      Contact: 'Contact Your Sales Agent'
    },
    TICKETS: {
      ADD_TICKET: 'Add ticket',
      requestNo: 'Request Number',
      describe: 'Description',
      replyContent: 'Reply Content',
      state: 'State',
      createTime: 'Create Time',
      SUCCESS: 'Ticket created successfully'
    },
    PAY_OUT: {
      TITLE: 'Welcome to the payout section.',
      SUBTITLE: 'Ready to request your payout?',
      DESCRIPTION:
        'Please click on the request payout button then proceed to fill out the required information, our team will reach out to you for further advancements.',
      REQUEST_PAYOUT: 'Request Payout',
      REQUEST: {
        TITLE: 'Request a new payout'
      }
    },
    EVALUATION: {
      RATE_TIP: 'How would you rate your experience?',
      TELL_MORE: 'Tell us more about your experience',
      TELL_MORE_LINK: 'Read our Guidelines for Reviewers',
      WHITE_REVIEW_LINK: 'How to write a useful review',
      REVIEW_TITLE: 'Give your review a title',
      EXPERIENCE_DATE: 'Date of experience',
      EXPERIENCE_DATE_TIP:
        'Your review must be about a past experience that took place in the last 12 months. Displaying a date helps others know this review is genuine.',
      SUBMIT_LINK: 'based on a genuine experience',
      SUBMIT_TIP: 'By submitting this review, you confirm it’s ',
      SUBMIT_TIP1: ' and you haven’t received an incentive to write it.',
      SUMIT_BUTTON: 'Submit review',
      REMARK_ERROR: 'Please input your experience',
      TITLE_ERROR: 'Please input your title',
      DATE_ERROR: 'Please choose your date'
    },
    FUND: {
      DEPOSIT_PAGE_TITLE: `Please Note:
  <br />
  <br />
  1.V Prop Trader strictly does not accept third-party payments. All funds deposited into your trading account must be under the same name as your V Prop Trader trading account.
  <br />
  <br />
  2.Clients acknowledge that they may be required to provide information on the source(s) of the deposit(s), the Clients’ wealth in general and any other information V Prop Trader deems necessary to identify the source of funds when processing a deposit request and agree to provide all information required by V Prop Trader. Failure to provide the required information may result in significant delaysin the process of your requests. V Prop Trader will not be responsible for any delays or losses suffered as results of that delay.
  <br />
  <br />
  3.Client understands that submitting a deposit request does not constitute an acceptance of funds by V Prop Trader. If your account is close to or in a margin call, please make sure you have other arrangements in place.
  <br />
  <br />
  4.V Prop Trader will not be responsible for any delays/errors caused by payments systems.
  <br />
  <br />
  5.V Prop Trader will not be responsible any fees (i.e. conversion fees, cash in advance fees, etc.) that the sending financial institution or third-party payment providers may charge you for sending payments.`,
      DEPOSIT: {
        temporarily:
          'Local bank transfer is temporarily under maintenance, please choose another deposit method',
        local: 'Local Transfer',
        localTip:
          'Once you have completed the transfer, please complete the form below and attach a screenshot or photo of your transfer receipt. Please ensure that your full name, account number and transfer amount are clearly displayed on the transfer receipt so that we can process your transfer.<br/><br/>We will process your transfer immediately after submission. Please wait.',
        des: `
  How to deposit
  <br />
  <br />
  1. Complete the form below and click "Submit"
  <br />
  <br />
  2. You will be redirected to a new window
  <br />
  <br />
  3. Follow the instructions in the new window to complete the payment
  <br />
  <br />
  `,
        BACK: 'Back',
        usdtAmount: 'Please input amount',
        usdtAmountTip: 'The minimum deposit amount is ',
        bankName: 'Bank Name',
        exchangeRate: 'Exchange rate',
        realAmount: 'Real amount',
        success: 'Deposit created successfully'
      },
      WITHDRAW: {
        account: 'Accont',
        TIP: 'Please bind your bank card or wallet address first',
        goBind: 'Go Bind'
      },
      TRANSACTION: {
        total_deposit: 'Total Deposit',
        total_withdraw: 'Total Withdraw',
        createTime: 'Date',
        currency: 'Currency',
        realCurrencyAmount: 'Amount',
        status: 'Status',
        SEARCH: 'Search',
        Account: 'Account'
      }
    }
  },
  VERIFY: {
    VERIFY: 'Verify',
    noVerify: 'Not Verified',
    verified: 'Verified',
    underReview: 'Under Review',
    accountOpening: {
      title: 'Account Opening',
      verify: 'Account Opening Verification',
      accountOpeningTip:
        'After completing the account opening verification, you can make a deposit.',
      firstName: 'First Name',
      lastName: 'Last Name',
      gender: 'Gender',
      birthday: 'Birthday',
      nationality: 'Nationality',
      nationalityTip:
        'We do not offer our services to residents of certain jurisdictions such as Canada, Malaysia, Romania, Singapore, the United States and to jurisdictions on the FATF and EU/UN sanctions lists.',
      areaCode: 'Area Code',
      phoneNumber: 'Phone Number',
      man: 'Male',
      woman: 'Female'
    },
    demand: 'Demand',
    requirements: 'Requirements',
    permission: 'Permission',
    selfInfo: 'Self Information',
    accountSetting: 'Account Setting',
    tradingAccount: 'Trading Account',
    Deposit: 'Deposit',
    identification: {
      approve: 'Identification Approval',
      tip: 'Upload ID proof to unlock trading rights',
      type: 'Card Type',
      identification: 'ID Card',
      passport: 'Passport',
      idNumber: 'ID Number',
      frontUrl: 'Front Image',
      reverseUrl: 'Reverse Image'
    },
    userInfo: 'User Info',
    IdentificationPhoto: 'Identification Photo',
    trading: 'Trading',
    SUBMIT: 'Submit',
    CANCEL: 'Cancel',
    success: 'Success'
  },
  LOGIN: 'Login',
  AFFILIATE: {
    PAGE_TITLE: 'Affiliate',
    BANNER: {
      PARTNER_TEXT: 'V Prop Trader Partner',
      COMMISSION_STRUCTURE: 'Commission Structure',
      EARN_UP_TO: 'Earn up to 20% in commission paid out for each of your referral efforts!'
    },
    JOIN_PROGRAMME: {
      TITLE: 'Join our Affiliate Programme',
      SUBTITLE: 'Fulfil your potential to the maximum',
      DESCRIPTION:
        'Assists traders lacking capital or facing psychological barriers to unleash their trading potential through our Affiliate Programme! Spread the word about our project to help them grow, and be rightfully rewarded for it. Our Affiliate programme contains different levels and benefits that you can gradually reach.'
    },
    COMMISSION_TIERS: {
      TITLE: 'V Prop Trader Affiliate',
      SUBTITLE: 'Commission Structure',
      DESCRIPTION: 'Earn up to 20% in commission paid out for each of your referral efforts!'
    },
    GET_STARTED: {
      TITLE: 'Ready to get started?',
      DESCRIPTION:
        "Register with us using the link below to access your personalized affiliate link—it's quick, simple, and hassle-free.",
      REGISTER_BUTTON: 'Register'
    }
  },
  ABOUT_US: {
    PAGE_TITLE: 'About us',
    BANNER: {
      TITLE: 'About us',
      SUBTITLE: 'V Prop Trader - Victory Starts Here'
    },
    STORY: {
      TITLE: 'V Prop Trader Story',
      DESCRIPTION_LINE1:
        "We were contributing to each other's trading system as well as bringing up different ideas about money and risk management.",
      DESCRIPTION_LINE2:
        "Despite our different approaches to trading, we mutually agree that professionalism can only be achieved through strong discipline in observing one's own rules. By maintaining rigorous self-discipline, one reaches a point where team spirit and unobtrusive supervision of other traders form the backbone of conscientious and successful trading."
    },
    MISSION: {
      TITLE: 'Our Mission',
      DESCRIPTION_LINE1:
        'We are continuously developing this project into an international investment company. This change will allow us to create a global platform where, at certain points, we will be able to offer a unique composition of retail traders trading for our company to investors with the possibility to invest in a portfolio of traders of their choice.',
      DESCRIPTION_LINE2:
        "Let's get together to create a global community of successful retail traders and build an investment portfolio that has no precedent in the world."
    },
    TEAM: {
      TITLE: 'Our Team',
      DESCRIPTION_LINE1:
        "V Prop Trader is a place where talent is cherished and cultivated. Our team is built by highly committed professionals, but what truly stands behind the success of V Prop Trader is tight cooperation between our teams and the overall friendly spirit that rules our company. Thanks to such environment, we're able to grow our skillsets both individually and also as a team.",
      DESCRIPTION_LINE2:
        'Every colleague is an expert in their field just as our V Prop Traders are experts in trading. With more V Prop Traders, more V Prop Trader Team players are necessary to satisfy their trading needs. Providing an A to Z customer care, creating an analytic trading environment with the best possible conditions, or providing high-class education – all of that is a part of our goal. Trading is our passion.'
    }
  }
}

// 在线客服
const CHAT = {
  beginAt: 'Started at',
  aiTip: 'If the AI did not resolve your issue, please click here.',
  noLogin: 'The current account is not logged in. Do you want to log in immediately?',
  closed: 'Session closed',
  hotQuestion: 'You can click on the hot questions:',
  typeMessage: 'Type a message',
  rateChat: 'Rate this chat',
  thank: 'Thank you for your evaluation',
  your_account_manager: 'Your account manager',
  out_line_tip:
    'is currently offline. You can leave a message and he will contact you as soon as possible during working hours, or you can ask your AI assistant',
  TITLE: 'Live Chat',
  USER_DESC: 'Senior Support Specialist',
  PLACEHOLDER: 'Enter your question here',
  RATE_TITLE: 'Has your issue been resolved?',
  RATE_TEXT1: 'Very Dissatisfied',
  RATE_TEXT2: 'Dissatisfied',
  RATE_TEXT3: 'Neutral',
  RATE_TEXT4: 'Satisfied',
  RATE_TEXT5: 'Very Satisfied',
  RATE_BTN: 'Submit',
  whatsappTip: 'Please enter your email or Whatsapp',
  descTip: 'Please enter the problem description',
  PROBLEM_LIST_TIP: 'You may ask questions:'
}

export default {
  ...TEXTS,
  CHAT,
  PC: PC_TEXT,
  ENUMS,
  BACK_ORIGIN_IFRAME_KEYS
}
