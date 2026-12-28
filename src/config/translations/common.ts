import { createI18n } from '@/utils/i18n';

import { provider } from './provider';

export const common = createI18n(provider, {
  en: {
    loading: 'Loading',
    search: 'Search',
    'select lang': 'Select your language',
    'select role': 'Select a role',
    'select channel': 'Select a channel',
    dashboard: 'Dashboard',
    profile: 'Profile',
    pages: 'Pages',
    logout: 'Logout',
  },
  cn: {
    loading: '加載中',
    search: '搜索',
    'select lang': '選擇你的語言',
    'select role': '選擇身份組',
    'select channel': '選擇頻道',
    dashboard: '儀表板',
    profile: '用戶資料',
    pages: '所有頁面',
    logout: '登出',
  },
  ja: {
    loading: '読み込み中',
    search: '検索',
    'select lang': '言語を選択',
    'select role': 'ロールを選択',
    'select channel': 'チャンネルを選択',
    dashboard: 'ダッシュボード',
    profile: 'プロフィール',
    pages: 'ページ一覧',
    logout: 'ログアウト',
  },
});
