import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { defineConfig } from 'vitepress'

import { DISCORD_TRIGGERS_ENABLED, DISCORD_VARIABLES_ENABLED } from './theme/flags'

const SITE_URL = 'https://docs.senchabot.com'

function generateSitemap(siteConfig: any) {
  const pages = (siteConfig.pages as string[])
    .map((path) => {
      const url = path.replace(/^\//, '').replace(/\.md$/, '').replace(/\/index$/, '')
      const loc = url === '' ? SITE_URL : `${SITE_URL}/${url}`
      return `  <url>\n    <loc>${loc}</loc>\n  </url>`
    })
    .join('\n')

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages}\n</urlset>`
  writeFileSync(resolve(siteConfig.outDir, 'sitemap.xml'), sitemap)
}

const redirects: Record<string, string> = {
  '/kick-bot': '/kick-bot/getting-started',
  '/tr/kick-bot': '/tr/kick-bot/getting-started',
  '/twitch-bot': '/twitch-bot/getting-started',
  '/tr/twitch-bot': '/tr/twitch-bot/getting-started',
  '/discord-bot': '/discord-bot/getting-started',
  '/tr/discord-bot': '/tr/discord-bot/getting-started',
}

function generateRedirects(siteConfig: any) {
  for (const [from, to] of Object.entries(redirects)) {
    const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta http-equiv="refresh" content="0; url=${to}">
    <link rel="canonical" href="${SITE_URL}${to}">
  </head>
</html>`

    // Redirect for path without trailing slash (e.g., /twitch-bot)
    const filePath = resolve(siteConfig.outDir, from.replace(/^\//, '') + '.html')
    mkdirSync(dirname(filePath), { recursive: true })
    writeFileSync(filePath, html)

    // Redirect for path with trailing slash (e.g., /twitch-bot/)
    const indexFilePath = resolve(siteConfig.outDir, from.replace(/^\//, ''), 'index.html')
    mkdirSync(dirname(indexFilePath), { recursive: true })
    writeFileSync(indexFilePath, html)
  }
}

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: 'Senchabot',
      url: 'https://senchabot.com',
      logo: 'https://senchabot.com/senchabot-logo.svg',
      sameAs: [
        'https://twitter.com/senchabot',
        'https://github.com/senchabot-opensource',
        'https://discord.com/invite/qUxwcjRzND',
        'https://www.youtube.com/@Senchabot',
      ],
    },
    {
      '@type': 'WebSite',
      name: 'Senchabot Documentation',
      url: SITE_URL,
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Senchabot',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Any',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '5',
        ratingCount: '100',
      },
    },
  ],
}

const SITE_DESCRIPTION =
  'A multi-purpose bot for Discord, Twitch, Kick, YouTube, TikTok and Telegram: commands, moderation, live announcements and stream overlays in one dashboard.'

/** A page's public URL from its source path: `tr/extensions.md` -> `${SITE_URL}/tr/extensions`. */
function pageUrl(relativePath: string) {
  const path = relativePath.replace(/\.md$/, '').replace(/(^|\/)index$/, '')
  return path === '' ? SITE_URL : `${SITE_URL}/${path}`
}

/** The same page in the other language, when both exist: `extensions.md` <-> `tr/extensions.md`. */
function languageAlternates(relativePath: string, pages: string[]) {
  const en = relativePath.startsWith('tr/') ? relativePath.slice(3) : relativePath
  const tr = `tr/${en}`
  if (!pages.includes(en) || !pages.includes(tr)) return []
  return [
    ['link', { rel: 'alternate', hreflang: 'en', href: pageUrl(en) }],
    ['link', { rel: 'alternate', hreflang: 'tr', href: pageUrl(tr) }],
    ['link', { rel: 'alternate', hreflang: 'x-default', href: pageUrl(en) }],
  ]
}

