import { defineSiteConfig } from 'valaxy'

export default defineSiteConfig({
	theme: 'press'
})
  // Production address used by the sitemap, RSS, and llms.txt.
  // Replace this placeholder before you publish.
  url: 'https://shimaoblog.github.io',
  lang: 'zh-CN',
  timezone: 'Asia/Shanghai',
  title: '石猫博客',
  author: {
    name: '石猫',
    avatar: 'https://img.cdn1.vip/i/6a811517810a6_1786844439.jpg',
    email: 'waterdrinker@foxmail.com',
    link: 'https://shimaoblog.github.io/',
  },
  description: '嗨！这里是石猫的博客,会在这里分享网络资源，研究网络活化石和分享我的日常生活',
  social: [
    {
      name: 'RSS',
      link: '/atom.xml',
      icon: 'i-ri-rss-line',
      color: 'orange',
    },
    {
      name: 'GitHub',
      link: 'https://github.com/your-name',
      icon: 'i-ri-github-line',
      color: '#6e5494',
    },
  ],

  search: {
    enable: false,
  },

  // Tip and sponsor QR codes are off. Uncomment and replace the example to enable them.
  sponsor: {
    enable: false,
    // title: 'Sponsor',
    // methods: [
    //   {
    //     name: 'Example',
    //     url: 'https://example.com/sponsor-qr.png',
    //     color: '#00A3EE',
    //     icon: 'i-ri-heart-line',
    //   },
    // ],
  },

  // `pnpm build` writes dist/llms.txt, dist/llms-full.txt, and post Markdown.
  // That publishes post Markdown with the site. Turn it off with `llms.enable: false`.
  llms: {
    enable: true,
  },
})
