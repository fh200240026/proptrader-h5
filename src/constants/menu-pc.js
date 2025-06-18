import { ROUTES } from './routes'

export const MENU_CONFIG = {
  [ROUTES.PC.TRADING]: {
    title: 'TRADING',
    describe:
      'How the V Prop Trader Challeng Works \nSuccessfully pass the Challenge \nPhase and Evaluation Phase to become an Prop Trader.',
    children: [
      {
        name: 'Trading',
        children: [
          // {
          //   name: 'Symbols',
          //   pathName: ROUTES.PC.TRADING_SYMBOLS,
          //   disabled: false
          // },
          {
            name: 'Trading Platforms',
            pathName: ROUTES.PC.TRADING_MAIN,
            disabled: false
          },
          {
            name: 'Leaderboard',
            pathName: ROUTES.PC.TRADING_LEADERBOARD,
            disabled: false
          }
          // {
          //   name: 'Economic Calendar',
          //   pathName: ROUTES.PC.TRADING_ECONOMIC_CALENDAR,
          //   disabled: false
          // }
        ]
      }
      // {
      //   name: 'About us',
      //   children: [
      //     {
      //       name: 'About us',
      //       path: ROUTES.PC.ABOUT_US,
      //       disabled: false
      //     }
      //   ]
      // }
    ]
  }
}
