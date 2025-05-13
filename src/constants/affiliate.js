import BronzeIcon from '@/assets/images/affiliate/affiliate-icon-bronze@2x.png'
import SilverIcon from '@/assets/images/affiliate/affiliate-icon-silver@2x.png'
import GoldIcon from '@/assets/images/affiliate/affiliate-icon-gold@2x.png'
import PlatinumIcon from '@/assets/images/affiliate/affiliate-icon-platinum@2x.png'
import { t } from '@/plugins/i18n'

/**
 * 佣金等级配置数据
 * 用于展示不同等级的佣金比例和要求
 */
export const getCommissionLevels = () => [
  {
    key: 'platinum',
    name: t('AFFILIATE.COMMISSION_LEVEL.PLATINUM'),
    icon: PlatinumIcon,
    firstPurchaseRate: '20%',
    secondPurchaseRate: '10%',
    teamBonusRate: '50%',
    requiredRevenue: '$20,000+'
  },
  {
    key: 'gold',
    name: t('AFFILIATE.COMMISSION_LEVEL.GOLD'),
    icon: GoldIcon,
    firstPurchaseRate: '15%',
    secondPurchaseRate: '7.5%',
    teamBonusRate: '30%',
    requiredRevenue: '$10,000 - $19,999'
  },
  {
    key: 'silver',
    name: t('AFFILIATE.COMMISSION_LEVEL.SILVER'),
    icon: SilverIcon,
    firstPurchaseRate: '10%',
    secondPurchaseRate: '5%',
    teamBonusRate: '20%',
    requiredRevenue: '$5,000 - $9,999'
  },
  {
    key: 'bronze',
    name: t('AFFILIATE.COMMISSION_LEVEL.BRONZE'),
    icon: BronzeIcon,
    firstPurchaseRate: '8%',
    secondPurchaseRate: '4%',
    teamBonusRate: '10%',
    requiredRevenue: '$0 - $4,999'
  }
]
