import type { UserThemeConfig } from 'yun'
import { defineValaxyConfig } from 'valaxy'
import { addonTwikoo } from 'valaxy-addon-twikoo'

// add icons what you will need
const safelist = [
  'i-ri-home-line',
]

/**
 * User Config
 */
export default defineValaxyConfig<UserThemeConfig>({
  // site config see site.config.ts

  theme: 'yun',

  // Local read-only MCP stays off. Uncomment to enable it while running.
  // Production builds do not include the server.
  // https://valaxy.site/guide/work-with-ai#mcp
  // mcp: true,

  // 全局启用评论
  siteConfig: {
    comment: {
      enable: true,
    },
  },

  // 注册 Twikoo 插件
  addons: [
    addonTwikoo({
      envId: 'https://twikoo-minima.netlify.app/api',
    }),
  ],

  themeConfig: {
    banner: {
      enable: true,
      title: ' ',
    },

    pages: [
      {
        name: '友情链接',
        url: '/links/',
        icon: 'i-ri-link',
        color: 'dodgerblue',
      },
    ],

    footer: {
      // since: 2026,
      // Theme default links this icon to a personal sponsor page. Point it to your own site instead.
      icon: {
        url: 'https://shimaoblog.github.io',
        title: '石猫博客',
      },
      beian: {
        enable: false,
        icp: '',
      },
    },
  },

  unocss: { safelist },
})
