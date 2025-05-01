import BronzeIcon from '@/assets/images/affiliate/affiliate-icon-bronze@2x.png'
import SilverIcon from '@/assets/images/affiliate/affiliate-icon-silver@2x.png'
import GoldIcon from '@/assets/images/affiliate/affiliate-icon-gold@2x.png'
import PlatinumIcon from '@/assets/images/affiliate/affiliate-icon-platinum@2x.png'

/**
 * 佣金等级配置数据
 * 用于展示不同等级的佣金比例和要求
 */
export const commissionLevels = [
  {
    key: 'platinum',
    name: 'Platinum',
    icon: PlatinumIcon,
    firstPurchaseRate: '20%',
    secondPurchaseRate: '10%',
    requiredRevenue: '$20,000+'
  },
  {
    key: 'gold',
    name: 'Gold',
    icon: GoldIcon,
    firstPurchaseRate: '15%',
    secondPurchaseRate: '7.5%',
    requiredRevenue: '$10,000 - $19,999'
  },
  {
    key: 'silver',
    name: 'Silver',
    icon: SilverIcon,
    firstPurchaseRate: '10%',
    secondPurchaseRate: '5%',
    requiredRevenue: '$5,000 - $9,999'
  },
  {
    key: 'bronze',
    name: 'Bronze',
    icon: BronzeIcon,
    firstPurchaseRate: '8%',
    secondPurchaseRate: '4%',
    requiredRevenue: '$0 - $4,999'
  }
]