function plainText(markdown: string) {
  return markdown
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*|`/g, '')
    .trim()
}

/**
 * FAQPage data from the page itself, so it can't drift from what readers see: every `### question`
 * under the `## <faqSection>` heading, with the paragraphs below it as the answer.
 */
function faqStructuredData(filePath: string, section: string) {
  const lines = readFileSync(filePath, 'utf8').split('\n')
  const start = lines.findIndex((line) => line.trim() === `## ${section}`)
  if (start === -1) return null
  const items: { question: string; answer: string[] }[] = []
  for (const line of lines.slice(start + 1)) {
    if (line.startsWith('## ')) break
    if (line.startsWith('### ')) items.push({ question: line.slice(4).trim(), answer: [] })
    else if (line.trim() && items.length) items[items.length - 1].answer.push(line.trim())
  }
  if (!items.length) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ question, answer }) => ({
      '@type': 'Question',
      name: plainText(question),
      acceptedAnswer: { '@type': 'Answer', text: plainText(answer.join(' ')) },
    })),
  }
}

function extensionsStructuredData(lang: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Senchabot Extensions',
    url: lang === 'tr' ? 'https://extensions.senchabot.com/tr' : 'https://extensions.senchabot.com',
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Windows, macOS, Linux',
    description,
    inLanguage: lang,
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    publisher: { '@type': 'Organization', name: 'Senchabot', url: 'https://senchabot.com' },
  }
}

