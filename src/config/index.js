import socialMediaConfig from './social-media'

export const BANNER_CONFIG = {
  AUTO_PLAY_DURATION: 3000, // Banner自动轮播间隔时间(ms)
  SWIPE_DURATION: 600 // Banner滑动动画时长(ms)
}

// 聊天室
export const CHAT_LINK = 'https://client.vebson.com/chat'

// app下载链接
export const APP_DOWNLOAD_LINK = 'https://download.vebson.com/app/vproptrader.apk'

export const SOCIAL_MEDIA_CONFIG = socialMediaConfig

export const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api/'

export const WS_URL = 'wss://vproptrader.com/'

export const API_PREFIX = 'ftmo'
