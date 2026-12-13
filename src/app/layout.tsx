import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { LocaleProvider } from '@/components/locale-provider'
import { SITE_NAME, SITE_URL } from '@/lib/metadata'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Hi, I'm Nora",
  description: '软件工程师、全栈开发，喜欢做饭，爱听周深的歌。这里有我的项目、文章与生活照片。',
  applicationName: SITE_NAME,
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#FEF7FF',
}

const themeScript = `(function(){
  var root = document.documentElement;
  var dark = false;
  try { dark = localStorage.getItem('nora-theme') === 'dark'; } catch (error) {}
  root.classList.toggle('dark', dark);
  root.style.colorScheme = dark ? 'dark' : 'light';
  document.querySelectorAll('meta[name="theme-color"]').forEach(function(meta){
    meta.setAttribute('content', dark ? '#141218' : '#FEF7FF');
  });
})();`

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-surface font-sans text-on-surface antialiased">
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  )
}