// https://vitepress.dev/reference/site-config
export default defineConfig({
  vite: {
    ssr: {
      noExternal: ['@discord-message-components/vue']
    }
  },
  title: 'Senchabot',
  // Pages without their own frontmatter description fall back to this one.
  description: SITE_DESCRIPTION,

  lastUpdated: true,
  cleanUrls: true,
  ignoreDeadLinks: true,

  // Pages of features that are off for now: not built, so they're out of the sitemap and search.
  srcExclude: [
    ...(DISCORD_TRIGGERS_ENABLED
      ? []
      : ['discord-bot/triggers.md', 'tr/discord-bot/triggers.md']),
    ...(DISCORD_VARIABLES_ENABLED
      ? []
      : ['discord-bot/variables.md', 'tr/discord-bot/variables.md']),
  ],

  buildEnd(siteConfig) {
    generateSitemap(siteConfig)
    generateRedirects(siteConfig)
  },

  transformHead({ pageData, siteConfig }) {
    const canonicalUrl = pageUrl(pageData.relativePath)
    const pageTitle = pageData.frontmatter.title || siteConfig.site.title
    const pageDescription = pageData.frontmatter.description || siteConfig.site.description
    const lang = pageData.relativePath.startsWith('tr/') ? 'tr' : 'en'

    const head: any[] = [
      ['link', { rel: 'canonical', href: canonicalUrl }],
      ...languageAlternates(pageData.relativePath, siteConfig.pages),
      ['meta', { property: 'og:url', content: canonicalUrl }],
      ['meta', { property: 'og:locale', content: lang === 'tr' ? 'tr_TR' : 'en_US' }],
      ['meta', { property: 'og:title', content: `${pageTitle} | Senchabot Docs` }],
      ['meta', { property: 'og:description', content: pageDescription }],
      ['meta', { property: 'twitter:title', content: `${pageTitle} | Senchabot Docs` }],
      ['meta', { property: 'twitter:description', content: pageDescription }],
    ]

    // Inject JSON-LD only on the home page
    if (pageData.relativePath === 'index.md') {
      head.push([
        'script',
        { type: 'application/ld+json' },
        JSON.stringify(structuredData),
      ])
    }

    // Opt-in per page in its frontmatter: `faqSection: <the FAQ's H2 heading>`, `extensionsSchema: true`.
    const { faqSection, extensionsSchema } = pageData.frontmatter
    if (faqSection) {
      const faq = faqStructuredData(resolve(siteConfig.srcDir, pageData.relativePath), faqSection)
      if (faq) head.push(['script', { type: 'application/ld+json' }, JSON.stringify(faq)])
    }
    if (extensionsSchema) {
      head.push([
        'script',
        { type: 'application/ld+json' },
        JSON.stringify(extensionsStructuredData(lang, pageDescription)),
      ])
    }

    return head
  },

  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    // No site-wide `description`, `og:description` or `og:url` here: a description in this list
    // stops VitePress from writing each page's own, so every page would show the same snippet in
    // search. transformHead writes them per page.
    ['meta', { name: 'theme-color', content: '#20AB8C' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'Senchabot' }],
    [
      'meta',
      {
        property: 'og:image',
        content: `${SITE_URL}/og-image.svg`
      }
    ],
    ['meta', { name: 'twitter:site', content: '@senchabot' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    [
      'meta',
      {
        name: 'twitter:image',
        content: `${SITE_URL}/og-image.svg`
      }
    ],
    ['meta', { name: 'robots', content: 'index,follow' }],
    [
      'script',
      {
        async: '',
        src: 'https://www.googletagmanager.com/gtag/js?id=G-ZXSVB4HQJH'
      }
    ],
    [
      'script',
      {},
      `window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-ZXSVB4HQJH');`
    ]
  ],

  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    logo: { src: '/svg/senchabot-nobg-1.svg', width: 24, height: 24 },

    i18nRouting: true,

    socialLinks: [
      { icon: 'discord', link: 'https://discord.com/invite/qUxwcjRzND' },
      {
        icon: 'youtube',
        link: 'https://www.youtube.com/@Senchabot'
      },
      {
        icon: 'twitter',
        link: 'https://twitter.com/senchabot'
      }
    ], //  available icons https://vitepress.dev/reference/default-theme-config#sociallinks

    nav: [
      {
        text: 'Developers',
        link: 'https://github.com/senchabot-opensource'
      }
    ],
    // Footer
    footer: {
      message: `<span>Released under the  <a href="https://github.com/senchabot-opensource/monorepo/blob/dev/LICENSE">GPL-3.0 License</a></span>`,
      copyright: `<span>Copyright © ${new Date().getFullYear()} <a href="https://senchabot.com">Senchabot</a></span><span><a href="https://senchabot.com/terms-of-service" target="_blank" rel="noopener">Terms of Service</a> • <a href="https://senchabot.com/privacy-policy" target="_blank" rel="noopener">Privacy Policy</a></span>`
    },
    search: {
      provider: 'local',
      options: {
        locales: {
          tr: {
            translations: {
              button: {
                buttonText: 'Arama',
                buttonAriaLabel: 'Arama'
              },
              modal: {
                displayDetails: 'Ayrıntılı listeyi görüntüle',
                resetButtonTitle: 'Arama kriterlerini temizleyin',
                backButtonTitle: 'Aramayı kapat',
                noResultsText: 'Hiçbir sonuç bulunamadı',
                footer: {
                  selectText: 'navigasyon için',
                  navigateText: 'seçmek için',
                  navigateUpKeyAriaLabel: 'yukarı ok',
                  navigateDownKeyAriaLabel: 'aşağı ok',
                  closeText: 'kapatmak için'
                }
              }
            }
          }
        }
      }
    },

    editLink: {
      pattern:
        'https://github.com/senchabot-opensource/docs/edit/main/docs/:path'
    }
  },
  locales: {
    root: {
      label: 'English',
      lang: 'en',
      link: '/',
      themeConfig: {
        sidebar: [
          // Sidebar Top
          // {
          //   items: [
          //     { text: "Introduction", link: "/" },
          //     { text: "Getting Started", link: "/getting-started" },
          //   ],
          // },
          // Twitch - EN
          {
            text: 'Twitch Bot',
            collapsed: true,
            items: [
              {
                text: 'Getting Started',
                link: '/twitch-bot/getting-started'
              },
              {
                text: 'Commands',
                link: '/twitch-bot/commands'
              },
              {
                text: 'Custom Commands',
                link: '/twitch-bot/custom-commands'
              },
              {
                text: 'Modules',
                collapsed: false,
                items: [
                  {
                    text: 'Custom API System',
                    link: '/twitch-bot/custom-api-system'
                  },
                  {
                    text: 'Command Timer System',
                    link: '/twitch-bot/command-timer-system'
                  },
                  {
                    text: 'Random Raid System',
                    link: '/twitch-bot/random-raid-system'
                  },
                  {
                    text: 'Song Requests',
                    link: '/twitch-bot/song-requests'
                  },
                  {
                    text: 'Triggers',
                    link: '/twitch-bot/triggers'
                  },
                  {
                    text: 'Moderation',
                    link: '/twitch-bot/moderation'
                  },
                  {
                    text: 'Stream Manager',
                    link: '/twitch-bot/stream-manager'
                  }
                ]
              },
              {
                text: 'Planned (Not Active)',
                collapsed: true,
                items: [
                  {
                    text: 'Reminder System',
                    link: '/twitch-bot/reminder-system'
                  },
                  {
                    text: 'Note Taking System',
                    link: '/twitch-bot/note-taking-system'
                  }
                ]
              },
              {
                text: 'Variables',
                link: '/twitch-bot/variables'
              }
            ]
          },
          // Discord - EN
          {
            text: 'Discord Bot',
            collapsed: false,
            items: [
              {
                text: 'Getting Started',
                link: '/discord-bot/getting-started'
              },
              { text: 'Commands', link: '/discord-bot/commands' },
              {
                text: 'Custom Commands',
                link: '/discord-bot/custom-commands'
              },
              {
                text: 'Modules',
                collapsed: false,
                items: [
                  {
                    text: 'Live Stream Announcements',
                    link: '/discord-bot/live-stream-announcements'
                  },
                  {
                    text: 'Live Stream Events',
                    link: '/discord-bot/live-stream-events'
                  },
                  {
                    text: 'Custom API System',
                    link: '/discord-bot/custom-api-system'
                  },
                  ...(DISCORD_TRIGGERS_ENABLED
                    ? [
                        {
                          text: 'Triggers',
                          link: '/discord-bot/triggers'
                        }
                      ]
                    : [])
                ]
              },
              ...(DISCORD_VARIABLES_ENABLED
                ? [
                    {
                      text: 'Variables',
                      link: '/discord-bot/variables'
                    }
                  ]
                : [])
            ]
          },
          {
            text: 'Kick Bot',
            collapsed: true,
            items: [
              {
                text: 'Getting Started',
                link: '/kick-bot/getting-started'
              },
              {
                text: 'Commands',
                link: '/kick-bot/commands'
              },
              {
                text: 'Custom Commands',
                link: '/kick-bot/custom-commands'
              },
              {
                text: 'Modules',
                collapsed: false,
                items: [
                  {
                    text: 'Custom API System',
                    link: '/kick-bot/custom-api-system'
                  },
                  {
                    text: 'Command Timer System',
                    link: '/kick-bot/command-timer-system'
                  },
                  {
                    text: 'Song Requests',
                    link: '/kick-bot/song-requests'
                  },
                  {
                    text: 'Triggers',
                    link: '/kick-bot/triggers'
                  },
                  {
                    text: 'Moderation',
                    link: '/kick-bot/moderation'
                  },
                  {
                    text: 'Stream Manager',
                    link: '/kick-bot/stream-manager'
                  }
                ]
              },
              {
                text: 'Variables',
                link: '/kick-bot/variables'
              }
            ]
          },
          {
            text: 'Stream Manager',
            link: '/stream-manager'
          },
          {
            text: 'Dynamic Overlay',
            link: '/dynamic-overlay'
          },
          {
            text: 'Coin Economy',
            link: '/coin-economy'
          },
          {
            text: 'Extensions',
            link: '/extensions'
          },
          {
            text: 'Multistream Tools',
            link: '/multistream-tools'
          },
        ]
      }
    },
    // TR - Turkish
    tr: {
      label: 'Türkçe',
      lang: 'tr',
      link: '/tr/',
      themeConfig: {
        docFooter: {
          prev: 'Önceki sayfa',
          next: 'Sonraki sayfa'
        },
        outlineTitle: 'Bu sayfadaki',
        lastUpdatedText: 'Son güncelleme',
        editLink: {
          pattern:
            'https://github.com/senchabot-opensource/docs/edit/main/docs/:path',
          text: 'Bu sayfayı düzenle'
        },

        sidebar: [
          // Sidebar Top - TR
          // {
          //   items: [
          //     { text: 'Giriş', link: '/tr/' },
          //     { text: 'Başlamadan Önce', link: '/tr/getting-started' }
          //   ]
          // },
          // Twitch - TR
          {
            text: 'Twitch Bot',
            collapsed: true,
            items: [
              {
                text: 'Başlamadan Önce',
                link: '/tr/twitch-bot/getting-started'
              },
              {
                text: 'Komutlar',
                link: '/tr/twitch-bot/commands'
              },
              {
                text: 'Özel Komutlar',
                link: '/tr/twitch-bot/custom-commands'
              },
              {
                text: 'Modüller',
                collapsed: false,
                items: [
                  {
                    text: 'Custom API Sistemi',
                    link: '/tr/twitch-bot/custom-api-system'
                  },
                  {
                    text: 'Komut Zamanlayıcı Sistemi',
                    link: '/tr/twitch-bot/command-timer-system'
                  },
                  {
                    text: 'Rastgele Raid Sistemi',
                    link: '/tr/twitch-bot/random-raid-system'
                  },
                  {
                    text: 'Şarkı İstekleri',
                    link: '/tr/twitch-bot/song-requests'
                  },
                  {
                    text: 'Tetikleyiciler',
                    link: '/tr/twitch-bot/triggers'
                  },
                  {
                    text: 'Moderasyon',
                    link: '/tr/twitch-bot/moderation'
                  },
                  {
                    text: 'Yayın Yöneticisi',
                    link: '/tr/twitch-bot/stream-manager'
                  }
                ]
              },
              {
                text: 'Planlandı (Aktif Değil)',
                collapsed: true,
                items: [
                  {
                    text: 'Hatırlatıcı Sistemi',
                    link: '/tr/twitch-bot/reminder-system'
                  },
                  {
                    text: 'Not Sistemi',
                    link: '/tr/twitch-bot/note-taking-system'
                  }
                ]
              },
              {
                text: 'Değişkenler',
                link: '/tr/twitch-bot/variables'
              }
            ]
          },
          // Discord - TR
          {
            text: 'Discord Bot',
            collapsed: false,
            items: [
              {
                text: 'Başlamadan Önce',
                link: '/tr/discord-bot/getting-started'
              },
              { text: 'Komutlar', link: '/tr/discord-bot/commands' },
              {
                text: 'Özel Komutlar',
                link: '/tr/discord-bot/custom-commands'
              },
              {
                text: 'Modüller',
                collapsed: false,
                items: [
                  {
                    text: 'Canlı Yayın Duyuruları',
                    link: '/tr/discord-bot/live-stream-announcements'
                  },
                  {
                    text: 'Canlı Yayın Etkinlikleri',
                    link: '/tr/discord-bot/live-stream-events'
                  },
                  {
                    text: 'Custom API Sistemi',
                    link: '/tr/discord-bot/custom-api-system'
                  },
                  ...(DISCORD_TRIGGERS_ENABLED
                    ? [
                        {
                          text: 'Tetikleyiciler',
                          link: '/tr/discord-bot/triggers'
                        }
                      ]
                    : [])
                ]
              },
              ...(DISCORD_VARIABLES_ENABLED
                ? [
                    {
                      text: 'Değişkenler',
                      link: '/tr/discord-bot/variables'
                    }
                  ]
                : [])
            ]
          },
          {
            text: 'Kick Bot',
            collapsed: true,
            items: [
              {
                text: 'Başlamadan Önce',
                link: '/tr/kick-bot/getting-started'
              },
              {
                text: 'Komutlar',
                link: '/tr/kick-bot/commands'
              },
              {
                text: 'Özel Komutlar',
                link: '/tr/kick-bot/custom-commands'
              },
              {
                text: 'Modüller',
                collapsed: false,
                items: [
                  {
                    text: 'Custom API Sistemi',
                    link: '/tr/kick-bot/custom-api-system'
                  },
              {
                text: 'Komut Zamanlayıcı Sistemi',
                link: '/tr/kick-bot/command-timer-system'
              },
              {
                text: 'Şarkı İstekleri',
                link: '/tr/kick-bot/song-requests'
              },
              {
                text: 'Tetikleyiciler',
                link: '/tr/kick-bot/triggers'
              },
              {
                text: 'Moderasyon',
                link: '/tr/kick-bot/moderation'
              },
              {
                text: 'Yayın Yöneticisi',
                link: '/tr/kick-bot/stream-manager'
              }
                ]
              },
              {
                text: 'Değişkenler',
                link: '/tr/kick-bot/variables'
              }
            ]
          },
          {
            text: 'Yayın Yöneticisi',
            link: '/tr/stream-manager'
          },
          {
            text: 'Dinamik Overlay',
            link: '/tr/dynamic-overlay'
          },
          {
            text: 'Coin Ekonomisi',
            link: '/tr/coin-economy'
          },
          {
            text: 'Extensions',
            link: '/tr/extensions'
          },
          {
            text: 'Multistream Araçları',
            link: '/tr/multistream-tools'
          }
          // Variables - Twitch & Discord - TR
          // { text: "Değişkenler", link: "/variables" },
        ]
      }
    }
  }
})
