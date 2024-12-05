import {
  Button,
  Icon,
  Toast,
  Field,
  Checkbox,
  CheckboxGroup,
  Popup,
  Picker,
  Tabbar,
  TabbarItem,
  Grid,
  GridItem,
  NoticeBar,
  Space,
  Badge,
  Cell,
  CellGroup,
  Swipe,
  SwipeItem
} from 'vant'

// 导入 Vant 样式
import 'vant/lib/index.css'

const vantPlugins = [
  Button,
  Icon,
  Toast,
  Field,
  Checkbox,
  CheckboxGroup,
  Popup,
  Picker,
  Tabbar,
  TabbarItem,
  Grid,
  GridItem,
  NoticeBar,
  Space,
  Badge,
  Cell,
  CellGroup,
  Swipe,
  SwipeItem
]

export function setupVant(app) {
  vantPlugins.forEach(plugin => {
    app.use(plugin)
  })
}
