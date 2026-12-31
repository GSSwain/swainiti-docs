import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Swainiti',
  description: 'Keep your code private and free. A local-first, multi-agent AI coding assistant.',
  base: '/swainiti-docs/',
  cleanUrls: true,
  lastUpdated: true,

  head: [
    ['meta', { name: 'color-scheme', content: 'light dark' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/swainiti-docs/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#4F46E5' }],
  ],

  themeConfig: {
    siteTitle: false,
    logo: {
      light: '/logo-light.svg',
      dark: '/logo-dark.svg',
      alt: 'Swainiti — Private Local AI Coding Assistant',
    },

    nav: [
      { text: 'Home', link: '/' },
      { text: 'Getting Started', link: '/guide/getting-started' },
      { text: 'Local Models', link: '/guide/local-models' },
      { text: 'Workflows', link: '/guide/workflows' },
      { text: 'About', link: '/about' },
    ],

    sidebar: [
      {
        text: 'Introduction',
        items: [
          { text: 'Getting Started', link: '/guide/getting-started' },
          { text: 'About & Motivation', link: '/about' },
        ],
      },
      {
        text: 'Models & Privacy',
        items: [
          { text: 'Local LLMs (Private & Free)', link: '/guide/local-models' },
          { text: 'Optional Cloud Routing & Keys', link: '/guide/cloud-and-keys' },
        ],
      },
      {
        text: 'Using Swainiti',
        items: [
          { text: 'CLI Workflows & Features', link: '/guide/workflows' },
          { text: '9-Agent Pipeline Overview', link: '/guide/architecture-overview' },
          { text: 'Troubleshooting & FAQ', link: '/guide/troubleshooting' },
        ],
      },
    ],

    search: {
      provider: 'local',
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/GSSwain/multi-agent-coding-assistant' },
    ],

    editLink: {
      pattern: 'https://github.com/GSSwain/swainiti-docs/edit/main/docs/:path',
      text: 'Edit this page on GitHub',
    },

    footer: {
      message: 'Built for private, ethical, local-first software development. (Formerly MACA)',
      copyright: 'Copyright © 2026 GSSwain · Swainiti',
    },
  },
})
