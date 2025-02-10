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
  SwipeItem,
  NavBar,
  Dialog,
  Image,
  ActionSheet,
  DropdownMenu,
  DropdownItem,
  Loading,
  DatePicker,
  Switch,
  NumberKeyboard,
  Search,
  Collapse,
  CollapseItem,
  ImagePreview
} from 'vant'
import TouchButton from '@/components/common/TouchButton.vue'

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
  SwipeItem,
  NavBar,
  Dialog,
  Image,
  ActionSheet,
  DropdownMenu,
  DropdownItem,
  Loading,
  DatePicker,
  Switch,
  NumberKeyboard,
  Search,
  Collapse,
  CollapseItem,
  ImagePreview
]

export function setupVant(app) {
  // 注册 Vant 插件
  vantPlugins.forEach(plugin => {
    app.use(plugin)
  })

  // 全局注册自定义组件
  app.component('TouchButton', TouchButton)
}
