import {
  vTouch,
  vOptionGroup,
  vLoading,
  vClipboard,
  vUpload,
  vLoadMore,
  vNoData,
  vPseudoClass,
  vOptionalScroll,
  vOptionSelected,
  vDrag,
  vOutside
} from '@/directives'
import { elLoading } from '@/pc/directives'

export function setupDirectives(app) {
  app.directive('touch', vTouch)
  app.directive('option-group', vOptionGroup)
  app.directive('loading', vLoading)
  app.directive('clipboard', vClipboard)
  app.directive('upload', vUpload)
  app.directive('load-more', vLoadMore)
  app.directive('no-data', vNoData)
  app.directive('pseudo-class', vPseudoClass)
  app.directive('optional-scroll', vOptionalScroll)
  app.directive('option-selected', vOptionSelected)
  app.directive('drag', vDrag)
  app.directive('outside', vOutside)

  app.directive('el-loading', elLoading)
}
