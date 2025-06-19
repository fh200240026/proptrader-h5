import { ROUTES } from './routes'
import { i18n } from '@/plugins/i18n'

export const getMenuConfig = () => ({
  [ROUTES.PC.TRADING]: {
    title: i18n.global.t('PC.MENU.TRADING'),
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
            name: i18n.global.t('PC.MENU.PLATFORMS'),
            pathName: ROUTES.PC.TRADING_MAIN,
            disabled: false
          },
          {
            name: i18n.global.t('PC.MENU.LEADERBOARD'),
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
})
